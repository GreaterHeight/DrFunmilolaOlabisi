# Cookie and privacy preference panel

The site now displays a privacy preference panel on first visit. Visitors can accept all, reject non-essential, or manage preferences. Choices are stored in localStorage under `fo-cookie-consent-v1`. Essential storage is always active.

**Important current-state limitation:** `analyticsEnabled` remains false and no analytics provider or ID is configured. The panel records an analytics preference but this release does not load analytics scripts or set analytics cookies. Do not enable analytics until a specific provider, data flows, retention, privacy notice and applicable consent requirements have been reviewed and configured.

A persistent “Cookie preferences” control in the footer reopens the panel. This implementation is a technical preference interface, not legal advice or a completed privacy compliance assessment.
