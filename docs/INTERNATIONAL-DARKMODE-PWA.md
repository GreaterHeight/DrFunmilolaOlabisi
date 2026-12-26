# v2.1 implementation notes
- WhatsApp uses a local PNG asset and opens a direct `wa.me` chat to +234 903 849 7566 with a prefilled greeting; no contact-page redirect.
- Dark mode persists in local storage.
- French toggle currently localises shared navigation and key interface labels. Full editorial French translation is not yet complete and requires translation/editing of all page content.
- Print stylesheet hides controls/forms and optimises content for paper/PDF.
- Supplied WebP images have 480px/960px variants referenced by `srcset` and `sizes`.
- Manifest and service worker enable basic PWA installability/offline caching on HTTPS.
- Hreflang links use `{{CANONICAL_URL}}` templates and `/fr/` counterpart paths. Replace with approved domain and publish corresponding translated French pages before indexing; the production domain was not supplied.

## v2.5 status clarification
The language control currently changes selected shared navigation labels only. It is not a complete French-language site and must not be represented as one. French routes and hreflang declarations have been withheld until translated pages and an approved canonical domain exist. The canonical domain remains unset in `js/site-config.js` by design.
