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

The package also includes `search.html` and `offline.html` utility routes.

## Run locally
Open `index.html` in a browser, or serve the directory with any static HTTP server.

## Hosting and deployment

This is a static website. The repository's public project URL has been treated as a GitHub Pages project-site URL for compatibility work; confirm the actual Pages setting and published URL in GitHub before activating SEO metadata or declaring deployment complete.

For GitHub Pages, publish the repository's site files using the repository's Pages settings or an approved deployment workflow. GitHub Pages serves static files; it does **not** execute Netlify Forms or other server-side form handlers. The `netlify.toml` file only applies if the site is deployed on Netlify and should not be interpreted as evidence that GitHub Pages processes forms.

### Forms are a launch blocker until a provider is selected

The enquiry and newsletter forms currently contain Netlify Forms markup. They will not process submissions on GitHub Pages. Before public launch, select and configure a compatible form/newsletter service or move hosting to Netlify, then test delivery, consent capture, retention, access controls and unsubscribe handling. Do not collect real enquiries or newsletter subscriptions until this is verified.

## SEO activation

After the site owner confirms the exact public HTTPS URL, generate canonicals, Open Graph URLs, sitemap and robots references:

```bash
python tools-build-seo.py https://greaterheight.github.io/DrFunmilolaOlabisi/
```

Use the confirmed URL, not the example if the published path differs. The generator supports a project subdirectory. It excludes `offline.html`, `thank-you.html` and `search.html` from the sitemap and marks those utility routes `noindex,follow`. See `docs/SEO-DOMAIN-ACTIVATION.md`.

## Configuration
Edit `js/site-config.js` for future configuration. The WhatsApp destination currently present in the source must be independently reconfirmed by the client before launch.

## Hero video
`assets/video/executive-hero-loop.mp4` is a 13.4-second MP4 motion film assembled from the client's approved photographs. It is muted, loops and has a poster fallback. It is not live-action filmed footage.

## Brand and factual boundaries
The site follows the supplied brand intelligence and project requirements. It does not invent the client's current role, institutional affiliation, chronology, qualifications, awards, impact statistics, contact details or endorsements. Original editorial content is labelled as content prepared for this platform, not prior publications.

See `docs/` for implementation, content and launch notes.

## v3.0 release status

This is a production-readiness candidate and staging handover package, not a production-accepted release. Source-level QA does not establish browser, accessibility, hosting, form-delivery or production acceptance. See `docs/V3.0-PRODUCTION-READINESS-AND-ACCEPTANCE.md`.
