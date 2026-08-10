# Owner decisions required before launch

These are launch inputs that cannot be established from the supplied evidence. The application is intentionally safe with each unresolved item withheld or production-blocked.

## Publication blockers

- Approve or correct the legal/public business name, `Unit 1, 910 Tupper Ave, Coquitlam, BC V3K 1A5`, `604-540-4527` and `info@rapidautoglass.com`. After reviewing every use in page content, metadata, footer and schema, set `BUSINESS_CONFIG_APPROVAL_VERSION=owner-approved-v1`.
- Supply the rights-cleared production SVG logo, approve its colours/clear space, place it at `public/brand/rapid-auto-glass.svg`, and set `BRAND_LOGO_APPROVAL_VERSION=owner-approved-v1`. The rendered text mark is development-only.
- Approve a production appointment destination, responsible staff owner, retention/deletion period, access list, backup/recovery process, incident contact and response procedure. Configure the webhook variables only after a production-format acceptance/failure/idempotency test.
- Approve the privacy contact, plain-language retention summary and hosting/delivery provider summary. Configure all `PRIVACY_*` variables together; production rejects an incomplete approved state.
- Approve protected-preview access, production promotion authority, DNS/SSL cutover window and rollback owner. Do not change DNS as part of ordinary application deployment.

## Facts intentionally not published

- Physical and telephone hours, holiday exceptions and response-time expectation.
- Founding year, company history, staff biographies, technician certifications, association memberships, awards or superlatives.
- Review profile URLs, current ratings/counts and permission for any customer quote.
- Exact ICBC facility designation wording and any relationship with private insurers.
- Warranty duration, scope, exclusions, remedy and whether a failed chip repair receives credit. Legacy pages conflict, so no specific warranty promise is published.
- ADAS calibration capability/provider/workflow; mobile-service boundary and exclusions; pickup/drop-off boundary, custody and insurance terms; courtesy-vehicle inventory, eligibility and insurance terms; fleet/commercial vehicle classes, geography and account process.

## Assets

Approve usage rights, subjects and context for every production image. The launch build omits image-dependent proof modules rather than fabricating a storefront, technician, customer, vehicle or equipment image. Use `ASSET_MANIFEST.md` and `content/asset-shot-list.md` for the required shot plan.

## Optional analytics

Analytics remains disabled. Before supplying `NEXT_PUBLIC_GA4_MEASUREMENT_ID`, approve the consent model, property ownership/access, retention, internal/preview filtering, cross-domain settings and privacy notice language. The application event wrapper may still receive only allowlisted non-PII dimensions.

## Approval procedure

Record the approver, evidence link/version and date beside each resolved item. Update the typed configuration and automated tests in the same change. Never expose this file's internal decision language in visitor-facing output.
