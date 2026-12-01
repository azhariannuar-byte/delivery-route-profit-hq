Delivery Route & Profit HQ — v6

Files in this archive:
- index.html: four-tab PWA interface and route/profit logic
- sw.js: service worker with v6 cache name
- manifest.json: installable PWA metadata
- icon-192.png, icon-512.png, icon-maskable-512.png: PWA icons

v6 updates:
- Tab 1 Route & Stacking and Tab 2 Toll & Route share delivery stops, postcodes, route date, and helper selection in both directions.
- Each job is entered once in Tab 1 with payout, company/street address, and postcode.
- Tab 2 contains one Open Full Loop in Google Maps action.
- One route-level 2-way return via Konica Minolta checkbox replaces per-stop duplicates.
- Delivery stop layout uses address on line 1 and postcode plus remove control on line 2.
- Tab 2 buttons use the dark-green primary / soft-sage secondary theme.
- Existing localStorage records and drafts are retained. The service worker updates its static asset cache only; it does not clear localStorage.

Install/update:
Upload all files to the same root directory on your static HTTPS host. Refresh the PWA after the service worker update is available. Do not clear browser site data if you want to retain device-local records and drafts.
