# Prelaunch QA checklist

Record tester, date, environment, browser/device, evidence link and defect ID for each failed item. “Pass” means observed in the production candidate, not assumed from source code.

## Owner and content approval

- [ ] Canonical public name, legal name, address/unit/postal code, primary phone, email, coordinates/pin and domain approved.
- [ ] Physical shop hours, phone hours, after-hours handling, holiday hours and response expectation approved and represented separately.
- [ ] Alternate numbers and same-address/duplicate business records resolved.
- [ ] Exact current ICBC program designation, wording and permitted logo use approved immediately before launch.
- [ ] Current services, vehicle classes, mobile scope, pickup/drop-off, courtesy vehicles, walk-ins, cleanup and availability language approved.
- [ ] ADAS provider, equipment, supported procedures/systems, authorization and documentation approved—or page/claims withheld.
- [ ] One warranty policy has owner/legal approval and fully replaces conflicting legacy language—or all warranty claims/page are withheld.
- [ ] Glass/material terminology, safe-drive-away process and service timing language approved.
- [ ] History/1998 narrative, people, roles, credentials and community claims have evidence and consent—or are omitted.
- [ ] Private insurers/workflows approved; no stale insurer logos/names.
- [ ] Privacy policy matches the implemented data flows/providers/retention/contact and has review.
- [ ] Accessibility response contact/owner and process approved.
- [ ] No `OWNER VERIFICATION REQUIRED`, placeholder, lorem ipsum, fake person, fake testimonial, invented statistic or unresolved token appears in rendered HTML, metadata, schema, email or PDF.

## Content accuracy and usability

- [ ] Every route matches its page brief and has one distinct purpose/H1.
- [ ] Titles/descriptions are unique, natural and accurate at likely display lengths.
- [ ] No unsupported “24/7,” “free,” “same-day,” “best,” “top-rated,” “certified,” “approved,” “lifetime,” “all makes/models” or “founded in 1998” statement.
- [ ] ICBC page links to current official sources, displays a real review date and preserves coverage/authorization caveats.
- [ ] Coin/size criteria are not presented as a customer guarantee or remote diagnosis.
- [ ] OEM/aftermarket language is neutral, precise and consistent with approved policy.
- [ ] “Book” buttons and copy make clear that submission is a request until human confirmation.
- [ ] Mobile, pickup/drop-off and courtesy terms are distinct and availability-dependent.
- [ ] Warranty terms are consistent everywhere, including FAQ, service pages, emails and form acknowledgments.
- [ ] City/service-area copy does not imply a storefront or availability that does not exist.
- [ ] Technical/resources have reviewer and meaningful reviewed/modified dates where promised.
- [ ] Phone, email, address, hours, maps, sources, social and review links work.
- [ ] No copied competitor copy, fake awards, scraped review text without permission or unsupported aggregate counts.
- [ ] Grammar, Canadian spelling, punctuation, link labels and terminology are consistent.

## Assets and brand

- [ ] Vector logo, colour/type tokens and usage permission received; tiny legacy raster is not the only master.
- [ ] All photos have source, rights, consent, recency and depicted-service approval.
- [ ] No readable plate, VIN, key, customer document, claim screen, phone/computer data or unconsented person at original resolution.
- [ ] No obsolete equipment/service, stock image posed as Rapid, unsafe technique or insurer/manufacturer mark without permission.
- [ ] Images have correct crop/focal point on mobile/tablet/desktop and no critical text baked in.
- [ ] Meaningful alt text; decorative images use empty alt; captions accurately describe evidence.
- [ ] Width/height/aspect ratios reserved; responsive modern formats generated; file weights within budget.
- [ ] Video has captions, transcript, poster, controls and no autoplay sound/flashing.

## Navigation and responsive UI

- [ ] Header, services menu, mobile menu, breadcrumbs, footer, CTA bands and mobile action bar contain only approved routes.
- [ ] Current page indication is accessible; dropdown/disclosure opens, closes and returns focus correctly.
- [ ] Call and Book are reachable without covering text, form controls, cookie controls or focused elements.
- [ ] No horizontal scrolling at 320 CSS px except purpose-built scroll regions with labels.
- [ ] Layout tested at 320, 375, 390, 768, 1024, 1280 and 1440 px, plus landscape mobile.
- [ ] Text zoom 200% and browser zoom/reflow tested; line lengths and tap targets remain usable.
- [ ] Long names, validation messages, translated/autofill values and disabled gated modules do not break layout.
- [ ] Print/basic reader view preserves essential contact/policy content where applicable.

## Booking form — functional

- [ ] Basic no-JavaScript or progressively enhanced submission works as specified.
- [ ] Step order, back/next and refresh behaviour preserve appropriate values.
- [ ] Conditional questions show only for relevant damage/claim/approved options.
- [ ] “Not sure” path works for damaged-glass and insurance selections.
- [ ] Required fields are truly minimal; VIN/photos/claim number are optional/conditional per approved process.
- [ ] Client validation assists; server validation remains authoritative and rejects unknown/oversized input.
- [ ] Input normalization does not corrupt names, extensions, VINs or international-friendly email/phone data.
- [ ] Preferred dates respect approved lead time/timezone and are visibly preferences, not available slots.
- [ ] Double-click, refresh, network retry and back navigation do not create duplicate delivery.
- [ ] Success appears only after durable acceptance; reference ID is opaque and not in URL/analytics.
- [ ] Staff notification reaches correct primary/backup sink and includes only approved fields.
- [ ] Customer acknowledgment, if enabled, accurately says request received and has correct reply/contact path.
- [ ] Delivery timeout/retry/outage gives an honest recoverable error and operational alert.
- [ ] Spam, honeypot, minimum-fill, rate-limit and Turnstile paths tested without trapping normal users.
- [ ] Upload type, magic bytes, count, size, private storage, access, malware handling, metadata stripping and expiry tested—or upload absent.
- [ ] Form data never appears in console, URL, client error service, analytics, access logs or email subject.

## Booking form — accessibility

- [ ] Every control has a persistent visible label, programmatic name and helpful instructions.
- [ ] Correct autocomplete tokens and input modes; placeholders are examples, not labels.
- [ ] Fieldsets/legends group related choices; required status is conveyed in text/programmatically.
- [ ] Error summary receives focus, links to controls, and each control exposes the same actionable error.
- [ ] Error and status messaging does not depend on colour; screen reader announcement tested.
- [ ] Step progress is understandable without CSS; focus moves logically on next/back/error.
- [ ] Keyboard-only, VoiceOver/Safari and at least one second screen-reader/browser flow passes.
- [ ] Time limits absent or extendable; no drag-only/cognitive puzzle; Turnstile has accessible fallback.
- [ ] Consent wording is understandable and not preselected where affirmative consent is required.

## Accessibility — sitewide WCAG 2.2 AA target

- [ ] Unique descriptive page titles; logical heading hierarchy; one H1.
- [ ] Skip link and semantic header/nav/main/footer landmarks.
- [ ] All interactive elements keyboard operable with visible focus and sensible focus order.
- [ ] Focus is never hidden by sticky UI; focus appearance meets WCAG 2.2.
- [ ] Normal text contrast ≥4.5:1; large text and UI/meaningful graphics ≥3:1.
- [ ] Information is not colour-only; links distinguishable in context.
- [ ] Targets meet minimum size/spacing requirements; adjacent controls are not error-prone.
- [ ] FAQ, menus, dialogs, gallery and notices expose correct names/states/roles.
- [ ] Reduced motion, forced-colours/high-contrast and zoom preferences tested.
- [ ] Maps/third-party content have accessible alternatives and do not block core tasks.
- [ ] Automated axe reports have no serious/critical issues; all findings manually triaged.
- [ ] Accessibility page/contact route tested, including alternative method.

## SEO and indexation

- [ ] Production canonical origin, `https`, `www` policy and trailing-slash policy are consistent.
- [ ] Every indexable page returns 200, self-canonicalizes, has unique title/description/H1 and is in sitemap.
- [ ] Sitemap contains only canonical approved 200 URLs; truthful `lastmod`; no thank-you/API/preview/withheld pages.
- [ ] `/thank-you` returns 200 with `noindex,follow`, is absent from sitemap and contains no submission data.
- [ ] Preview/staging is access-controlled and `noindex`; no production canonical leakage or sitemap submission.
- [ ] Robots allows required CSS/JS/images and Googlebot/Bingbot/OAI-SearchBot; GPTBot matches owner policy; sitemap URL works.
- [ ] All rows in redirect map tested: literal 301 or reviewed 410, one hop, no loop, destination canonical 200.
- [ ] No redirect resolves to a withheld route. Gated rows were tested against the actual launch gate state and landed on `withheld_fallback_url` wherever the gate is not approved.
- [ ] HTTP, `www`, case and trailing-slash variants converge in one hop where platform permits.
- [ ] Unknown URL returns a useful true 404, never soft-404/homepage 200.
- [ ] No accidental canonical/noindex conflict, duplicate route, faceted/query indexation or orphan page.
- [ ] Breadcrumbs/links and JSON-LD URLs match canonical route registry.
- [ ] Search Console and Bing verification installed without exposing secret tokens.

## Structured data

- [ ] Rendered JSON-LD parses and passes Schema.org Validator; eligible types checked in Rich Results Test.
- [ ] One stable organization and location entity; page nodes reference IDs instead of conflict.
- [ ] NAP, coordinates, hours, profiles, area served and services match visible approved content/config.
- [ ] No self-serving third-party `Review`/`AggregateRating`, fake awards, stale opening date, credentials or insurer endorsement.
- [ ] `BreadcrumbList` exactly matches visible links.
- [ ] `Article` author/reviewer/images/dates are real; modified date changes only for meaningful review.
- [ ] Feature-gated service schema disappears with page/navigation/sitemap.
- [ ] JSON-LD serialization is XSS-safe and contains no user data.

## Performance

- [ ] Representative home, service, ICBC, guide and booking pages meet CI budgets on mobile throttling.
- [ ] Field target plan for LCP ≤2.5s, INP ≤200ms and CLS ≤0.1 at p75 is instrumented.
- [ ] No unnecessary client component/hydration; initial compressed JS within approved budget.
- [ ] Only actual LCP image preloaded; responsive `sizes` correct; below-fold media lazy.
- [ ] Fonts self-hosted/licensed/subset with fallback metrics; no text-blocking remote request.
- [ ] No map/video/heavy widget loaded before intent; no duplicate analytics scripts.
- [ ] Layout shifts from images, fonts, validation, consent and sticky bar ≤0.1.
- [ ] Cache headers, compression, immutable asset hashes and image CDN verified.
- [ ] Low-end device/slow network interaction and booking tested, not Lighthouse only.

## Security and privacy

- [ ] Dependency versions are patched stable releases; lockfile frozen; reachable advisories reviewed.
- [ ] Secrets only server-side, separated by environment and rotated before production.
- [ ] Form mutation validates origin/host/CSRF design, method, content type, schema and body limits.
- [ ] Rate limits cannot be trivially bypassed and provide accessible honest failures.
- [ ] XSS/injection payloads in every text field are escaped in UI, email, logs and downstream sink.
- [ ] CSP works without production `unsafe-eval`; nonce/hash and all third-party origins reviewed.
- [ ] HSTS after HTTPS validation; frame, MIME, referrer and permissions headers present.
- [ ] No source maps/secrets/internal errors exposed; error IDs contain no sensitive data.
- [ ] Analytics and error monitoring contain none of name/email/phone/VIN/claim/notes/files/reference.
- [ ] Privacy policy, cookie/consent, provider contracts, retention/deletion and access controls match reality.
- [ ] Form/export deletion request tested end to end; staff access is least privilege with offboarding.
- [ ] Backups/recovery and incident contact tested; preview/test sinks cannot reach customers.

## Analytics

- [ ] Consent denied: site and booking remain fully functional; no disallowed analytics request.
- [ ] Each event fires once with only allowlisted enum parameters.
- [ ] `booking_submit_success` follows durable server acceptance; failure/refresh cannot emit success.
- [ ] Phone/email/directions/review links still work with JS blocked or tracking failure.
- [ ] GBP and approved directory UTMs resolve without redirect chains; internal links have no UTMs.
- [ ] Preview/internal traffic separated; production property and permissions approved.
- [ ] GA4 DebugView/network inspection confirms no PII/vehicle/claim/free text/reference.
- [ ] Search Console, Bing, IndexNow and reporting owners documented.

## Compatibility and final acceptance

- [ ] Current and previous major Safari (macOS/iOS), Chrome, Firefox and Edge tested; common Android Chrome tested.
- [ ] Tap-to-call, email, maps, file/photo picker, autofill and date controls tested on real iOS/Android devices.
- [ ] 404, error boundary, maintenance/downstream outage and offline/slow network have useful recovery.
- [ ] CI passes frozen install, lint, typecheck, tests, build, E2E, links, schema, redirect and size budgets.
- [ ] Production-like preview approved by owner on mobile and desktop.
- [ ] Rollback procedure, DNS/SSL, monitoring, contact routing and post-launch on-call confirmed.
