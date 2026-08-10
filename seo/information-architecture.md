# Information architecture

## Launch principle

Build the smallest site that completely answers real customer tasks. Each indexable URL must have a distinct purpose and enough first-hand operational detail to stand alone. Consolidate old manufacturer/model lists, duplicate articles, and near-identical service-area copy instead of reproducing the current site's sprawl.

## Recommended launch sitemap

```text
/
├── services/
│   ├── windshield-replacement/
│   ├── windshield-chip-repair/
│   ├── door-side-glass/
│   ├── rear-back-glass/
│   ├── vent-quarter-glass/
│   ├── adas-calibration/             [owner-gated]
│   ├── mobile-auto-glass/            [owner-gated]
│   ├── pickup-dropoff/               [owner-gated terms]
│   ├── courtesy-cars/                [owner-gated terms]
│   └── fleet-commercial/             [owner-gated scope]
├── icbc-glass-claims/
├── insurance/
├── service-areas/
│   └── coquitlam/
├── about/
├── reviews/
├── warranty/                         [blocked pending approved policy]
├── faq/
├── gallery/
├── resources/
│   ├── repair-or-replace-windshield/
│   ├── what-to-do-after-car-break-in/
│   ├── identify-the-right-windshield/
│   ├── choosing-auto-glass-shop/
│   └── adas-after-windshield-replacement/
├── contact/
├── book/
├── privacy/
├── accessibility/
└── thank-you/                         [noindex; excluded from sitemap]
```

Owner-gated pages may be implemented behind typed feature flags and excluded from navigation, sitemap, internal links, and prerendered output until approved. Do not ship an empty or “coming soon” URL.

## Conditional expansion

Create a dedicated page for Port Coquitlam, Port Moody, Burnaby, Vancouver, New Westminster, Surrey, or Langley only when the owner supplies material local evidence: actual pickup/mobile boundaries, location-specific scheduling, shop-access patterns, representative work, images, fleet relationships, or other details that make the page useful without swapping city names. Until then, list only confirmed areas on `/service-areas/` and send legacy location URLs there or to the Coquitlam page as mapped.

Specialty pages for commercial trucks, RVs/motorhomes, buses, limousines, or Tesla vehicles require current capability, accepted classes, facility/mobile limitations, representative work, and relevant images. If approved, add them as children of `/services/fleet-commercial/`; otherwise consolidate the old pages and do not mention the work. Do not introduce a new top-level segment for specialty vehicles — the route registry has exactly one services namespace.

## Navigation

- Primary: Services, ICBC Claims, Service Areas, About, Resources.
- Persistent desktop actions: phone link and “Book an appointment” button.
- Mobile action bar: Call and Book; it must not cover content, cookie controls, or focus indicators.
- Services menu: group by damaged glass first, then calibration and convenience. Hide unapproved items.
- Footer: canonical NAP, approved hours, service links, ICBC/insurance, policies, accessibility, social profiles, and booking.
- Breadcrumbs: all non-top-level content pages except the homepage; rendered links must match `BreadcrumbList` markup.

## Page relationships

Every service page links to the relevant insurance path, booking, warranty, FAQ answers, and one educational guide. ICBC and insurance pages link back to affected service pages rather than duplicating repair instructions. Guides link to one primary service and the assessment/booking path. The Coquitlam page links to directions/contact and core services. About, reviews, gallery, and warranty act as evidence pages and should be linked near decision-stage calls to action.

## Indexation and canonical rules

- Self-canonicalize every public indexable page on `https://rapidautoglass.com`.
- Permanently redirect HTTP, `www`, legacy paths, uppercase variants, query-free duplicates, and the losing trailing-slash form to one canonical pattern.
- Recommend no trailing slash for application routes; ensure the hosting layer and generated canonical URLs agree.
- Index only complete, approved pages. Use `noindex,follow` temporarily for a necessary utility page; prefer not deploying incomplete public routes.
- Exclude `/thank-you`, form endpoints, previews, search results, and generated utilities from the XML sitemap.
- Publish one accurate XML sitemap with only canonical 200 URLs and a truthful `lastmod` derived from meaningful content updates.
- Do not use canonical tags as a substitute for the permanent redirects in `redirect-map.csv`.

## Legacy disposition rules

- Valuable service and insurance URLs redirect to their closest rewritten equivalent.
- Manufacturer/model pages consolidate to the relevant service or fleet page because they contain little unique value. Do not imply manufacturer authorization.
- Duplicate articles consolidate to the five evidence-led resources.
- Clearly obsolete or irrelevant URLs with no equivalent may return an intentional 410 after traffic/backlink review. The conditional 410 rows in the redirect map require that review.
- Do not blanket-redirect every unknown URL to the homepage; preserve intent and monitor unmatched 404s after launch.
- **A redirect may never target a withheld route.** Rows in `redirect-map.csv` whose destination is owner-gated carry a `gate` and a `withheld_fallback_url`; the redirect compiler resolves the gate first and emits the fallback whenever the gate is not approved. See `VALIDATION-FIXES.md`.

## URL and template ownership

The route registry must be typed and shared by navigation, sitemap generation, breadcrumb links, metadata helpers, and tests. Page copy remains explicit per route; do not generate city/service pages from a generic keyword template. Business facts come from one typed configuration, and unapproved fields cannot be rendered simply by adding prose to a page.
