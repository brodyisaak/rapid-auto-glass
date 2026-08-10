# Analytics and measurement plan

## Principles

Measure whether customers find the correct information and successfully request help. Do not send personal information, vehicle identifiers, claim data, free text, form field values or uploaded filenames to analytics. Analytics is disabled until the owner approves the provider, consent model and privacy policy.

## Tools

- GA4 for first-party site behaviour and conversions after privacy approval.
- Google Search Console for queries, landing pages, indexing and Core Web Vitals.
- Bing Webmaster Tools for search, IndexNow and AI Performance/citation reporting where available.
- GBP performance plus tagged website and appointment URLs.
- Vercel Web Analytics/Speed Insights only if approved and documented; avoid overlapping tools without a clear purpose.
- Server-side operational metrics for form delivery, 4xx/5xx and latency, kept separate from marketing analytics.

Use no tag manager unless the team has governance for publishing, permissions, environments and data review. A direct typed GA4 integration is simpler for launch.

## Campaign conventions

GBP homepage: `utm_source=google&utm_medium=organic&utm_campaign=gbp_profile`  
GBP appointment: `utm_source=google&utm_medium=organic&utm_campaign=gbp_appointment`  
Approved directory profiles use a controlled lowercase source and `organic` medium. Never add UTMs to internal links or canonical tags.

Preserve campaign attribution in memory/cookie only after consent as required. Do not copy arbitrary query strings into form notifications.

## Event contract

Every event includes `page_type`, canonical `page_path`, and optional controlled `service_id`. Values come from route/config enums, never DOM text or user input.

| Event | Trigger | Parameters | Conversion |
|---|---|---|---|
| `phone_click` | Activated `tel:` link | `placement` (`header`,`mobile_bar`,`body`,`footer`,`contact`,`form_fallback`) | Primary |
| `email_click` | Activated public email link | `placement` | Secondary |
| `directions_click` | Activated map/directions link | `placement` | Primary local |
| `booking_start` | First meaningful interaction with booking form | `entry_page_type`, `prefill_service_id` | Funnel |
| `booking_step_view` | Step becomes active | `step_id`, `step_number` | Diagnostic |
| `booking_step_complete` | Valid step proceeds | `step_id`, `step_number` | Diagnostic |
| `booking_validation_error` | Submit/proceed blocked | `step_id`, `error_code`, `field_id` allowlist | Diagnostic |
| `booking_submit_attempt` | Valid form sent to server | `service_id` or `unknown`, `insurance_path` enum, boolean approved-option request flags | Funnel |
| `booking_submit_success` | Server durably accepts request | `service_id`, `insurance_path`; no reference ID | Primary |
| `booking_submit_failure` | Server reports failure | controlled `failure_code` only | Reliability |
| `service_cta_click` | Service-page request action | `service_id`, `placement` | Funnel |
| `icbc_official_link_click` | Leaves for official ICBC guidance | `source_page` | Informational |
| `review_profile_click` | Opens verified review profile | controlled `platform`, `intent` (`read`,`leave`) | Secondary |
| `insurance_path_select` | User chooses ICBC/private/direct/not-sure | enum only | Diagnostic |
| `convenience_request_select` | User requests approved pickup/mobile/courtesy | controlled `option_id`; no location | Diagnostic |
| `resource_service_click` | Guide sends user to service/book | `resource_id`, `destination_type` | Assisted |
| `form_abandon` | Optional, consented unload after start | last `step_id`; use aggregate only | Diagnostic |

Do not send `form_submit` from the browser before server acceptance. A thank-you page view alone is not sufficient because it can be revisited; use a one-time server-confirmed success event/session signal without exposing the reference.

## Form error taxonomy

Allowed analytics codes: `required`, `format`, `length`, `date_range`, `file_type`, `file_size`, `rate_limited`, `spam_rejected`, `delivery_unavailable`, `server_error`, `network_error`. Never send the rejected value, raw server message or field label that contains user data.

## Key conversions and reporting

Primary conversions:

- server-confirmed appointment request;
- phone click;
- directions click.

Report them separately; do not add them into a misleading “leads” total without de-duplication caveats. Email clicks and review/profile actions are secondary.

Monthly views:

- landing page × service/query cluster × primary conversion;
- booking funnel step completion and controlled error rate;
- call/book/directions mix by device and source/medium;
- ICBC page engagement and official-link exits;
- Coquitlam/local organic performance and GBP tagged sessions;
- resource-assisted conversion path;
- ChatGPT/Perplexity/Copilot/Gemini/Claude referral sessions where a referrer or UTM is observable;
- Bing AI citations and cited pages separately from traffic;
- form durable-acceptance rate, delivery retries/failures and response-time SLA from operational systems—not GA4.

## Search and content KPIs

- Canonical pages indexed versus submitted.
- Nonbrand impressions/clicks for service × Coquitlam intent.
- Brand query/profile accuracy and correct landing pages.
- CTR used diagnostically, not as a standalone success metric.
- Core Web Vitals by page template.
- 404 hits, legacy redirect hits/chains, and excluded/stale URLs.
- Resource citations, backlinks and assisted conversions.
- Owner-approved booking outcome data (confirmed, not serviceable, no response, completed) may be joined outside GA4 with aggregate privacy controls; do not upload raw contact/vehicle data.

## Data quality and privacy

- Filter internal/preview/testing traffic by environment and documented rules.
- Preview uses a separate property or analytics disabled.
- Respect consent state; verify region-specific requirements with the privacy reviewer.
- Disable Google Signals/ads personalization and granular data collection unless separately justified and disclosed.
- Set the shortest useful GA4 retention; restrict admin access and review quarterly.
- URL collection must exclude form values and sensitive query parameters. Configure history/referrer handling accordingly.
- No session replay or heatmap at launch; it adds significant risk around form and vehicle data.
- Analytics wrapper rejects unknown events/parameters in development and strips them in production.

## Dashboard ownership and cadence

- Weekly for first month: uptime, delivery failures, 404/redirects, indexing, event integrity and conversion anomalies.
- Monthly: organic/local/GBP, service conversion, booking funnel, reviews/listings themes, AI referrals/citations and content opportunities.
- Quarterly: consent/data inventory, access, retention, event usefulness, ICBC content accuracy and service-area decisions.

Assign a named business owner and implementation owner. A dashboard without an action owner is not a deliverable.

## Validation

- GA4 DebugView confirms the controlled event and parameters once per action.
- Network inspection proves no name, email, phone, VIN, claim number, notes, dates, uploaded names or reference ID leave in analytics.
- Keyboard and modified-link use are not broken by tracking handlers.
- Submit failure cannot emit success; back/refresh cannot duplicate a conversion.
- Consent denial leaves the site and booking functional.
- GBP UTM routes resolve to canonical pages without redirect chains and do not contaminate canonicals.
