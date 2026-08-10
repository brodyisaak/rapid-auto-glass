# Generative and AI search visibility plan

## Position

There is no special “AI SEO” markup that substitutes for a crawlable, useful site. Google says the same technical and content requirements used for Search apply to AI features and no special AI text file or schema is required. Build explicit, source-backed pages that a person can use, keep the entity consistent, and measure referrals/citations separately.

## Content architecture for retrieval and citation

- Give each page one clear question or task, a descriptive title/H1, concise opening answer, scannable sections, and a visible next action.
- State business facts once from the shared config and avoid contradictory prose. Show scope and caveats next to claims rather than in remote legal text.
- On insurance and technical pages, link to the controlling source and show `Reviewed on` plus a named qualified reviewer when available.
- Use original process detail: what information the team needs, what happens before/during/after service, what conditions change the answer, and what documentation the customer receives.
- Use tables only for real comparisons; add meaningful image captions and alt text. Supply transcript/text equivalents for important video content.
- Separate a general answer from Rapid-specific availability. For example, explain why a camera may require calibration, then say the team checks the specific vehicle; do not claim every vehicle behaves the same.
- Maintain question-led FAQ sections on the most relevant page. Do not create hundreds of FAQ permutations or depend on FAQ rich results.

## Entity consistency

Canonical NAP, legal name, coordinates, hours, logo, `sameAs` profiles, service descriptions, and ICBC wording must agree across visible pages, JSON-LD, GBP, Bing Places, Apple, Yelp, and high-value directories. Make `About`, `Contact`, `Coquitlam`, warranty, authors/reviewers, and profile links easy to crawl. Do not create fictional locations or credentials to strengthen an entity graph.

## Crawler policy

Recommended policy separates search visibility from model training. Confirm current user-agent documentation at implementation time because crawler names and controls can change.

```text
User-agent: Googlebot
Allow: /

User-agent: Bingbot
Allow: /

User-agent: OAI-SearchBot
Allow: /

# Owner policy choice: this blocks OpenAI training while leaving ChatGPT search visibility available.
User-agent: GPTBot
Disallow: /

User-agent: *
Allow: /
Disallow: /api/
Disallow: /admin/

Sitemap: https://rapidautoglass.com/sitemap.xml
```

Do not block CSS, JavaScript, images, metadata, structured-data pages, or `/thank-you` if that page relies on a crawlable `noindex`. Consider `Google-Extended`, Anthropic, and Perplexity controls only after the owner decides the separate training/answer-engine policy and the implementer verifies each provider's current official documentation. Do not invent or wildcard similar-looking bot names.

`llms.txt` is optional and experimental, not a Google requirement or ranking mechanism. The launch should not depend on it. If later tested, generate it from canonical public content and monitor bot behaviour; never put private or unpublished facts in it.

Official references:

- Google AI features and website requirements: https://developers.google.com/search/docs/appearance/ai-features
- Google AI search optimization guide: https://developers.google.com/search/docs/fundamentals/ai-optimization-guide
- OpenAI crawler controls and referral attribution: https://help.openai.com/en/articles/12627856-publishers-and-developers-faq
- Bing AI Performance reporting: https://blogs.bing.com/webmaster/February-2026/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview

## Discovery and freshness

- Submit the canonical sitemap to Google Search Console and Bing Webmaster Tools.
- Use IndexNow for Bing-supported engines when a canonical page is added, materially changed, redirected, or removed; batch and deduplicate submissions.
- Use accurate `lastmod`; do not bump every URL on each deployment.
- Keep HTML links to important pages and SSR/prerender the meaningful content. Do not require interaction or client-side API calls to reveal the primary answer.
- Monitor server logs for authorized crawlers, crawl failures, excessive rate patterns, and accidental bot blocking; verify user agents before trusting reverse-DNS claims where practical.

## Measurement

- GA4: report referrals from ChatGPT (`utm_source=chatgpt.com` where present), Perplexity, Copilot/Bing, Gemini/Google, Claude, and other referrers without claiming every answer-engine visit is observable.
- Bing Webmaster Tools: review AI Performance citations and cited pages/queries when available.
- Search Console: monitor indexation and landing/query changes; AI Overviews traffic may be included in Web search reporting rather than isolated.
- Maintain a monthly manual prompt set based on real tasks (ICBC claim, chip versus replacement, local shop, ADAS, pickup) and record whether the business is accurately cited. Do not treat unpersonalized spot checks as rank tracking.
- Track citation accuracy, cited landing page, referral sessions, engaged bookings, crawler access, and source freshness. Correct factual errors at the source and profiles instead of mass-producing answer-engine pages.

## Content maintenance

Quarterly, review insurance rules, warranty, hours, service scope, calibration claims, convenience terms, author/reviewer details, broken external citations, and photo currency. Archive or redirect obsolete content; near-duplicate stale pages dilute clarity for both people and retrieval systems.
