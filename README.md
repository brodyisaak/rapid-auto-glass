# Rapid Auto Glass website

Production-oriented Next.js rebuild of `rapidautoglass.com`, implemented from the evidence, content, SEO and validation package in this workspace. The default build publishes 26 approved routes and withholds six unresolved service/policy routes.

## Local setup

Requirements: a supported Node.js LTS release and npm.

```bash
npm ci
npm run dev
```

Open `http://localhost:3000`. Local appointment requests are durably appended to `.data/submissions.ndjson` with restrictive file permissions. This file is ignored by Git; treat it as private customer data and delete it according to an approved retention process.

## Validation

```bash
npm run lint
npm run typecheck
npm test
npm run build
npm run test:e2e
```

The browser suite starts the app on port 3100, exercises desktop and mobile projects, submits only clearly labelled test requests to the local sink, checks redirect status codes and runs axe on representative pages. Manual keyboard, VoiceOver, device, zoom, cross-browser and production-like checks remain required by `implementation/qa-checklist.md`.

## Architecture and safety boundaries

- `config/business.ts` is the only NAP source. Its current values are high-confidence development values awaiting owner sign-off.
- `config/routes.ts` drives public routing, metadata, navigation and sitemap inclusion.
- `config/features.ts` withholds ADAS service, mobile service, pickup/drop-off, courtesy vehicles, fleet/commercial and warranty by default.
- `seo/redirect-map.csv` is parsed and validated at build time. Next emits explicit `statusCode: 301`; the three reviewed removals return 410 from `proxy.ts`.
- The booking flow is a request, never an instant reservation. Server validation, honeypot, minimum-fill timing, privacy-safe rate limiting and durable sink acceptance run before the receipt page is reachable with a valid receipt.
- Analytics has a typed, PII-rejecting allowlist and does not emit without explicit consent and an approved measurement ID.
- Preview deployments are `noindex`; production is blocked until owner-approved NAP and logo gates are present.

## Production environment

Set the variables documented in `.env.example`. On Vercel, the booking form requires `SUBMISSION_WEBHOOK_URL` and `SUBMISSION_WEBHOOK_TOKEN`. The receiver must implement idempotency using the `Idempotency-Key` header and return `{"accepted":true}` only after durable storage. Any timeout, non-2xx response or unconfirmed body is shown honestly as a delivery failure.

Production also requires:

1. owner approval of all values in `config/business.ts`, followed by `BUSINESS_CONFIG_APPROVAL_VERSION=owner-approved-v1`;
2. the approved vector logo at `public/brand/rapid-auto-glass.svg`, followed by `BRAND_LOGO_APPROVAL_VERSION=owner-approved-v1`;
3. approved privacy contact, retention and provider summaries in the `PRIVACY_*` variables;
4. a protected preview environment, distinct test/production sinks, a server-side rate-limit secret, monitoring and rollback rehearsal;
5. final DNS/SSL/domain work only during an authorized cutover.

Do not enable a feature route by changing a boolean. Follow `OWNER_DECISIONS.md`, add a complete evidence-backed feature configuration and page content, then update the associated gate and tests.

## Security notes

Production builds use Webpack because Next's experimental SRI support is enabled for a strict static-site CSP. Development alone permits inline/eval script behavior required by the framework debugger. Production adds HSTS on Vercel. Re-run `npm audit --omit=dev` and the full suite before every release.

No credentials belong in `NEXT_PUBLIC_*` except the intentionally public GA4 measurement ID. Customer submissions, logs and test artifacts must not be committed.
