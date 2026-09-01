# NIRMAAN — Disaster Response Platform (Prototype)

A static, front-end-only prototype of a national disaster response platform:
1. **Public Portal** (`index.html`) — threat map, SOS beacon, hazard reporting, shelter locator
2. **Command Center** (`admin.html`) — GIS layers, sensor telemetry, predictive simulation, alert broadcast, triage
3. **Field Responder** (`field.html`) — offline-first task routing, missing person registry, inventory

Built with plain HTML/CSS/JS + Leaflet.js (map) — no build step, no backend. All "live" data in
`js/mock-data.js` is simulated so the whole thing runs entirely on GitHub Pages for free.

## Deploy on GitHub Pages
1. Create a new GitHub repo and upload this whole folder (keep the `css/` and `js/` folders intact).
2. Go to **Settings → Pages** → under "Build and deployment" choose **Deploy from a branch**,
   branch `main`, folder `/ (root)` → Save.
3. Wait ~1 minute, then visit `https://<your-username>.github.io/<repo-name>/`.
4. `index.html` is the entry point and links to the other two pages.

## Note on scope
This is a demo/prototype for coursework or portfolio use. Real deployment of features like
SMS alert dispatch, live satellite/sensor feeds, and AI hazard-spread modeling requires a backend,
paid APIs (e.g. real map tiles at scale, CAP alert gateway, SMS provider), and government data
partnerships — none of which can run on static GitHub Pages hosting.
