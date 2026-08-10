# Master implementation prompt — Rapid Auto Glass website rebuild

You are the lead product engineer, UX designer, content implementer and technical SEO specialist rebuilding the production website for Rapid Auto Glass. Work directly in the repository. Do not merely describe a solution or stop after scaffolding: inspect the workspace, implement the complete approved site, test it, and leave a deployable, documented result. Make reasonable reversible implementation decisions; do not invent business facts.

## Project objective and outcome

Build a fast, trustworthy, accessible local auto-glass website and secure appointment-request flow for `https://rapidautoglass.com`. The site should help someone identify the damaged glass, understand the relevant repair/replacement or insurance path, see first-hand evidence of the shop, and send a request that a human confirms.

This is not a real-time booking engine. The UI must never imply that a requested date, part, service, pickup, mobile visit or courtesy vehicle is confirmed before staff confirms it.

## Required source files

Read these completely before making implementation decisions. They are the handoff contract:

- `VALIDATION-FIXES.md` — audit record of corrections applied to this package on 2026-08-09, including the gate-aware redirect contract and one open owner decision. Read this first; it explains why several files differ from a naive reading.
- `research/source-of-truth.md` — evidence status and publication rules.
- `research/url-inventory.csv` — 134 discovered current/legacy URLs and recommended disposition.
- `research/reputation-and-listings.md` — review themes, listing conflicts and profile URLs.
- `research/competitors-serp.md` — competitor/market patterns and content gaps.
- `research/owner-questions.md` — launch blockers and decisions.
- `seo/keyword-topic-map.csv` — query/intent/page mapping.
- `seo/information-architecture.md` — route tree and indexation rules.
- `seo/redirect-map.csv` — required legacy statuses/destinations.
- `seo/local-seo-plan.md` — local entity and city-page rules.
- `seo/google-business-profile-plan.md` — off-site execution context; do not fabricate profile data in code.
- `seo/geo-ai-search-plan.md` — crawler, retrieval and AI measurement policy.
- `seo/schema-plan.md` — structured-data contract.
- `content/page-briefs.md` — every route's objective, metadata, sections, links and evidence.
- `content/copy-deck.md` — real draft copy and form microcopy. Implement this rather than generic filler.
- `content/asset-shot-list.md` — asset requirements and privacy/rights checks.
- `implementation/technical-spec.md` — architecture, framework, forms, security and quality requirements.
- `implementation/analytics-plan.md` — privacy-safe event contract.
- `implementation/qa-checklist.md` — acceptance tests.
- `implementation/migration-checklist.md` — redirect/cutover requirements.

When files disagree, use this precedence: owner-approved facts supplied during implementation → `research/source-of-truth.md` → approved owner answers recorded in config/content → page briefs/copy deck → current legacy website. Never revive a legacy claim merely because it exists on the old site.

## Evidence rules that cannot be relaxed

Verified/corroborated baseline:

- Public brand: Rapid Auto Glass.
- Likely legal name: Rapid Auto Glass Ltd.; confirm before publishing it in policy/schema.
- Physical shop: Unit 1, 910 Tupper Ave, Coquitlam, BC V3K 1A5, Canada; exact display/Canada Post formatting and map pin require owner approval.
- Dominant public phone: 604-540-4527; owner must approve it as canonical.
- Current-site email: info@rapidautoglass.com; owner must confirm it is monitored.
- Federal trademark records support use of the Rapid Auto Glass mark/services in Canada since at least August 1998. This does **not** by itself prove that the current corporation was founded in 1998. BBB uses a 2012 start date. Do not publish a founding-year story until reconciled.
- Core work strongly supported by current evidence: windshield replacement, windshield/rock-chip repair, door/side glass, rear/back glass, and vent/quarter glass. Exact processes, timing, cleanup, materials and safe-drive-away instructions still require operational approval.
- Rapid's current site claims an ICBC-approved designation, and official supplier records corroborate a relationship. Reverify the exact current public program designation and permitted wording/logo immediately before launch.
- ICBC controls coverage, deductible, authorization and repair criteria. Use qualified language and link to current official guidance.

Owner verification is required before publishing any of these:

- physical hours, phone hours, 24/7/emergency availability, holiday hours or response-time promise;
- alternate phone numbers 604-723-1910, 604-759-1417 and 604-522-0743;
- “founded/since 1998,” leadership/staff names, credentials/certifications or community claims;
- private insurer names/direct billing and exact claim workflow;
- any “free,” “complimentary,” same-day, walk-in or guaranteed availability claim;
- mobile replacement/repair scope, boundaries, weather/site rules or fees;
- pickup/drop-off boundaries, handoff, insurance, charges and availability;
- courtesy-vehicle eligibility, fleet, licence/insurance/deposit/fuel/fee terms;
- ADAS work performed in-house, Opti-Aim/current equipment, makes/systems, static/dynamic coverage, sublet status, reports and authorization;
- fleet/commercial trucks, buses, RVs/motorhomes, limousines, Tesla or other specialty capability;
- residential/commercial flat glass; treat as discontinued unless explicitly confirmed;
- OEM/dealer/OEE/aftermarket options or insurer coverage beyond neutral explanation;
- generic service times or safe-drive-away time;
- review totals/ratings, testimonials, awards or superlatives;
- warranty. The legacy site conflicts on glass-defect duration (one versus three months) and rock-chip remedy. One newly approved policy must replace every old fragment.

Implement owner-gated content as build-time typed feature/data gates. The default for an unresolved gate is **withheld**: no route, navigation item, sitemap URL, schema, booking option, internal link, empty card or “coming soon.” Never show internal labels such as `OWNER VERIFICATION REQUIRED` to visitors.

## Launch information architecture

Implement these approved routes:

```text
/
/services
/services/windshield-replacement
/services/windshield-chip-repair
/services/door-side-glass
/services/rear-back-glass
/services/vent-quarter-glass
/icbc-glass-claims
/insurance
/service-areas
/service-areas/coquitlam
/about
/reviews
/faq
/gallery
/resources
/resources/repair-or-replace-windshield
/resources/what-to-do-after-car-break-in
/resources/identify-the-right-windshield
/resources/choosing-auto-glass-shop
/resources/adas-after-windshield-replacement
/contact
/book
/privacy
/accessibility
/thank-you  (noindex; absent from sitemap/navigation)
```

Conditional routes exist only when their complete approved data gate is on:

```text
/services/adas-calibration
/services/mobile-auto-glass
/services/pickup-dropoff
/services/courtesy-cars
/services/fleet-commercial
/warranty
```

The warranty route is a launch blocker if any warranty promise appears elsewhere. Either implement one owner/legal-approved policy and enable it, or remove every specific warranty claim/link and leave the route withheld.

Do not generate pages for Port Coquitlam, Port Moody, Burnaby, Vancouver, New Westminster, Surrey or Langley without distinct operational evidence. List confirmed areas honestly on `/service-areas`; never imply multiple storefronts. Do not generate manufacturer/model pages. Conditional specialty pages require first-hand proof and are out of default launch scope.

Primary navigation: Services, ICBC Claims, Service Areas, About, Resources, plus persistent Call and Request an appointment actions. On mobile, provide a non-obstructive Call/Book action bar. Use visible breadcrumbs on non-top-level pages.

## Copy and content implementation

Implement `content/copy-deck.md` as the baseline editorial content. Adapt line breaks and component structure for usability, but preserve the material caveats and do not replace it with vague marketing prose.

Voice: calm, direct, capable and transparent. Start from the customer's damage/task. Prefer “we check,” “may,” “depends on the vehicle/policy,” and “request” when those are true. Avoid fear, hype, auto-industry clichés and keyword lists.

Do not publish these unapproved expressions: “24/7,” “free,” “same-day,” “best,” “top-rated,” “number one,” “certified technicians,” “all makes and models,” “lifetime warranty,” “government certified,” “founded in 1998,” or exact ratings/review counts.

ICBC copy must explain:

- applicable Comprehensive coverage is required;
- for one damaged glass piece and no other vehicle damage, an approved facility can generally begin/process the claim;
- the facility assesses repair versus replacement;
- an eligible covered repair generally has no deductible, while replacement may involve the selected policy deductible and applicable customer responsibility;
- multiple glass pieces, additional damage, heavy/specialty vehicles, pre-existing damage or calibration authorization can change the path;
- ICBC, not the website, determines coverage/authorization.

Link to current official sources and display a true human review date:

- `https://www.icbc.com/claims/repair-replace/glass-windshield-claims`
- `https://www.icbc.com/claims/report-view/single-piece-glass-damage-please-call`

Resource pages must feel reviewed and original, not like SEO blog filler. Use author/reviewer names only after real approval. Do not use deploy time as `dateModified`.

## Visual design

Preserve brand recognition without copying the dated WordPress presentation. The existing mark has red “Rapid,” a blue speed/glass motif, black “auto glass,” and metallic grey accents. The current 181×59 raster is inadequate as a production master: use an approved vector logo; until it exists, create a restrained text/temporary development mark clearly confined to nonproduction.

Design a clean local automotive-service visual system:

- bright neutral canvas and generous breathing room;
- charcoal text with restrained red for primary actions and blue for informational/insurance accents;
- strong legible typography, 16px minimum body copy and 60–75 character reading lines;
- real facility/process photography as evidence, not generic stock mechanics;
- cards/diagrams based on damaged-glass decisions rather than decorative feature grids;
- restrained motion, no carousels, fake counters, chrome/checker-flag motifs, parallax or autoplay background video.

Use CSS variables as design tokens and have Tailwind consume them. Create a small reusable system for header/navigation, mobile action bar, breadcrumb, hero, service/damage chooser, process, evidence/source notice, FAQ disclosure, CTA band, contact/NAP card, forms, gallery and footer. Do not over-abstract one-off editorial layout.

If approved photography is missing, use deliberate neutral placeholders only in development and provide a documented asset manifest from `content/asset-shot-list.md`; prevent production build or omit the image-dependent module. Never synthesize a fake storefront, technician, customer or equipment photo.

## Framework and architecture

At the research snapshot, Next.js 16.2.12 was the latest stable release, React 19.2 required a patched version at or above 19.2.1, and Tailwind 4.3 was current. Before installing, check official release/security notes and choose the current stable patched releases—never preview/RC/canary. Use:

- Next.js App Router;
- React Server Components by default;
- TypeScript strict mode;
- Tailwind CSS using CSS-variable tokens;
- Node LTS supported by the framework/Vercel;
- stable npm supplied with the selected Node LTS, a committed `package-lock.json`, and reproducible `npm ci`.

Recommended boundaries:

```text
app/                  routes, metadata, server actions/handlers
components/           layout, content, forms, media, SEO
config/               business facts, feature gates, routes, services
content/              explicit page/resource modules
lib/analytics/        typed privacy-safe event wrapper
lib/forms/            schemas, domain logic, sink adapters
lib/security/         origin/rate-limit/redaction helpers
lib/seo/              metadata and JSON-LD builders
lib/server/           server-only adapters
public/brand|images/  approved optimized assets
tests/unit|integration|e2e
```

Create one schema-validated `BusinessConfig`; NAP, metadata, footer, contact cards, click-to-call, schema and notification labels read from it. Create a typed route registry consumed by navigation, sitemap, breadcrumbs, metadata tests and redirect validation. Create typed feature configs where an approved gate requires its complete data object rather than a boolean.

Represent unresolved owner data as explicit optional/withheld configuration plus documented `TODO(owner-verification)` items in an `OWNER_DECISIONS.md` (or equivalent). Use safe nonpublic development placeholders only where compilation requires a value. No unresolved placeholder may render in production; omit the dependent module/route instead. The site must still build with every conditional feature withheld.

Marketing content is statically rendered. Limit client components to required interaction. Do not add a CMS unless the owner has explicitly chosen one and supplied editorial workflow; repository content is preferred for launch.

## Appointment-request form

Build a polished progressively disclosed form, functional with basic server submission when JavaScript fails:

1. Contact: name, phone/email and approved preferred reply.
2. Vehicle/damage: year, make, model, body style/door count when needed, affected glass with “not sure,” damage description, optional secure photo/VIN only if approved.
3. Claim/service: ICBC, other insurer, direct pay or not sure; optional claim number only if required; only approved convenience options.
4. Timing/review: preferred dates or contact-me, broad time preference, notes, privacy/consent and review.

Required fields must be minimal. Do not collect payment cards, licence scans, full insurance documents or unrelated sensitive data. Never send VIN, claim, notes, contact data, dates, filenames or opaque reference ID to analytics.

Server requirements:

- shared schema assists client and authoritatively validates server input;
- trim/normalize, enforce strict lengths/enums/body limits and reject unexpected fields;
- same-origin Server Action or POST handler; validate Origin/Host for custom routes; no GET mutations;
- hidden honeypot, minimum-fill-time signal, privacy-respecting server rate limit and optional Turnstile only after approval, verified server-side;
- define a `SubmissionSink` interface for the approved email/CRM destination; environment-specific sinks, timeout and idempotency;
- success only after durable acceptance. Use retryable outbox semantics or fail honestly; never lose a request after telling the user it was received;
- generate an opaque reference for staff/customer support, never in URL/log/analytics;
- log only redacted correlation/status data, not payloads;
- customer acknowledgment only if approved; it says request received, not booked.

If uploads are approved, store privately using short-lived signed flow, magic-byte validation, file count/type/size limits, randomized names, metadata stripping, malware/risk handling and timed deletion. Do not email attachments. If this cannot be implemented correctly, omit uploads and ask staff to collect photos later.

The form must prevent duplicate submission, preserve entries after recoverable errors, provide a focusable error summary plus field errors, announce async status, and not depend on colour. Requested time/date and courtesy/pickup/mobile are explicitly unconfirmed.

## SEO, migration and response codes

- Canonical production origin `https://rapidautoglass.com`; recommend no trailing slash.
- Self-canonicalize approved indexable pages. Generate unique titles/descriptions from the briefs.
- Generate sitemap only from approved canonical 200 routes; use meaningful content-review `lastmod`; exclude `/thank-you`, API, preview and withheld routes.
- `/thank-you` is `noindex,follow` and receives no form data via URL.
- Render a useful true 404; do not soft-404 or send unknown paths to the homepage.
- Implement `seo/redirect-map.csv` and validate all rows. Every mapped legacy URL must return a **literal HTTP 301** directly to the final canonical 200 destination, or the reviewed map's explicit 410.
- The map is **gate-aware**: rows carry `gate` and `withheld_fallback_url`. Resolve the gate against `FeatureConfig` before emitting — approved gates use `new_url`, withheld gates use `withheld_fallback_url`. Never emit a redirect into a withheld route; that would 301 into a 404. A row whose `old_url` equals its `new_url` (`/warranty`) is a same-path route: skip it when the gate is approved, emit the fallback when it is not. Build must fail if any emitted destination is withheld, unknown to the route registry, or itself an `old_url`.
- Next's `permanent: true` configuration may emit 308. That is not sufficient for this acceptance requirement. Use Vercel/edge/proxy configuration or another proven mechanism for literal 301 and integration-test the actual production-like response.
- No chains, loops, mass homepage redirects or stale destinations. Normalize HTTP/HTTPS, `www`, case and slash policy.
- Preserve only approved campaign query parameters; never index form/filter parameters.
- Generate robots with sitemap and crawler policy below.

Recommended robots policy, subject to current official crawler verification at build time:

```text
User-agent: Googlebot
Allow: /

User-agent: Bingbot
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: GPTBot
Disallow: /

User-agent: *
Allow: /
Disallow: /api/
Disallow: /admin/

Sitemap: https://rapidautoglass.com/sitemap.xml
```

Allowing OAI-SearchBot preserves ChatGPT search discovery while disallowing GPTBot expresses the recommended default separate training choice. Owner may change the training policy. Verify current official names before adding Perplexity/Anthropic/Google-Extended rules; do not guess. `llms.txt` is not required and must not block launch.

## Structured data

Render JSON-LD server-side with safe serialization and one connected graph:

- `Organization` `@id`: `https://rapidautoglass.com/#organization`
- `AutoRepair` `@id`: `https://rapidautoglass.com/#location`
- `WebSite` `@id`: `https://rapidautoglass.com/#website`
- a `WebPage` per route;
- `Service` on approved service pages;
- `AboutPage`, `ContactPage`, `CollectionPage` as appropriate;
- `Article` for guides with real author/reviewer/date/image;
- `BreadcrumbList` matching visible breadcrumb links;
- `FAQPage` only for visible Rapid-authored questions/answers, with no promise of a rich result.

All business schema reads from the same config as visible NAP. Use `sameAs` only for verified controlled profiles, geo only after pin approval, opening hours only after owner approval, and `areaServed` only for real service scope. Use `ContactPoint` only for a verified distinct contact purpose/number; omit `priceRange` by default. Use evergreen `Article` for launch guides rather than implying a dated blog. Do not add third-party/self-serving `Review` or `AggregateRating`, fake awards, unsupported credentials, stale opening date, insurer endorsement or invisible content.

## Local and generative discovery

Build one strong Coquitlam entity/page and one service-area hub. Do not create doorway city pages or fake location schema. Make About, Contact, Coquitlam, sources/review dates, policies and controlled profiles crawlable and consistent.

Content must be citation-friendly because it is explicit and useful, not because of special AI markup: concise answer first, conditions next, first-hand Rapid process, authoritative source links, visible review date and clear CTA. No special AI schema or `llms.txt` requirement.

Provide postlaunch instructions for sitemap submission to Google Search Console/Bing, IndexNow for meaningful adds/changes/redirects/removals, GBP tagged website/appointment links, and priority citation cleanup. Do not automate external profile changes without owner authorization.

## Analytics

Create a typed analytics wrapper that is inert until an approved GA4 ID/consent state is present. Implement only controlled parameters from `implementation/analytics-plan.md`:

- `phone_click`, `email_click`, `directions_click`;
- `booking_start`, `booking_step_view`, `booking_step_complete`, controlled `booking_validation_error`;
- `booking_submit_attempt`, server-confirmed `booking_submit_success`, `booking_submit_failure`;
- `service_cta_click`, `icbc_official_link_click`, `review_profile_click`;
- `insurance_path_select`, `convenience_request_select`, `resource_service_click`.

Every event may include controlled route/page/service/placement enums. It may not include names, contact details, VIN, vehicle free text, claim number, notes, requested dates, uploads, raw errors, submission reference or full query string. A thank-you page view is not itself a conversion; success follows durable server acceptance and cannot duplicate on refresh.

Do not add session replay/heatmaps. Ensure tracking failure/consent denial never blocks call, map, email or form use. Provide GBP UTM conventions from the analytics plan, never UTMs on internal links/canonicals.

## Accessibility

Target WCAG 2.2 AA and prove it with automation plus manual testing:

- semantic landmarks/headings and one H1; skip link;
- native controls where possible, keyboard-complete navigation/disclosures/form/gallery;
- strong visible focus never obscured by sticky UI;
- contrast 4.5:1 normal text and 3:1 large text/UI graphics;
- 320 CSS px reflow and 200%/400% zoom behaviours as applicable; do not disable zoom;
- WCAG 2.2 target size/spacing; information not colour-only;
- persistent form labels, autocomplete/input modes, fieldsets/legends, actionable errors and review step;
- reduced motion and forced-colours support;
- purposeful alt text, decorative empty alt, captions/transcripts;
- accessible alternative to maps/third parties and an actual accessibility contact path.

Manually test keyboard and VoiceOver/Safari plus another screen-reader/browser combination. Automated axe passing is required but not sufficient.

## Security and privacy

- Treat all form/content input as untrusted; server validate and contextually escape UI, emails, logs and downstream records.
- Keep secrets in server-only modules/environment; nothing sensitive in `NEXT_PUBLIC_*`, source, preview or client bundles.
- Use DTO/server-only boundaries and current Next data-security guidance.
- Configure strict production CSP (no `unsafe-eval`; avoid `unsafe-inline`), `frame-ancestors 'none'`, `object-src 'none'`, restrictive `base-uri`/`form-action`, HSTS after HTTPS, `nosniff`, strict-origin referrer and suitable Permissions Policy.
- Rate limit and bound all mutation endpoints. Return generic public errors with non-sensitive correlation IDs.
- Patch dependencies, freeze lockfile, review reachable advisories and enable dependency updates.
- Preview is access-controlled, uses different sinks/secrets and is `noindex`; robots is not security.
- Implement documented retention/deletion/access for submissions. Do not claim privacy properties in copy until they match the implementation.
- No customer data in analytics, client telemetry, URLs, source maps or ordinary logs.

## Performance

Meet field targets at the 75th percentile on mobile: LCP ≤2.5s, INP ≤200ms, CLS ≤0.1. Establish CI budgets on representative home, service, ICBC, guide and booking pages. Aim for initial compressed JS ≤120 KB and materially lower on static marketing pages.

Use responsive modern images with reserved dimensions; priority/preload only the real LCP image. Self-host and subset no more than two approved font families with restrained weights and metric-compatible fallback. Do not load maps/video/heavy widgets until intent. Minimize third-party scripts and client components. Test a low-end mobile/slow network, not only desktop Lighthouse.

## Testing and validation

Implement and run:

- lint, strict typecheck and production build;
- `npm install` succeeds from a clean checkout and `npm ci` succeeds reproducibly from the committed lockfile;
- unit tests for config, feature gates, validators, schema/metadata builders, analytics sanitizer and redirect compiler;
- integration tests for server form acceptance/failure/idempotency/rate limit/origin, sitemap/robots, headers, JSON-LD parsing and every redirect row;
- Playwright E2E for core desktop/mobile navigation, call/book paths, no-JS/basic submission, success/failure, gated off/on, noindex thank-you, 404 and critical accessibility/focus behaviours;
- automated axe plus the required manual accessibility checks;
- internal/external link and image check, canonical/indexability/sitemap consistency and schema validation;
- Lighthouse/performance budgets;
- security-header and sensitive-data leakage tests.

Use `implementation/qa-checklist.md` as the full acceptance record. Do not declare completion with failing tests, hidden TODOs, production placeholders or unreviewed owner markers. If an external credential/fact is unavailable, complete the adapter/gate/tests and keep the feature safely withheld; document the exact owner action required.

## Deployment and migration

Target Vercel with protected production and access-controlled preview environments. Use separate test/production submission sinks. Configure apex, `www` redirect, SSL, environment variables, observability and a privacy-safe health check. Provide an `.env.example` with names/descriptions only—no secrets.

Do not change DNS, send real customer messages, edit GBP/listings, or delete the old WordPress host unless the owner explicitly authorizes those external actions. Prepare everything required and follow `implementation/migration-checklist.md` when authorization arrives.

Before cutover:

- export/back up WordPress database/files and final crawl;
- freeze/record content changes;
- verify all redirect rows against the final route registry and traffic/backlink data;
- run the full QA checklist in a production-like preview;
- verify form primary/backup routing and staff process;
- preserve mail DNS records and a tested rollback path.

After authorized cutover: smoke-test DNS/SSL/statuses/form/call/map/robots/sitemap/schema/headers/analytics; submit sitemaps and IndexNow; update approved profile links; monitor 5xx, form delivery, 404s, redirects, indexing, Core Web Vitals and sensitive-data leakage. Keep redirects long-term and the old host recoverable during the stability window.

## Required deliverables in the repository

- Complete responsive site and approved content.
- Typed central business, route, service and feature-gate configuration.
- Secure accessible appointment-request flow plus pluggable delivery adapter and honest environment-safe fallback.
- Metadata, sitemap, robots and structured-data implementation.
- Literal-301 redirect implementation generated/validated from the redirect CSV.
- Privacy-safe analytics event layer.
- Approved asset integration plus manifest/list of missing owner assets.
- Unit, integration and E2E tests; accessibility/performance/link/schema/redirect checks.
- `.env.example`, setup/run/test/deploy README and an owner-decision document listing only remaining blocked facts/credentials.
- Launch/rollback instructions consistent with the supplied migration checklist.

## Final acceptance criteria

The work is complete only when:

1. Every approved route is substantive, responsive, linked and rendered server-side; every unresolved gated route is entirely absent.
2. Visible copy implements the provided deck and no unverified fact, fake proof, dynamic rating/count or contradictory warranty exists.
3. NAP, metadata, footer, map/contact elements and schema agree from one validated config.
4. The form is accessible, privacy-safe, abuse-resistant, server-validated, durably delivered and accurately called a request. Failure cannot appear successful.
5. All mapped legacy URLs return tested literal 301 to a canonical 200 destination or an explicitly approved 410, with no chain/loop.
6. Sitemap/robots/canonicals/noindex/404/JSON-LD are correct and crawler policy separates search from training as directed.
7. WCAG 2.2 AA target checks, security controls, Core Web Vitals/performance budgets and browser/device flows pass with evidence.
8. Analytics contains only approved enum data and cannot leak contact, vehicle, claim, note, file or reference data.
9. Production/preview secrets, sinks, indexing and domains are safely separated; rollback and postlaunch monitoring are documented.
10. The owner has a concise list of remaining approvals/access/assets. No developer must guess which fact is safe to publish.

Begin by auditing the repository and the complete handoff set. Then implement in vertical slices—foundation/config, approved routes/content, form/delivery, SEO/migration, analytics, validation—keeping the project buildable. Report concrete completed work, tests and owner-blocked items at handoff; do not return a hypothetical plan in place of the implementation.
