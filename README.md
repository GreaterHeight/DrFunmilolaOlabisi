# Dr. Funmilola Olabisi — Website Implementation v1.0

**Prepared by:** GreaterHeight Technologies  
**Build type:** Static, responsive website source package  
**Status:** Complete Foundation-scope staging implementation; not deployed; launch blockers recorded below.

## What's included

- Homepage and six supporting routes: About, Expertise, Professional Experience, Achievements & Contributions, Contact and Privacy Notice.
- Responsive navigation, mobile menu, accessible skip link, focus styling and reduced-motion support.
- Brand-led editorial design using the supplied provisional Forest Green and Royal Purple anchors, Warm Ivory and functional neutrals.
- Nine client-supplied photographs, mapped to relevant sections and preserved as WebP source assets.
- Original project-created website copy, with strategic interpretation kept separate from unsupported factual claims.
- Baseline page titles/descriptions, favicon, robots.txt and sitemap template. No PWA manifest or service worker is activated because PWA is an unapproved add-on.
- Contact form interface with safe no-recipient behaviour. It does not silently discard or pretend to send enquiries.
- Editable source files and a project handover checklist.

## Run locally

No build step or package installation is required. Serve this folder using any static HTTP server. For example:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

Opening the HTML files directly also works for most page content, but a local HTTP server is recommended for testing navigation and asset paths.

## Content and truth controls

This build deliberately does not publish:

- a verified current appointment or employer;
- exact qualification names, awarding institutions or dates;
- a dated career chronology;
- awards, testimonials, publications or quantified outcomes;
- public email, telephone, WhatsApp or social profile URLs;
- WATS endorsement or institutional affiliation claims.

The project source set identifies the brand name as a working label and flags name/credential styling for confirmation. The site therefore uses the working label in staging only. Do not treat this build as approved for public launch until the launch checklist is cleared.

The homepage includes an original editorial statement explicitly identified as project-created copy, not a quotation from Dr. Olabisi.

## Brand implementation

The brand guide identifies Forest Green `#1A4D3A` as the identity anchor and Royal Purple `#7851A9` as the secondary colour. Eight master HEX references are provisional pending resolution of the source swatch discrepancy. The stylesheet uses these supplied references conservatively. The current build uses system serif and sans-serif font stacks to avoid introducing an unapproved font choice, licence dependency or third-party font request. The guide’s proposed font direction remains unapproved.

## Photography

The supplied nine photos are in `assets/images/`. The homepage hero uses the wide office portrait. The About page uses the formal portrait. Speaking and academic-regalia images are used contextually. The low-resolution vertical regalia images are retained in the asset set but not enlarged for hero use.

Before public release, record creator/provenance and confirm usage rights, permissions for visible institutional marks and any identifiable event attendees. The academic-regalia image on the Achievements page is currently captioned with a permissions note and should not be publicly released until cleared.

## Contact form limitation

The form validates the visitor's fields. If `publicEmail` is configured in `js/site-config.js`, submission opens the visitor's email application with a prepared message. If it is blank, the form copies the enquiry text where browser clipboard permission is available and explicitly tells the visitor that no recipient is configured. It does not send or store submissions.

To make contact delivery fully operational, configure a verified public email or add a separately approved secure form endpoint and spam protection. Do not invent the recipient.

## Analytics

Analytics is not activated because no provider, account, identifier or consent decision was supplied. Do not add a tracking ID until the owner and configuration are confirmed. The Foundation baseline analytics allowance is not considered complete until the provider/account is configured and tested.

## Deployment

The candidate domain in the project brief is unverified. Replace `[APPROVED-DOMAIN]` in `sitemap.xml`, set the canonical URL in `js/site-config.js`, configure hosting/DNS/HTTPS, and run the production QA checklist. No domain, hosting account, repository or deployment credentials were supplied; this package has not been deployed.

## Scope note

This implementation covers the Foundation website baseline. The calculator's 23 marked feature rows are not treated as approved add-on scope because the Project Brief explicitly records that client acceptance, pricing basis and overlap validation are outstanding. PWA/offline features, site search, cookie preference management, expanded structured data, Insights publishing hub, advanced filters/reading features, ongoing care and similar extensions are not activated as contracted deliverables here.

## Suggested deployment

The package is platform-neutral static HTML/CSS/JS. It can be hosted on a static host selected by the project owner. The hosting provider must support HTTPS and the chosen form/analytics configuration. No hosting platform is represented as approved.
