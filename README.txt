Delivery Route & Profit HQ — v7

Files in this archive:
- index.html: four-tab PWA interface and route/profit logic
- sw.js: service worker with v7 cache name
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
