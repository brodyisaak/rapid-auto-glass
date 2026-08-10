# Technical specification

## Product boundary

Rebuild Rapid Auto Glass as a fast, accessible, evidence-led local service site and appointment-request application. It must not invent business facts, locations, credentials, availability, prices, insurer relationships, reviews or policy terms. It is not a real-time booking engine unless a future scheduling system provides authoritative inventory and slots.

## Framework baseline

Research snapshot (2026-08-09):

- Next.js 16.2.12 is the latest stable release observed; 16.3 is preview/canary, not a stable launch target.
- React 19.2 is current; use a patched release at or above 19.2.1 and review current React Server Components advisories.
- Tailwind CSS 4.3 is current.
- TypeScript strict mode, Node LTS supported by the selected Next/Vercel runtime, and the bundled stable npm with a committed `package-lock.json` are recommended.

At implementation kickoff, verify current stable/security releases in official release notes and lock exact versions. Do not silently move to a preview, RC or canary. Primary references:

- https://nextjs.org/blog
- https://www.npmjs.com/package/next?activeTab=versions
- https://react.dev/blog
- https://tailwindcss.com/blog/tailwindcss-v4-3

## Rendering and routing

- Next.js App Router with React Server Components by default.
- Statically render marketing/service/resource routes. Use server-only code for forms, secrets and adapters.
- Client components are limited to interactions that require browser state: navigation disclosure, progressive form steps, upload preview, consent controls and analytics dispatch.
- Central typed route registry drives header/footer navigation, breadcrumbs, sitemap, metadata URL tests and redirect-destination validation.
- Prefer explicit route files and content modules for each page. Do not create generic city/service keyword generators.
- Canonical origin is `https://rapidautoglass.com`; recommend no trailing slash. Redirect `http`, `www` and trailing-slash variants at the edge.

## Proposed repository tree

```text
app/
  (marketing)/
    page.tsx
    services/
    icbc-glass-claims/
    insurance/
    service-areas/
    about/
    reviews/
    warranty/
    faq/
    gallery/
    resources/
    contact/
    privacy/
    accessibility/
  book/
    page.tsx
    actions.ts
  thank-you/
    page.tsx
  api/
    health/route.ts
  layout.tsx
  robots.ts
  sitemap.ts
  manifest.ts
  not-found.tsx
  error.tsx
components/
  layout/
  content/
  forms/
  media/
  seo/
config/
  business.ts
  features.ts
  routes.ts
  services.ts
content/
  pages/
  resources/
lib/
  analytics/
  forms/
  security/
  seo/
  server/
public/
  brand/
  images/
  icons/
tests/
  unit/
  integration/
  e2e/
middleware/proxy as required by selected Next version
next.config.ts
tailwind.css
```

Names may adapt to framework conventions, but boundaries must remain: approved facts/config, editorial content, route metadata, form domain, external adapters and UI are separate.

## Business configuration and claim gates

Create a schema-validated, readonly server-shared configuration:

```ts
type ApprovalState = "approved" | "withheld";

interface BusinessConfig {
  displayName: string;
  legalName?: string;
  canonicalOrigin: `https://${string}`;
  phone: { display: string; href: `tel:${string}` };
  email: string;
  address: PostalAddress;
  geo?: { latitude: number; longitude: number };
  physicalHours?: OpeningHours[];
  phoneHours?: OpeningHours[];
  sameAs: string[];
}

interface FeatureConfig {
  adas: ApprovalState;
  mobile: ApprovalState;
  pickupDropoff: ApprovalState;
  courtesyVehicles: ApprovalState;
  fleetCommercial: ApprovalState;
  warranty: ApprovalState;
}
```

Validate with Zod or equivalent at build/start. Approved features require their complete data object, not a boolean alone. A withheld feature is absent from routes, navigation, sitemap, schema, internal recommendations and booking options. Add unit tests that fail if forbidden owner-verification text enters the render bundle.

## Design system and visual direction

- Preserve the recognizable red “Rapid,” blue speed/glass motif, black wordmark and metallic grey only after receiving production brand files and exact tokens.
- Use the current raster solely as reference. Build with a vector logo and accessible single-colour fallback.
- Visual tone: capable local automotive service—clean white/neutral surfaces, restrained red action colour, blue informational accents, strong charcoal text, real shop photography. Avoid checker flags, chrome gradients, generic stock mechanics and excessive motion.
- CSS custom properties are the source of truth for colour, typography, space, radius, shadow, layout and motion. Tailwind consumes the same variables.
- Minimum body size 16px; comfortable line length 60–75 characters; content hierarchy remains clear at 200% zoom and 320 CSS px.
- Components: header/navigation, mobile action bar, breadcrumb, hero, damage/service cards, process steps, evidence strip, fact/callout, source/review stamp, FAQ disclosure, CTA band, NAP/contact card, form controls, error/success notice, gallery, footer.

## Content model

- Keep business facts in config; keep route-specific editorial copy in typed modules or local MDX that accepts only allowlisted components.
- Each resource has title, description, published/reviewed dates, author/reviewer IDs if approved, source links and related-service route IDs.
- `dateModified` changes only after meaningful editorial review, not every deployment.
- Avoid a CMS for launch unless the owner names an editor, workflow and operational need. Repository content gives the build stronger validation and review. A later CMS must preserve typed claim gates and preview security.

## Metadata and SEO implementation

- Use the App Router Metadata API for title, description, canonical, Open Graph, Twitter, robots and alternates where actually applicable.
- Default title template: `%s | Rapid Auto Glass`; pages with a complete branded title opt out to avoid duplication.
- Generate one production sitemap from approved, indexable route records; no thank-you, API, preview or withheld routes.
- Generate `robots.txt` from the policy in `seo/geo-ai-search-plan.md`; include sitemap. Keep OAI-SearchBot allowed and use the owner's separate training policy for GPTBot.
- Render JSON-LD server-side from typed builders and safe serialization. Follow `seo/schema-plan.md`.
- Prebuild an intentional `not-found` page with search-free service choices, call/book links and no automatic homepage redirect.
- Configure permanent legacy redirects from `seo/redirect-map.csv`. Because Next configuration redirects normally use HTTP 308 for `permanent: true`, implement the user's required literal 301 at Vercel/edge/proxy routing or another mechanism proven by integration tests. Do not assume a 308 satisfies the acceptance test.
- The redirect compiler is **gate-aware**. `redirect-map.csv` carries `gate` and `withheld_fallback_url` columns: when a row names a gate, the compiler reads `FeatureConfig`, emits `new_url` only if that gate is `approved`, and otherwise emits `withheld_fallback_url` (always an ungated route). A row whose `old_url` equals its `new_url` is a same-path route and is skipped entirely when its gate is approved. The compiler must fail the build if any emitted destination is a withheld route, is absent from the route registry, or is itself an `old_url` (chain).
- Redirect matching preserves no obsolete path at 200, avoids chains/loops, and drops irrelevant legacy query parameters while preserving approved campaign parameters on canonical landing pages only.
- Sitemap and redirects are build artifacts validated against the route registry.

## Appointment-request architecture

### User flow

Use progressive disclosure without turning the form into inaccessible client-only steps:

1. Contact and preferred reply.
2. Vehicle and damaged glass, with “not sure.”
3. Claim/payment path and conditionally approved service options.
4. Preferred dates/window, notes, privacy/consent and review.

All fields remain in one semantic form or preserve state safely between steps. Back retains entries. JavaScript failure still allows a basic server submission. A visible step label is paired with an ordered list/progress indicator, not colour alone.

### Minimum data

Required by default: name, one validated reply channel, year/make/model or explicit unknown, damaged glass/damage description, preferred timing or “contact me,” privacy acknowledgment. Collect VIN, photos, claim number, door count and convenience data only when the owner confirms need and handling. Never collect payment cards, driver's licence scans or full policy documents in the launch form.

### Server handling

- HTML form posts to a Server Action or Route Handler on the same origin.
- Validate with a shared schema on client for assistance and server for authority; trim/normalize, enforce lengths/enums, and reject unexpected fields.
- CSRF: rely on same-origin Server Action protections plus explicit `Origin`/`Host` validation for any custom route; use SameSite cookies. Do not expose a GET mutation.
- Spam: hidden honeypot, minimum-fill-time signal, server rate limits by privacy-respecting key, payload limits, and optional Cloudflare Turnstile only after privacy approval. Verify tokens server-side.
- Uploads, if approved: direct-to-private object storage with short-lived signed tokens, magic-byte/type validation, strict size/count limits, malware workflow as appropriate, randomized names, private access, metadata stripping and timed deletion. Email links, not file attachments. Otherwise omit upload.
- Persist only the minimum durable submission record. Generate an opaque reference ID; never put form data in the thank-you URL, logs or analytics.
- External delivery uses an interface such as `SubmissionSink` with approved email/CRM adapters, timeouts and idempotency. Store a retryable outbox or fail explicitly; never show success if the delivery was not durably accepted.
- Send staff notification and optional customer acknowledgment only after approval. Email content escapes input and contains no unsafe attachments.
- Use a health check that confirms app availability, not sensitive downstream credentials.

### Form states

Prevent duplicate submission, display field errors adjacent to controls plus a focusable summary, use `aria-live` for asynchronous status, restore focus on step/error change, and never clear data after a recoverable failure. The success page says request received, not appointment booked.

## Security and privacy

- Follow current Next.js data-security guidance: `server-only` boundaries, taint APIs where suitable, DTOs, least-privilege environment variables and no secret imports into client modules.
- Security headers: strict `Content-Security-Policy` with nonces/hashes as needed; `frame-ancestors 'none'`; `object-src 'none'`; restrictive `base-uri` and `form-action`; HSTS after HTTPS verification; `X-Content-Type-Options: nosniff`; `Referrer-Policy: strict-origin-when-cross-origin`; appropriate Permissions Policy.
- Avoid `unsafe-inline`/`unsafe-eval` in production CSP. Inventory every third-party origin.
- No secrets in `NEXT_PUBLIC_*`. Use Vercel environments, separate preview/production keys, and rotate credentials before launch.
- Sanitize/escape content; local MDX cannot include arbitrary executable imports from untrusted authors.
- Rate-limit form/API endpoints and bound request body, strings, arrays and file sizes. Return generic public errors; log a correlation ID, not form payload.
- Commit `package-lock.json`; `npm install` and reproducible `npm ci` must succeed. Run audit/advisory review with focus on reachable production dependencies. Enable Dependabot/Renovate and security updates.
- Privacy inventory documents each field, purpose, sink, provider, region, retention, deletion owner and access list. Analytics receives no VIN, claim, damage notes, email, phone, name or free text.
- Preview deployments are access-controlled and emit `noindex`; robots is not access control.

## Accessibility (WCAG 2.2 AA target)

- Semantic landmarks and headings; one H1; skip link; visible keyboard focus; logical tab/order.
- Header menu, FAQ disclosure, form steps, gallery and dialogs use native elements where possible and full keyboard/screen-reader behaviour.
- Colour contrast: 4.5:1 normal text, 3:1 large text/UI graphics; information never colour-only.
- Touch targets meet WCAG 2.2 target-size requirements or spacing exception; sticky mobile bar never obscures focused content.
- Labels remain visible; autocomplete tokens; input modes; error identification and suggestions; review/confirm important data before send.
- Do not disable zoom. Verify reflow at 320 CSS px and 200%/400% text zoom as applicable.
- Respect reduced motion and forced colours; no autoplay audio, flashing, or motion needed to understand content.
- Images: purposeful alt, decorative empty alt, captions/transcripts where information is visual/audio.
- Provide an accessibility page and tested contact alternative. Third-party map/Turnstile does not block phone/address or form completion.

## Performance targets

Field targets at the 75th percentile on mobile: LCP ≤2.5s, INP ≤200ms, CLS ≤0.1. Lab budget on representative mobile throttling:

- initial route JS ≤120 KB compressed where feasible; marketing pages should be materially lower;
- no client framework work for static content beyond Next hydration boundaries actually needed;
- homepage critical image ≤180 KB in modern format at common mobile width; responsive images and reserved dimensions everywhere;
- self-host/subset approved fonts, maximum two families and restrained weights; `font-display: swap` with metric-compatible fallback;
- no autoplay background video or heavy map iframe before interaction;
- third-party scripts default denied; analytics loads with the documented consent strategy and after essential content.

Use `next/image` with correct `sizes`, priority/preload only for the true LCP image, and CDN caching for immutable assets. Test low-end mobile, slow network and cache-cold navigation.

## Analytics integration

Implement the data layer and events in `implementation/analytics-plan.md`. GA4 is optional until the owner supplies an ID and consent decision. Events use controlled enums/route IDs; no form values or user identifiers. Outbound phone/email/directions are measurable without intercepting navigation or delaying action.

## Testing

- Unit: configs/schema builders, metadata, feature gates, validators, analytics payload sanitizer, redirect compiler. The redirect-compiler suite must assert the gate-aware behaviour in both directions: with every conditional gate withheld, and with each gate approved in turn.
- Integration: form success/failure/idempotency/rate limits/origin checks; sitemap/robots; every redirect status/destination; security headers.
- Component/accessibility: keyboard, focus, error summary, navigation, disclosure, reduced motion.
- E2E (Playwright): call/book paths, basic no-JS submission, booking states, gated features off/on, thank-you noindex, 404, critical mobile flows.
- Automated axe on representative pages plus manual VoiceOver/Safari and keyboard testing; automation does not replace manual accessibility review.
- Lighthouse or equivalent budgets in CI for representative home, service, ICBC, resource and booking pages.
- Link crawler tests internal URLs, canonicals, structured-data JSON parsing, asset 404s, mixed content and sitemap 200 status.

## Environments and deployment

- Git repository with protected main, preview deployments per PR and production promotion after checks.
- Vercel project: production domain plus redirected `www`; Node/Edge runtime chosen per dependency needs, no incidental region selection for private data.
- Preview access control and noindex. Separate environment variables/sinks so tests cannot notify production staff/customers.
- CI: frozen install, lint, typecheck, unit/integration, build, E2E smoke, link/schema/redirect checks and artifact-size budgets.
- Observability: privacy-safe structured application errors, form delivery metrics, uptime, 5xx, 404/redirect monitoring and alert owner. Redact request bodies and query values.
- Backups/export: content lives in Git; document submission retention/recovery in the chosen system. Test rollback to the prior deployment.

## Definition of done

- All approved routes and copy are implemented; no owner marker or placeholder is public.
- Every configured legacy URL returns tested literal 301 to a canonical 200 destination, or a reviewed intentional 410.
- NAP/schema/metadata/footer agree from one config.
- Booking request is secure, accessible, delivered durably and accurately labelled; failure never appears successful.
- WCAG manual and automated checks, performance budgets, schema/metadata, security headers, crawler access, analytics privacy and cross-browser/device QA pass.
- Owner signs off NAP/hours, ICBC wording, services, convenience terms, warranty, privacy, profiles/assets and form routing.
- Search Console/Bing, sitemap, IndexNow, analytics and post-launch monitoring are assigned.
