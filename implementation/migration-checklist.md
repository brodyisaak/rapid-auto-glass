# Migration and launch checklist

## 1. Ownership and decision freeze

- [ ] Name one launch owner, technical owner, content/legal reviewer, form-delivery owner and rollback decision-maker.
- [ ] Resolve all launch blockers in `research/owner-questions.md` or document each withheld page/claim.
- [ ] Approve launch sitemap and conditional feature flags.
- [ ] Approve canonical origin `https://rapidautoglass.com`, `www` redirect and no-trailing-slash policy.
- [ ] Freeze current-site editorial changes or log every change after the research snapshot for re-crawl.
- [ ] Inventory access: domain registrar, DNS, current host/WordPress, Vercel, email/CRM, GBP, GA4, Search Console, Bing, social/review profiles.

## 2. Preserve the current state

- [ ] Export a full WordPress database and `wp-content` files; record restoration procedure and checksum/location.
- [ ] Export current pages/posts, media metadata, titles/descriptions, redirects, robots, sitemap and forms/settings.
- [ ] Capture the final prelaunch crawl including URL, status, canonical, title, H1, index directive, links, images and traffic/backlink data.
- [ ] Preserve screenshots/PDFs of materially conflicting warranty, ICBC, service and booking pages for decision history.
- [ ] Retain analytics/Search Console landing-page history and top external links to guide redirect priority.
- [ ] Do not copy customer submissions, users or secrets into the public repository or ordinary developer machines.

## 3. Content and asset migration

- [ ] Implement only approved copy from `content/copy-deck.md`; resolve source-of-truth status before adding current operational detail.
- [ ] Replace the old raster with approved vector/brand assets; rights/privacy-review every migrated photograph.
- [ ] Remove duplicate manufacturer/model/logo grids and unsupported service/location copy.
- [ ] Replace both legacy warranty sources with one approved policy; no old warranty fragment survives in FAQ/schema/metadata.
- [ ] Link ICBC to current official guidance and date the last human review.
- [ ] Migrate useful unique article concepts into the five planned guides; do not preserve publish dates as current review dates.
- [ ] Keep owner-gated routes absent until required fields and evidence are complete.

## 4. Redirect implementation

- [ ] Review every row in `seo/redirect-map.csv` against final crawl, Search Console, backlinks and approved route registry.
- [ ] Add any URL found after research; normalize encoded, uppercase, slash and historic permalink variants.
- [ ] Ensure every `new_url` is an approved canonical 200 page at launch.
- [ ] For every row carrying a `gate`, confirm the destination actually resolves for the launch gate state: an approved gate uses `new_url`, a withheld gate uses `withheld_fallback_url`. Test the redirect file under the real launch configuration, not the optimistic all-gates-approved case. 48 of 130 rows are gated — chiefly the fleet/specialty consolidation.
- [ ] Confirm the `/warranty` same-path row is handled correctly: no redirect when the warranty policy is approved and the page serves 200; 301 to `/faq` while the policy is withheld.
- [ ] Implement literal HTTP 301 responses at the hosting/edge layer; do not rely on Next's default permanent 308 when acceptance requires 301.
- [ ] Intent-match each legacy URL; never blanket redirect unknown URLs to `/`.
- [ ] Conditional 410 rows receive traffic/backlink/manual review and explicit approval.
- [ ] Avoid chains: old URL → final canonical in one response. Test query-string handling and loops.
- [ ] Keep redirect configuration version-controlled and monitor it after launch; do not remove after a short period.

## 5. Prelaunch technical setup

- [ ] Production Vercel project, environment variables, region/runtime, build command and domain configured.
- [ ] Preview deployments access-controlled and `noindex`; test notifications use a separate sink.
- [ ] Exact stable patched dependencies locked; full CI green.
- [ ] Appointment server validation, spam/rate limit, durable delivery, retries, privacy, retention and deletion tested.
- [ ] Staff inbox/CRM receives production-format test; owner confirms ownership, backup and response process.
- [ ] Canonical metadata, sitemap, robots, JSON-LD, security headers, 404/error and health endpoint pass QA.
- [ ] GA4/consent, Search Console and Bing verification configured after privacy approval; no stale WordPress analytics duplicated.
- [ ] IndexNow key/endpoint set if used; submission triggers only for canonical meaningful changes.
- [ ] SPF/DKIM/DMARC and sender/reply behaviour verified for acknowledgment mail without weakening the business domain.

## 6. Staging acceptance

- [ ] Run `implementation/qa-checklist.md` against a production-like build and retain evidence.
- [ ] Crawl staging using production route/redirect fixtures; confirm no orphan/duplicate/placeholder/owner marker.
- [ ] Test all 134 discovered URLs and late-discovered URLs against expected 301/410 behaviour.
- [ ] Validate desktop/mobile with owner; owner explicitly approves visible NAP, calls to action, ICBC, service list and gated omissions.
- [ ] Confirm performance under cold mobile conditions and form under downstream failure.
- [ ] Prepare a short change freeze and launch communication to staff: what customers will see, what email/reference looks like, and how to escalate.

## 7. DNS and cutover plan

- [ ] Record current DNS zone, nameservers, TTLs, mail records, verification records and origin IP before changes.
- [ ] Reduce only relevant web-record TTL with enough lead time; do not disturb MX/SPF/DKIM/DMARC.
- [ ] Add/verify Vercel domain and SSL before routing production traffic where platform permits.
- [ ] Schedule a low-risk launch window with business/form owners available.
- [ ] Take final WordPress/content backup and final crawl immediately before cutover.
- [ ] Deploy production, then update the minimum web DNS records using explicit targets.
- [ ] Keep the old host recoverable and nonpublicly mutable during rollback window; do not delete it at launch.

## 8. Immediate production verification (first 30 minutes)

- [ ] DNS resolves correctly from multiple networks; `http`, `https`, `www` and apex converge as designed with valid SSL.
- [ ] Homepage, core service, ICBC, Coquitlam, booking, privacy, accessibility, thank-you/404 and assets return correct statuses/headers.
- [ ] Submit a production smoke request marked as test; verify durable delivery, customer acknowledgment policy, success message and analytics privacy.
- [ ] Test real mobile call, directions and email links.
- [ ] Sample high-value and long-tail redirects, then execute automated full redirect file test.
- [ ] Confirm robots/sitemap production origin, index directives and OAI-SearchBot/Googlebot/Bingbot access.
- [ ] Confirm CSP/security headers and no console/network errors or mixed content.
- [ ] Confirm analytics production events and that form values are absent.

## 9. Search platform actions (launch day)

- [ ] Submit/refresh canonical XML sitemap in Google Search Console and Bing Webmaster Tools.
- [ ] Inspect homepage, booking, ICBC and top service pages in Search Console; request indexing sparingly for core pages.
- [ ] Send IndexNow changes for canonical additions, redirects and removals if configured.
- [ ] Update GBP website/appointment links with tested UTMs; verify NAP/hours remain unchanged unless approved.
- [ ] Update Bing, Apple, Yelp and priority listings to the canonical HTTPS URLs; begin duplicate/phone cleanup log.
- [ ] Do not disavow links, mass-submit directories or remove the old property verification without evidence.

## 10. Monitoring and stabilization

### First 24 hours

- [ ] Monitor 5xx, latency, form acceptance/delivery, SSL/DNS, CSP, JS errors and top 404s.
- [ ] Review real submissions with staff for field usefulness and expectation clarity; adjust only through approved review.
- [ ] Check Search Console live tests, sitemap fetch and Bing crawl; verify no staging URL indexed.

### Days 2–7

- [ ] Export top 404/referrer pairs; add intent-matched redirects for genuine missed legacy URLs.
- [ ] Verify indexed/canonical selection, redirect responses and legacy URL deindex progression.
- [ ] Review mobile field Core Web Vitals when data appears and lab regressions daily.
- [ ] Check events/conversions for duplication, loss or PII; review booking delivery SLA.
- [ ] Confirm listings and GBP edits were accepted; monitor suggested edits and duplicates.

### Days 8–30

- [ ] Compare landing pages, brand/nonbrand queries and conversions to prelaunch baseline without overreacting to normal migration volatility.
- [ ] Keep old redirects/host backup available; patch missed assets/content only with source-of-truth review.
- [ ] Review review/complaint handling, ICBC accuracy, form outcomes and service requests the site cannot fulfil.
- [ ] Decide whether any conditional page has enough evidence and demand; do not launch thin pages to chase early queries.

### Ongoing

- [ ] Monthly listing/review/link/404/form/performance/analytics health.
- [ ] Quarterly ICBC, service area, hours, convenience, warranty and technical-resource review.
- [ ] Security dependencies and access reviewed continuously/quarterly; staff offboarding immediate.
- [ ] Redirects retained long term and revalidated after platform changes.

## Rollback

Rollback triggers include unavailable/incorrect form delivery, widespread 5xx/SSL/DNS failure, material content/legal error, broken critical mobile flows, or unrecoverable redirect loops. The launch owner decides using documented thresholds.

- [ ] Repoint web DNS or promote the last known-good deployment without touching mail records.
- [ ] Communicate to staff that submission routing may have changed; reconcile every test/real request during the incident window.
- [ ] Preserve logs and correlation IDs without copying sensitive payloads.
- [ ] If returning to WordPress, keep the new sitemap/search submissions from causing split canonicals; restore the prior correct robots/canonical state.
- [ ] Document cause, affected requests/URLs, remediation and new acceptance test before relaunch.

Never destroy the old host or backups as part of rollback. Retire them only after the agreed stability window, data-retention review and verified restore point.
