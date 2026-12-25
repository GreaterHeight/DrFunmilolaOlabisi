# Implementation & Integration Notes — v2.0

## What is implemented

- Premium editorial visual system based on the supplied brand palette direction.
- Executive video hero: a 13.4-second muted MP4 assembled from the client's approved office and speaking photographs; autoplay, loop, inline playback and poster fallback.
- Responsive navigation and mobile menu.
- Dedicated Home, About, Expertise, Experience, Speaking, Insights, Projects/Contributions, Achievements, Contact, Privacy and article experiences.
- Original editorial content prepared for this website, not represented as previously published work or client quotations.
- Professional enquiry form and newsletter subscription form configured as Netlify Forms.
- Floating WhatsApp contact control with configurable destination.
- Page-specific metadata, semantic headings, accessible form labels, sitemap template, robots file and basic security headers.

## Contact form

The contact form uses Netlify Forms (`name="professional-enquiry"`). After deploying this package to Netlify:
1. Confirm form detection in the Netlify dashboard.
2. Configure notification routing to the client-approved recipient.
3. Submit test enquiries and verify receipt, spam handling and notification delivery.
4. Confirm the privacy notice reflects the actual processor and retention practice.

No email address or recipient has been invented.

## Newsletter

The subscription form uses Netlify Forms (`name="newsletter-subscription"`). It captures an email address and requires:
1. A Netlify deployment.
2. Form detection and notification routing.
3. A defined subscriber-management and sending workflow before any newsletter campaign is sent.
4. An unsubscribe mechanism in the eventual email platform and an appropriate privacy notice.

Form capture is not the same as an email marketing platform. This implementation does not pretend to send newsletters automatically.

## WhatsApp

The floating WhatsApp control is present on every page. The destination number is intentionally blank in `js/site-config.js` because no verified client WhatsApp number was supplied. Until configured, it routes visitors to the contact form with the WhatsApp enquiry type preselected. Set `whatsappNumber` to the verified international digits-only number to activate direct `wa.me` chat.

## Video hero

The MP4 is a real browser-playable video file. It is an editorial motion treatment built from the approved still photographs, not live-action footage. If a filmed executive hero video is later supplied, replace `assets/video/executive-hero-loop.mp4` and its poster while preserving the same implementation contract.

## Remaining launch configuration

- Approved canonical domain and hosting account.
- Verified WhatsApp number.
- Client-approved enquiry notification email.
- Netlify form activation and notification routing.
- Newsletter audience platform and sending workflow.
- Analytics provider/account if required for launch.
- Final legal review of privacy language.
- Permission review for visible institutional marks in academic-regalia photographs.
- Final browser, device, accessibility and performance testing.
