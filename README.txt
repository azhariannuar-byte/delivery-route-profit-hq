MyProfit v59 — GPS Weather & Light/Dark Mode

MyProfit — v9

Files in this archive:
- index.html: five-tab PWA interface and route/profit logic
- sw.js: service worker with v9 cache name
- manifest.json: installable PWA metadata
- icon-192.png, icon-512.png, icon-maskable-512.png: PWA icons

v7 fixes:
- Tab 1 and Tab 2 now use one shared indexed jobs array: payout, company/street address, and postcode are stored together.
- Editing a job in either tab updates that exact index and renders only the opposite tab; renderers build DOM rows directly and do not call add-job functions.
- Adding/removing a job updates both views without recursive event-triggered synchronization.
- Startup trims trailing empty rows beyond the first two default rows; empty rows with numeric zero payouts are treated as blank.
- Route labels are generated with String.fromCharCode(65 + index): Route A, Route B, Route C, and onward.
- Existing saved job history, saved estimates, and active drafts are retained. No migration clears localStorage.
- Service worker cache name is delivery-route-profit-hq-v7; activation only removes older app caches and does not touch localStorage.

Install/update:
Upload all files to the same root directory on your static HTTPS host. Refresh the PWA after the service worker update is available. Do not clear browser site data if you want to retain device-local records and drafts.


Version 8 updates: JAKIM prayer strip (AlAdhan method 17), GPS-based OpenStreetMap masjid/surau search within a strict 5 km radius, optional notification/audio reminders, postcode-based door-to-door toll planning, and Tab 1 toll sync. Existing localStorage records and drafts are not deleted.


Version 8 updates: JAKIM prayer strip (AlAdhan method 17), GPS-based OpenStreetMap masjid/surau search within a strict 5 km radius, optional notification/audio reminders, postcode-based door-to-door toll planning, and Tab 1 toll sync. Existing localStorage records and drafts are not deleted.


Version 9 updates:
- Added optional 10-minute Asar warning alongside the existing Zohor warning; both use the live/cached JAKIM method 17 timings.
- Added a same-day .ics export with four event alarms (10:00 AM roll-out, Zohor, Asar, and the 4:10 PM Konica cutoff only when 2-way return is enabled). Calendar applications decide whether and how alarms make sound.
- Added always-visible Google Maps and Waze nearby search shortcuts; once GPS is available, both links are centered on the live coordinates.
- OpenStreetMap search automatically retries the Kumi Systems Overpass mirror if the primary endpoint fails or times out. Results remain filtered to 5,000 m.
- Service worker cache is delivery-route-profit-hq-v9. No localStorage keys are cleared, reset, or migrated destructively.


Version 10 update:
- Rebuilt the Open Full Loop in Google Maps URL using Google's Maps Directions URL format (`/maps/dir/?api=1`) with explicit origin, destination, ordered waypoints, and driving mode.
- Waypoint order: optional Gugusan Melur D helper; optional Pre-Hub Feeder Stop; fixed Konica Minolta Business Solutions (M) Sdn Bhd, Seksyen 13, Petaling Jaya hub; each non-empty delivery stop with postcode and Selangor; optional second Konica hub waypoint for 2-way return; optional second Gugusan Melur D helper waypoint.
- Origin and destination are both Subang Bestari, Shah Alam, Selangor.
- Service worker cache name is delivery-route-profit-hq-v10. No localStorage keys are cleared, reset, or migrated destructively. Shared route jobs and all other existing features are retained.
- Google Maps itself limits Maps URL waypoints to three on mobile browsers and nine on other platforms, and Maps URLs are limited to 2,048 characters. A generated link includes all entered stops, but Google may ignore excess waypoints or reject an overlong URL depending on the device/platform. Review the imported stop list before driving.


VERSION 11 UPDATE
- Synchronises the two route-distance inputs through one shared estimatedKm state.
- Auto-estimated tolls always include RM6.50 helper / home-base corridor allowance, plus the detected corridor amount and optional 10% contingency. Estimated toll is copied into the Delivery Profit Tracker toll field.
- Removed the obsolete Section 5 copy card from Toll & Route. Rate Reference is collapsed by default.
- Service worker cache version: delivery-route-profit-hq-v11.
- No localStorage keys are deleted or cleared by this update. Existing v8 auto-toll state remains readable.


VERSION 12 UPDATE
- Replaced the Full Loop Google Maps URL builder with a slash-separated `/maps/dir/` route path for Android's native Google Maps intent handling.
- Stop order: Subang Bestari start; optional Gugusan Melur D helper; optional Pre-Hub Feeder Stop; Konica Minolta Seksyen 13 hub; all non-empty delivery stops; optional Konica return waypoint for 2-way return; optional helper return; Subang Bestari finish.
- Every stop is encoded independently. Literal `/` characters in address text are converted to spaces before URL encoding so they cannot split route segments.
- Existing shared jobs, Route A/B/C synchronisation, toll calculations, Solat strip and alerts are retained. No localStorage keys are cleared or destructively migrated.
- Service worker cache name: delivery-route-profit-hq-v12.


VERSION 13 REPAIR
- Updated the Google Maps route path to the Android-compatible https://www.google.com/maps/dir/ host while preserving the ordered, individually encoded stop segments.
- Removed the legacy corridor-only click handler from Auto-Estimate Route Tolls. The button now has one authoritative handler: the door-to-door estimator, which always adds the RM6.50 helper/home-base allowance, the selected postcode corridor amount, and the optional contingency, then syncs the resulting total to Tab 1.
- No localStorage keys are cleared or removed. Shared jobs, saved trips, drafts, Solat alerts and other features are retained.
- Service worker cache: delivery-route-profit-hq-v13.


VERSION 14 ROUTE LINK UPDATE
- Google Maps directions now use the documented api=1 URL format.
- Long Android routes are split into consecutive legs with up to three intermediate waypoints per leg.
- Every route point is preserved in order across the legs; open each leg sequentially.
- The hub and helper destinations use the current editable fields in the route form.
- No localStorage keys or saved records are cleared or migrated destructively.
- Service worker cache version: delivery-route-profit-hq-v14.


VERSION 15 GOOGLE MAPS LINK FIX
- Removed window.open popup-dependent behaviour from the route builder.
- The button now builds visible, direct-navigation Google Maps leg links.
- Tap each Open Leg link to navigate directly; Android can hand the URL to Google Maps.
- Multi-leg routes remain split into connected segments to respect Android waypoint limits.
- Existing localStorage and saved records are not cleared or migrated destructively.
- Service worker cache version: delivery-route-profit-hq-v15.


VERSION 16 GOOGLE MAPS POINT NORMALIZATION
- Google Maps loop and route preview now share one destination normalizer.
- Each delivery point is built as Company / Address + its postcode + Selangor, Malaysia.
- A postcode already present in the company/address is not duplicated.
- If company/address is blank, postcode-only navigation is used.
- Corrected the default Konica Minolta destination to Infinite Centre, Lot 1, Jalan 13/6, 46200 Petaling Jaya, Selangor, Malaysia.
- Existing localStorage keys and saved records are not cleared or destructively migrated.
- Service worker cache version: delivery-route-profit-hq-v16.


VERSION 17 GOOGLE MAPS BUTTON INITIALISATION FIX
- Registers the Google Maps button click listener before feature initialisation.
- Exposes the route builder as a window function for the guaranteed click handler.
- Displays a visible error in the route area if initialisation or route building fails.
- Keeps Company/Address + postcode point formatting and connected Google Maps legs.
- Existing localStorage data and saved trips are not cleared or migrated destructively.
- Service worker cache version: delivery-route-profit-hq-v17.


VERSION 18 GOOGLE MAPS ROUTE ERROR FIX
- Corrected the route output element lookup inside the route planner scope from the unrelated $ helper to its local $r helper.
- Fixes the reported runtime error: '$ is not defined'.
- Retains company/address + postcode normalization and connected Google Maps route legs.
- Preserves existing localStorage data; no clearing or destructive migration added.
- Service worker cache version: delivery-route-profit-hq-v18.


VERSION 19 GOOGLE MAPS LOOP RESTORATION
- Replaced the split-leg Google Maps builder with the same single-link Directions API pattern used by the working standalone app.
- Uses https://www.google.com/maps/dir/?api=1 with origin, destination, travelmode=driving and ordered pipe-separated waypoints.
- Ordered points come from the PWA route planner: home, optional helper pickup, optional feeder, main hub, each company/address + postcode delivery, optional hub return, optional helper drop-off, home.
- No artificial split into multiple route legs.
- Calls window.open directly from the user click handler and also displays a direct route link as fallback.
- Existing localStorage data, shared jobs, toll estimator, Route A/B/C and Solat alerts are not cleared or destructively migrated.
- Service worker cache version: delivery-route-profit-hq-v19.


VERSION 21 UPDATE (built from v19 source)
- Full-year rolling 365-day .ics export using AlAdhan Shah Alam, Malaysia calendarByCity data with method 17. Includes 10:00 AM roll-out, daily Zohor and Asar, optional 10-minute prayer warnings, and optional 4:10 PM Konica cutoff.
- Alerts now show a sticky in-app dismissible banner, use a four-second repeating Web Audio chime after audio is unlocked by a screen tap, and request persistent heads-up system notifications. Existing alerts-enabled localStorage key is retained.
- Removed Quick Toll Tap/custom accumulating toll controls and their code path. Actual toll and actual parking/other are direct numeric inputs synchronized between Toll & Route and Route & Stacking.
- Added Start New Day (Reset Form Only) on both route tabs. It resets active route/job/actual draft inputs and dates only; saved Daily Jobs, Monthly Report, saved route records and saved stacking plans are not cleared.
- Added automatic postcode/address geocoding + OSRM driving-loop distance/time estimation. If services fail, the app labels the fallback as Haversine ×1.32 road factor at 42 km/h. Estimates sync to Tab 1 and Tab 2.
- Open Full Loop in Google Maps remains removed from the v19 route workflow. Toll estimate logic and existing JAKIM strip/Masjid-Surau feature are retained.
- Service worker cache: delivery-route-profit-hq-v21. No upgrade code removes or clears localStorage keys.

Operational note: OSRM/Nominatim are public services and may rate-limit or fail. Geocoding by postcode yields postcode-area estimates, not exact company entrances. Prayer times use AlAdhan method 17 (JAKIM calculation) for Shah Alam; this is not a direct import of JAKIM e-Solat's published timetable and can differ from the local zone timetable. OSRM driving time is route-profile based, not live traffic. Calendar alarms are delivered by the phone's calendar app; exact sound and heads-up behavior depends on Android/calendar notification settings.


VERSION 22 FIXES
- Full-year JAKIM 365-day ICS export now shows immediate progress and visible error/success status in #icsStatus.
- Removed the single-day Sync Today ICS button. After export, a visible .ics download link and Share / Open in Calendar button are rendered; sharing uses a File when supported, otherwise a calendar data URI. No hidden anchor is auto-clicked after fetch.
- Added fixed Quick Toll Tap buttons for LDP, SILK, BESRAYA, GCE and NKVE, custom amount, and undo. Each tap applies one amount directly to Actual Toll Paid and syncs the paired field without dispatching recursive input events.
- Added Calculate Loop KM & Time buttons in both route tabs, using the existing OSRM estimator and built-in postcode-centroid Haversine fallback (1.32x road distance, 42 km/h). Centroid fallback is approximate; OSRM route result is preferred.
- KL inner-south postcodes 50000-59999 (including 50470 and 57000) are classified Local Outer Ring RM0 before South-West matching.
- Start New Day resets active form values, sets date today, and creates exactly two blank shared jobs; tap history and actual expense inputs reset to zero. Saved Daily Jobs and Monthly Report records are not changed.
- Removed the Google Maps loop button, generated Google Maps route link, and waypoint helper text. Waze workflow remains separate.
- Existing localStorage is not cleared; service worker cache version: delivery-route-profit-hq-v22.


VERSION 23 AUDIT / FIXES
- ICS annual export now requests AlAdhan calendarByCity by year/month, for every month overlapping the 365-day date window. This fixes the invalid year-only calendarByCity request and supports a window crossing into the next year.
- ICS export retains the visible download link and Share / Open in Calendar action.
- Loop estimator now synchronously calculates a postcode-centroid Haversine estimate (1.32× road factor at 42 km/h) and populates both tabs before requesting OSRM. OSRM then refines the same estimate using the built-in route coordinates; if OSRM is unavailable, the instant fallback remains visible.
- Exact route anchor coordinates used: Subang Bestari 3.1785,101.5515; Gugusan Melur Kota Damansara 3.1536,101.5867; Konica Minolta PJ 3.1165,101.6368.
- Built-in postcode coordinate lookup covers 40000–68100 with exact common postcodes and representative postcode-band centroids. These are planning centroids, not exact company entrances.
- Start New Day writes the clean active draft (2 blank route rows, cleared route/feeder/KM/time and zero actuals) before the shared route-row renderer. It does not modify the saved settings/history record store used by Daily Jobs and Monthly Report.
- Service worker cache version: delivery-route-profit-hq-v23. No localStorage clear/remove operation was added.

VERSION 56 — VISUAL REFRESH AND SOURCE AUDIT
- Source package supplied for this build identifies the application shell as app-version v55 and the service-worker cache as delivery-route-profit-hq-v55.
- Confirmed no Cloudflare Worker endpoint, Gemini API integration, Cloudflare D1/KV binding, or frontend API-key reference exists in the supplied source. This package remains a static PWA and is not cloud-connected.
- Refreshed the PWA identity with a custom route-and-location icon, updated manifest metadata, and a restrained white / deep-green interface.
- Removed the emoji brand mark and replaced it with inline vector artwork. No emoji are used in the visible app brand.
- Updated service-worker cache to delivery-route-profit-hq-v57. The worker only manages this app's cache and does not access or clear localStorage.
- No application calculation logic, storage keys, saved trip structures, draft keys, or delivery records were intentionally changed.
- Existing localStorage keys observed in the source include: profit_tracker_active_draft_v1, smart_route_planner_active_draft_v1, smartRouteOptimizerRecordsV1, drph_quick_toll_history_v22, drph_feeder_stops_v1, smartRouteOptimizerActualKmDraftV1, drph_auto_toll_active_v11, drph_auto_toll_active_v8, drph_sound_alerts_v8, drph_early_zohor_v8, drph_early_asar_v9, drph_include_konica_ics_v23, and versioned prayer / OSRM caches.
- Visual-only release. Back up existing records before deployment as a general precaution; do not clear browser site data during update.


v57 visual identity update: app renamed MyProfit; new white-background icon family; floating navigation tabs and separated floating profit metric cards. Existing calculation and localStorage logic retained.


V58 UPDATE
- Added GPS-based current weather and next-six-hour hourly forecast using Open-Meteo (no API key, no Gemini dependency).
- Reuses GPS coordinates from the existing nearby Masjid/Surau feature when available.
- Added manual Light/Dark mode toggle with persistent preference in myprofit_theme_preference_v1.
- Added isolated weather cache in myprofit_weather_cache_v1.
- Existing OSRM route distance/duration, toll calculations, profit calculations, saved jobs, reports and route drafts are unchanged.
- Service worker cache version advanced to myprofit-v59.


MyProfit v59 updates:
- Larger circular floating remove controls for route and feeder entries.
- Visible Light/Dark theme toggle in the header; preference persists.
- Weather panel prioritises air-quality/haze indicator, rain probability, hourly rainfall and forecast rain periods.
- Open-Meteo Air Quality forecast is modelled data, not an official APIMS monitoring-station reading.
- No Gemini integration. Existing route, toll, profit and local storage logic retained.


MyProfit v60 - Mobile Navigation & Jobs Edition
- Fixed five-tab bottom navigation: Stack, Toll, Jobs, Weather, Surau.
- Weather moved into its own tab; Surau tab contains place search and GPS functions.
- Daily, Weekly and Monthly completed-job summary cards with expandable breakdowns and CSV export.
- Circular Sun/Moon theme control and deep charcoal dark palette.
- Circular inside-input clear controls for text, postcode, search, email and telephone fields.
- GPS uses high accuracy with a 15-second timeout and saved coordinate fallback.
- Google Places Nearby Search is routed through a protected Cloudflare Worker endpoint configured in localStorage key myprofit_places_proxy_endpoint_v1. Until configured, direct Google Maps and Waze shortcuts remain available.
- Existing green bar-chart icon, route/toll calculations and localStorage records retained.
- No Gemini integration.


MyProfit v61 - Blank Screen / Navigation Repair
- Replaced the generic nav element with an isolated div#myProfitBottomNav to prevent legacy nav CSS from overriding its fixed-bottom layout.
- Added final high-specificity fixed-bottom styles with Android safe-area padding.
- Updated all navigation event selectors to target the isolated bottom bar.
- Added deterministic startup guard to activate the Stack view and reset restored scroll position.
- Kept all six view sections and their existing IDs; Stack is the initial active view.
- Preserved the existing green bar-chart icon assets byte-for-byte.
- No storage keys, route/profit calculations, saved records, or Gemini settings were cleared.


MYPROFIT v62 STABILITY BUILD (7 DECEMBER 2026)

Changes in this build:
- Unified the Start New Day controls in Stack and Toll so they share the same size, colour, border, radius, font weight and visual treatment.
- Unified primary and secondary action styles across the Stack and Toll screens.
- Route estimates now geocode the actual ordered route addresses and request a driving route from OSRM.
- Removed the fabricated Haversine/postcode-centroid fallback from the active route-estimation path. If address resolution or routing fails, the app reports that the estimate is unavailable instead of displaying guessed kilometres or driving time.
- Added a 20-second timeout to the routing request.
- Route recalculation now responds to changes in delivery address fields as well as postcode fields.
- Preserved existing localStorage keys, saved route records, settings and drafts. No broad localStorage clearing or destructive migration was added.
- Updated the service worker cache name to myprofit-v62.

Important service limitations:
- Address lookup uses the public OpenStreetMap Nominatim service and route calculation uses the public OSRM demo service. Both are best-effort public services, subject to availability and usage policies; neither provides an SLA.
- Toll suggestions remain planning estimates based on the app's existing toll data and postcode/corridor logic. They are not verified live toll-gate routing results. Confirm tolls using the actual navigation route.
- Gemini and Cloudflare are not connected in this build. The core app is intended to work without either. Gemini can be added after the local app has been tested; the MyKalori Worker has not been changed or reused.

Validation performed:
- Extracted inline JavaScript and passed `node --check`.
- Passed `node --check` on sw.js.
- Parsed manifest.json successfully.
- Checked literal HTML IDs and references; the remaining four references are generated/conditional fields.
- A full Android-device interaction test has not been performed in this environment. Please test on the target phone before replacing the live PWA files.
