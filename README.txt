MyProfit v63

Files: index.html, app-v63.js, sw.js, manifest.json, three unchanged icons, worker.js.

GitHub Pages: upload all files at repository root and enable Pages. Open the HTTPS Pages URL.
Cloudflare Worker: deploy worker.js as a Worker, then run `wrangler secret put GEMINI_API_KEY` and paste the Worker URL into MyProfit Settings. The browser stores only the Worker URL, never the Gemini API key.

Storage preservation: all legacy localStorage keys remain in place. No destructive migration or localStorage clearing is performed. Service worker only manages Cache Storage.

Reliability: Online driving distance/time comes from OSRM route data. Gemini provides textual route interpretation only and cannot change numeric metrics. Toll amounts are postcode corridor planning estimates with RM6.50 allowance and 10% contingency; they are NOT exact plaza-by-plaza tariffs. Offline route distance uses postcode centroids x 1.32 and 42 km/h.

Public OSRM and Gemini availability/rate limits apply. The offline fallback requires supported postcodes. The supplied toll corridor values are planning profiles, not a verified current Class 1 gate-to-gate toll matrix.
