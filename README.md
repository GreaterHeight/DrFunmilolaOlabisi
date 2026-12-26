# Dr. Funmilola Olabisi — Personal Brand & Digital Authority Website v3.0

Premium editorial website implementation by GreaterHeight Technologies.

## Routes
- `index.html` — Home
- `about.html` — Professional profile
- `expertise.html` — Expertise architecture
- `experience.html` — Professional practice
- `speaking.html` — Speaking and teaching
- `insights.html` — Editorial perspectives
- `insight-invisible-architecture.html`
- `insight-records-to-insight.html`
- `insight-institutional-integrity.html`
- `projects.html` — Projects and contributions framework
- `achievements.html` — Academic milestones and evidence
- `contact.html` — Professional enquiry form
- `privacy.html` — Provisional privacy notice
- `thank-you.html` — Form confirmation

## Run locally
Open `index.html` in a browser, or serve the directory with any static HTTP server.

## Deploy
The package includes `netlify.toml` and uses Netlify Forms for enquiry and newsletter capture. Deploy the directory to Netlify, verify form detection and configure form notifications.

## Configuration
Edit `js/site-config.js` for future configuration. The verified WhatsApp destination +234 903 849 7566 is already configured.

## Hero video
`assets/video/executive-hero-loop.mp4` is a 13.4-second MP4 motion film assembled from the client's approved photographs. It is muted, loops and has a poster fallback. It is not live-action filmed footage.

## Brand and factual boundaries
The site follows the supplied brand intelligence and project requirements. It does not invent the client's current role, institutional affiliation, chronology, qualifications, awards, impact statistics, contact details or endorsements. Original editorial content is labelled as content prepared for this platform, not prior publications.

See `docs/` for implementation, content and launch notes.

## v2.6 changes
- Explicit newsletter opt-in consent on all subscription forms.
- Updated provisional privacy notice and launch dependencies.
- Conservative Person and WebSite structured data added across the site.
- Newsletter consent styling for light and dark modes.
- See `docs/V2.6-IMPLEMENTATION-RECORD.md`.

## v2.7 changes
- Added an interactive, keyboard-operable institutional systems lens on the homepage. The module is explanatory, not a claim of institutional outcomes or client-specific case studies.
- Updated asset inventory and hash register for this release.
- Corrected release heading to v2.7.

## v2.8 changes
- Replaced the single SVG-only manifest icon declaration with generated 192px and 512px PNG icons plus a maskable icon, all derived from the existing approved brand favicon.
- Added Apple touch icon references across HTML routes.
- Rebuilt the service worker with a release-specific cache namespace, complete route precache, network-first page navigation, cache-first static resources with background refresh, offline fallback, and explicit same-origin/GET-only boundaries.
- Service worker intentionally does not intercept POST form submissions or third-party requests.
- PWA installation still requires HTTPS (or localhost) and successful browser-level manifest/service-worker validation.

## v2.9 changes
- Corrected the service-worker update prompt: newly installed waiting workers now receive the `SKIP_WAITING` message, matching the already-waiting-worker path. The page reload is driven by `controllerchange`, avoiding a reload that left the waiting worker inactive.
- Added `tools/qa_release.py`, a repeatable source-package QA script covering all 16 HTML routes, local references, unique IDs, headings, image alt attributes, JSON-LD syntax, required form consent, manifest assets, service-worker precache paths and JavaScript syntax.
- Added a release QA report and a browser/device acceptance matrix. Source QA is not represented as live browser, accessibility certification or production acceptance.


## v3.0 release status

This is a production-readiness candidate and staging handover package. See `docs/V3.0-PRODUCTION-READINESS-AND-ACCEPTANCE.md`. It is not production accepted; browser and hosting-dependent checks remain open.
