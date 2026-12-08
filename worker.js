export default {
  async fetch(request, env, ctx) {
    const cors = {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
      "Content-Type": "application/json; charset=utf-8"
    };

    const json = (data, status = 200) =>
      new Response(JSON.stringify(data), { status, headers: cors });

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: cors });
    }

    if (request.method === "GET") {
      return json({
        ok: true,
        service: "MyProfit Route API",
        status: "active",
        functions: ["vehicle", "street-routing"],
        model: "gemini-3.5-flash-lite",
        geocoding: "client-side-photon",
        routing: "server-side-osrm"
      });
    }

    if (request.method !== "POST") {
      return json({ ok: false, error: "Method not allowed. Use POST." }, 405);
    }

    try {
      let body;
      try {
        body = await request.json();
      } catch {
        return json({ ok: false, error: "Invalid JSON request body." }, 400);
      }

      // AI vehicle calculator
      if (body.action === "vehicle") {
        const vehicleName = String(body.vehicle || "").trim();

        if (!vehicleName) {
          return json({ ok: false, error: "Please enter a vehicle name." }, 400);
        }
        if (vehicleName.length > 150) {
          return json({ ok: false, error: "Vehicle description is too long." }, 400);
        }
        if (!env.GEMINI_API_KEY) {
          return json({ ok: false, error: "GEMINI_API_KEY secret is missing in Cloudflare." }, 500);
        }

        const endpoint =
          "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=" +
          encodeURIComponent(env.GEMINI_API_KEY);

        const prompt = `
Estimate realistic Malaysian gig-delivery operating rates for this vehicle: "${vehicleName}".

Return ONLY JSON with four positive numeric values:
{
  "smoothKmL": 13.0,
  "mixedKmL": 10.5,
  "heavyKmL": 8.5,
  "wearPerKm": 0.10
}

smoothKmL, mixedKmL and heavyKmL are fuel economy in km/L for smooth, mixed urban and heavy stop-and-go traffic.
wearPerKm is maintenance, tyres, servicing and wear reserve in MYR/km.
Consider engine size, vehicle type, transmission and age. Do not include markdown or explanations.
`;

        let geminiResponse;
        try {
          geminiResponse = await fetch(endpoint, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              contents: [{ parts: [{ text: prompt }] }],
              generationConfig: {
                temperature: 0.2,
                responseMimeType: "application/json"
              }
            }),
            signal: AbortSignal.timeout(20000)
          });
        } catch (error) {
          return json({ ok: false, error: "Unable to connect to Gemini API.", details: error.message }, 502);
        }

        const geminiText = await geminiResponse.text();
        if (!geminiResponse.ok) {
          return json({
            ok: false,
            error: "Gemini API request failed.",
            status: geminiResponse.status,
            details: geminiText.slice(0, 1000)
          }, 502);
        }

        let geminiData;
        try {
          geminiData = JSON.parse(geminiText);
        } catch {
          return json({ ok: false, error: "Gemini returned invalid JSON." }, 502);
        }

        const rawText = geminiData?.candidates?.[0]?.content?.parts?.[0]?.text;
        if (!rawText) {
          return json({
            ok: false,
            error: "Gemini did not return vehicle estimates.",
            details: geminiData?.promptFeedback?.blockReason || "Empty response"
          }, 502);
        }

        let rates;
        try {
          rates = JSON.parse(rawText);
        } catch {
          return json({ ok: false, error: "Could not parse Gemini vehicle estimates.", details: rawText.slice(0, 500) }, 502);
        }

        const smoothKmL = Number(rates.smoothKmL);
        const mixedKmL = Number(rates.mixedKmL);
        const heavyKmL = Number(rates.heavyKmL);
        const wearPerKm = Number(rates.wearPerKm);

        const valid =
          [smoothKmL, mixedKmL, heavyKmL, wearPerKm].every(Number.isFinite) &&
          smoothKmL > 0 && smoothKmL <= 100 &&
          mixedKmL > 0 && mixedKmL <= 100 &&
          heavyKmL > 0 && heavyKmL <= 100 &&
          wearPerKm > 0 && wearPerKm <= 5;

        if (!valid) {
          return json({ ok: false, error: "Gemini returned vehicle rates outside the accepted range." }, 502);
        }

        return json({
          ok: true,
          vehicle: vehicleName,
          smoothKmL: Number(smoothKmL.toFixed(1)),
          mixedKmL: Number(mixedKmL.toFixed(1)),
          heavyKmL: Number(heavyKmL.toFixed(1)),
          wearPerKm: Number(wearPerKm.toFixed(2)),
          source: "gemini-3.5-flash-lite"
        });
      }

      // Street routing: geocoding is performed by the browser.
      // Worker accepts only the ordered coordinates and calls OSRM.
      const coordinates = Array.isArray(body.coordinates) ? body.coordinates : [];

      if (coordinates.length < 2) {
        return json({
          ok: false,
          error: "At least 2 geocoded coordinates are required. MyProfit v88 should geocode stops in the browser first."
        }, 400);
      }

      if (coordinates.length > 25) {
        return json({ ok: false, error: "Maximum 25 route coordinates allowed." }, 400);
      }

      const normalized = [];
      for (let i = 0; i < coordinates.length; i++) {
        const point = coordinates[i];
        const lat = Number(point?.lat);
        const lon = Number(point?.lon);

        if (
          !Number.isFinite(lat) ||
          !Number.isFinite(lon) ||
          lat < 0 || lat > 10 ||
          lon < 99 || lon > 120
        ) {
          return json({ ok: false, error: `Invalid Malaysian coordinates at stop ${i + 1}.` }, 400);
        }

        normalized.push({ lat, lon });
      }

      const coordinateString = normalized
        .map(point => `${point.lon},${point.lat}`)
        .join(";");

      const osrmUrl =
        "https://router.project-osrm.org/route/v1/driving/" +
        coordinateString +
        "?overview=false&steps=false";

      let osrmResponse;
      try {
        osrmResponse = await fetch(osrmUrl, {
          headers: { "User-Agent": "MyProfitRouteWorker/1.0" },
          signal: AbortSignal.timeout(20000)
        });
      } catch (error) {
        return json({
          ok: false,
          error: "Road routing service unavailable.",
          details: error.message
        }, 502);
      }

      if (!osrmResponse.ok) {
        return json({ ok: false, error: `OSRM routing failed (HTTP ${osrmResponse.status}).` }, 502);
      }

      let osrmData;
      try {
        osrmData = await osrmResponse.json();
      } catch {
        return json({ ok: false, error: "OSRM returned invalid JSON." }, 502);
      }

      if (osrmData.code !== "Ok" || !Array.isArray(osrmData.routes) || !osrmData.routes.length) {
        return json({ ok: false, error: osrmData.message || "No road route found." }, 502);
      }

      const route = osrmData.routes[0];
      return json({
        ok: true,
        source: "street-osrm",
        distanceKm: Number((route.distance / 1000).toFixed(1)),
        durationMinutes: Math.round(route.duration / 60),
        stopCount: normalized.length
      });
    } catch (error) {
      return json({ ok: false, error: error?.message || "Unexpected Worker error." }, 500);
    }
  }
};
