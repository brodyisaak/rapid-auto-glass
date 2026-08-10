# Structured data plan

Structured data must describe visible, approved content and use the most specific supported types. It does not guarantee a rich result. Validate syntax, eligibility, and consistency before every launch.

## Global graph

Render one connected JSON-LD `@graph` on the homepage and reuse stable `@id` references elsewhere:

- `Organization` for the legal/public entity relationship.
- `AutoRepair` (an `AutomotiveBusiness`/`LocalBusiness` subtype) for the Coquitlam shop; use the more specific type instead of emitting a separate generic `AutomotiveBusiness` node.
- `WebSite` for the canonical site.
- `WebPage` per route.

Recommended identifiers:

```text
https://rapidautoglass.com/#organization
https://rapidautoglass.com/#location
https://rapidautoglass.com/#website
https://rapidautoglass.com/{path}#webpage
```

## `AutoRepair` fields

Use only after owner approval:

- `name`, `legalName` where appropriate, `url`, canonical `telephone`, monitored `email`.
- `image`/`logo` with absolute crawlable production URLs.
- `address` with exact unit, locality, region, postal code, and Canada.
- `geo` only after pin verification.
- `openingHoursSpecification` for physical customer hours; special/holiday hours cannot be expressed by leaving stale regular hours live.
- `areaServed` for factual service areas, not SEO targets.
- `sameAs` only for controlled canonical profiles.
- `hasOfferCatalog` or restrained `makesOffer` for approved services; do not publish prices, “free,” or availability that is not maintained.
- `paymentAccepted`/`currenciesAccepted` only if verified and useful.
- Use `ContactPoint` only if Rapid approves a genuinely distinct contact purpose, telephone and available language/hours (for example, a separate claims line). Do not duplicate the main shop number into decorative departments.
- Add `priceRange` only if the owner supplies a meaningful, consistently applied representation; omit it by default.

Do not add an aggregate rating from Google, Yelp, Birdeye, or a hand-picked self-serving review collection. Google's local business reference: https://developers.google.com/search/docs/appearance/structured-data/local-business

## Page-specific schema

| Page type | Schema | Rules |
|---|---|---|
| Service page | `Service` plus `WebPage` | Provider references the `AutoRepair`; `areaServed` and service type must match visible approved copy. No invented offers/prices. |
| ICBC/insurance page | `WebPage` | Do not imply ICBC authorship, endorsement, or insurer relationship in `about`/`mentions` beyond approved visible wording. |
| About | `AboutPage` | Connect to organization; people only with consent and current roles. |
| Contact | `ContactPage` | Reuse location/NAP IDs; do not create another business node. |
| FAQ sections | `FAQPage` only when questions and answers are visible and authored by Rapid | Google generally limits FAQ rich results; use for semantic accuracy, not guaranteed display. Never mark customer-submitted Q&A. |
| Guides | `Article` | Accurate headline, dates, owned image, author, publisher, and `dateModified` only for meaningful review. Do not invent expert authorship. Use `BlogPosting` only if the site later adopts a true dated blog/editorial feed; the launch guides are evergreen `Article` content. |
| Breadcrumbs | `BreadcrumbList` | Match visible breadcrumb links and canonical URLs exactly. |
| Images | `ImageObject` when useful | Rights-owned URL, dimensions/caption/credit where relevant; no stock presented as facility proof. |
| Gallery | `CollectionPage` with image items | Avoid `Product`, `Review`, or location claims unsupported by captions. |

## Implementation model

- Define typed schema builders that consume the same business config, route registry, page metadata, and approved service config as visible UI.
- Serialize with a safe JSON-LD component that escapes `<` and prevents user input from becoming executable markup.
- Keep one entity node per real entity; reference it by `@id` rather than emitting conflicting copies.
- Do not place schema in Google Tag Manager. Render it server-side in the HTML response.
- Feature-flag any schema tied to an owner-gated page or fact. Turning off a service removes both visible links and its structured data.
- Use absolute canonical URLs and the production image host. Preview/staging must emit `noindex` and must not claim the production canonical.

## Validation checklist

- JSON parses and passes Schema.org Validator.
- Eligible types checked in Google's Rich Results Test.
- Rendered HTML inspected, not merely source TypeScript.
- NAP, hours, service areas, phone, profiles, titles, breadcrumbs, and dates match visible content.
- No warnings caused by optional invented fields; no duplicate organization/location nodes.
- No `Review`/`AggregateRating`, fake awards, unsupported credentials, obsolete ICBC designation, unapproved opening date, or false location.
- Search Console enhancement reports monitored after launch; changes are driven by accuracy, not warning elimination alone.
