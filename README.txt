Delivery Route & Profit HQ — Unified 3-tab PWA
Files: index.html, manifest.json, sw.js, icon-192.png, icon-512.png, icon-maskable-512.png, README.txt.
Tabs: Route & Tolls; Profit & Stacking; Monthly Report.
Existing route history key smartRouteOptimizerRecordsV1 and tracker key deliveryProfitTrackerV1 are retained.
Active tracker draft key profit_tracker_active_draft_v1 is retained. Service worker updates do not clear localStorage.
Auto-estimated corridor profile applies the user-requested fixed RM6.50 Helper & Home-Base allowance and 10% contingency, in addition to the detected delivery corridor tolls (including LATAR manual allowance when Far North applies).
Confirm toll routes in Waze/Google Maps; the estimate is a planning budget, not a live toll quote.
