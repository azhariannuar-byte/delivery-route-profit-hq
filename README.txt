Delivery Route & Profit HQ — Unified 4-tab PWA v2

Files: index.html, manifest.json, sw.js, icon-192.png, icon-512.png, icon-maskable-512.png, README.txt.
Tabs: Route & Stacking; Toll & Route Planner; Daily Jobs; Monthly Report. Vehicle & Rates remains inside settings.

Compatibility: Existing route history key smartRouteOptimizerRecordsV1 and tracker key deliveryProfitTrackerV1 are retained. Existing active draft keys and Copy Backup / Import Backup are retained. Service worker cache version is v2 and does not clear localStorage.

Workflow: Toll & Route Planner can send estimated toll and distance to Route & Stacking. Saving actual KM and toll in the Toll tab also copies those actuals and the delivery date into the Route & Stacking actual-result fields. Save the stacked actual result in Route & Stacking to include its payouts, actual distance, automatically calculated fuel (if the actual fuel field is left blank), wear, toll and other costs in Daily Jobs and Monthly Report.

Reports include completed actual stacked trips only; estimates are excluded. One stacked trip is counted once, regardless of the number of jobs inside it.

Auto-estimated corridor profile retains the configured RM6.50 Helper & Home-Base allowance and 10% contingency, in addition to the detected delivery corridor tolls. Confirm toll routes in Waze/Google Maps; this is a planning estimate, not a live toll quote.

This version has been syntax- and archive-checked, but still requires live browser testing on Android and iPhone before replacing the previous deployment.
