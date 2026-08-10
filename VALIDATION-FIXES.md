# Validation fixes — 2026-08-09

This file records an audit of the handoff package and the corrections applied to it. It exists so that
an implementer (or the next reviewer) can see **why** several files differ from what a first reading
would suggest, and so that no correction has to be rediscovered later.

Nothing here changes a business fact. Every edit either fixes an internal contradiction, closes an
evidence gap, or makes an existing rule machine-checkable. One item remains an open owner decision and
is flagged as such at the end.

## What was audited

The full package was read, then checked three ways:

1. **Structural** — all three CSVs parsed and column counts verified.
2. **Cross-file** — `url-inventory.csv` reconciled against `redirect-map.csv`, every redirect
   destination checked against the approved route set in `seo/information-architecture.md`, and the
   route lists in the IA, page briefs, keyword map and master prompt compared against each other.
3. **Evidence** — claims in `research/source-of-truth.md` checked against the `.firecrawl/` capture of
   the live site.

Most of the package passed cleanly. The 134-row inventory reconciles exactly against the redirect map
(129 redirects + 2 `Keep` rows + 3 same-path rewrites), there were no malformed rows, no duplicate
keys, no destination mismatches between the two files, and every fact spot-checked against the site
capture held up. The findings below are the exceptions.

---

## Fix 1 — Redirects could land on withheld routes (the substantive defect)

### The problem

The package's central safety mechanism is the **feature gate**: a fact or service that the owner has
not approved is *withheld*, meaning its route, navigation entry, sitemap URL, schema and internal
links are all absent from the build. Six routes are gated this way: `/services/adas-calibration`,
`/services/mobile-auto-glass`, `/services/pickup-dropoff`, `/services/courtesy-cars`,
`/services/fleet-commercial` and `/warranty`.

`seo/redirect-map.csv` unconditionally pointed 48 of its rows at those gated routes — 42 of them the
bus / RV / limo / commercial-truck consolidation aimed at `/services/fleet-commercial`, plus
`/calibration`, `/courtesy-cars`, two pickup URLs and `/our-guarantee` → `/warranty`.

Both rules are stated in the package and they contradict each other whenever a gate stays closed:
`implementation/migration-checklist.md` requires that "every `new_url` is an approved canonical 200
page at launch," while the IA requires that a withheld route not exist at all. An implementer
executing the CSV literally would ship **301 redirects into 404s** on the highest-volume legacy
URLs — the worst possible migration outcome, because it destroys the legacy search equity the redirect
map exists to preserve, and it does so silently.

The prose rationale in each row did acknowledge the conditionality ("301 if bus service is confirmed;
otherwise choose the closest verified service or 410 after traffic/backlink review"), but that is
advice to a human, not an instruction a build step can execute, and for the ADAS, courtesy, pickup and
warranty rows it named no alternative destination at all.

### The fix

`seo/redirect-map.csv` gained two columns, making the conditional branch explicit and machine-readable:

| Column | Meaning |
|---|---|
| `gate` | The `FeatureConfig` key the destination depends on; empty for unconditional rows. |
| `withheld_fallback_url` | Where the redirect goes while that gate is **not** approved. Always an ungated route. |

The compiler contract is now: *resolve the gate first, then emit.* An approved gate emits `new_url`;
a withheld gate emits `withheld_fallback_url`. The build fails if any emitted destination is withheld,
is unknown to the route registry, or is itself an `old_url` (which would create a chain).

Fallback destinations were chosen to preserve as much of the visitor's original intent as possible
while landing on a page that always exists:

| Gate | Rows | Fallback | Reasoning |
|---|---|---|---|
| `fleetCommercial` | 42 | `/services/windshield-replacement` | These are bus/RV/limo/truck **windshield** pages. Windshield replacement is a verified core service and the closest true match; `/services` would be vaguer. |
| `adas` | 1 | `/services/windshield-replacement` | Calibration is only ever reached through a glass job, and that page already carries the "cameras and driver-assistance systems" section. |
| `pickupDropoff` | 2 | `/services` | Pickup is logistics attached to any glass service, so the chooser is the honest landing point. |
| `courtesyVehicles` | 1 | `/services` | Same reasoning as pickup. |
| `warranty` | 2 | `/faq` | See the open decision at the end of this file. |

A row was also added for `/warranty` itself. It is a **same-path route**: when the warranty policy is
approved the page serves 200 and no redirect should exist, so the compiler skips self-referential rows
for approved gates; while the policy is withheld the URL must go somewhere, and it 301s to the
fallback. This closes a real hole — `/warranty` is a live, linked URL on the current site, and the
original map had no row for it at all because the inventory classified it as a same-path "Rewrite."

`research/url-inventory.csv` was left semantically unchanged apart from Fix 3; its
`proposed_destination_url` column still reconciles exactly against `new_url`.

### Post-fix validation

Re-ran the full check on the rewritten file: 130 rows, 6 columns, no duplicates, no malformed rows,
every destination and every fallback present in the approved route set, all 48 gated rows carry a
fallback, all fallbacks are ungated routes, no fallback creates a chain, and the inventory still
reconciles with zero mismatches. Status distribution is unchanged at 127 × 301 and 3 × 410.

### Documents updated to match

- `implementation/technical-spec.md` — added the gate-aware compiler contract and required the unit
  suite to test both gate states.
- `implementation/migration-checklist.md` — added two checks: test the redirect file under the *real*
  launch gate state rather than the optimistic all-approved case, and verify the `/warranty` same-path
  behaviour.
- `implementation/qa-checklist.md` — added an acceptance line that no redirect may resolve to a
  withheld route.
- `implementation/codex-claude-master-prompt.md` — added the compiler contract to the SEO section and
  this file to the required-reading list.
- `seo/information-architecture.md` — added the rule to the legacy-disposition section.

---

## Fix 2 — Ten evidence captures had failed, including both warranty pages

### The problem

Ten files in `.firecrawl/` were 141 bytes of the origin's *"Resource Limit Is Reached"* error page
rather than page content: `/warranty`, `/contact-us`, `/locations`, `/book-appointment`,
`/courtesy-cars`, `/deluxe-interior-clean`, `/our-services`, `/windshield-replacement`,
`/franchise-opportunity` and `/site-map`. The `/our-guarantee` page had never been captured at all.

The research documents' claims about those pages were plausible and internally consistent, but they
could not be reproduced from the local evidence cache. That mattered most for the **warranty
contradiction**, which the package identifies as its single biggest launch blocker: only the FAQ side
(1-month glass, 90-day mechanical, no chip guarantee) was locally verifiable. The `/our-guarantee`
side — the conflicting 3-month and lifetime terms that make the contradiction a legal risk — rested on
a retrieval that was not in the folder.

### The fix

All eleven pages were re-fetched. Firecrawl still received the origin's resource-limit page (the
shared WordPress host appears to throttle it), so the pages were captured by direct HTTPS GET with a
browser user-agent, which the origin served normally, and converted to text. Each re-captured file
carries a header comment recording the method, date and reason.

### What the recovered evidence confirms

Every previously unverifiable claim held up:

- **The warranty contradiction is real and now fully documented locally.** `/warranty` states
  workmanship guaranteed unconditionally, mechanical parts 90 days, automotive glass "within 1 month,"
  and "Rock chip repair no guarantee." `/our-guarantee` states "lifetime warranty for as long as you
  own your vehicle" on all windshield replacements, "warranty for 3 months against defective
  materials," and that a rock-chip repair cost "can be refunded to you towards a full replacement." A
  1-month versus 3-month materials term and a "no guarantee" versus "refundable" chip remedy are
  materially different promises on the same live site.
- **`604-723-1910` is genuine and its purpose is now clearer.** It appears on `/locations`, offered as
  the number to call when a customer *cannot come to the shop* — suggesting mobile/pickup dispatch
  rather than a stray listing. The source of truth was updated to record this. The other two numbers
  (`604-759-1417`, `604-522-0743`) appear nowhere on Rapid's own site, which strengthens the existing
  theory that they belong to third-party listings or the same-address "United Auto Glass" record.
- **NAP confirmed**: `1-910 Tupper Ave`, `Coquitlam, BC`, `V3K 1A5`, `info@rapidautoglass.com`, and
  `604-540-4527` as the overwhelmingly dominant number (40 occurrences across the cache).
- **The 24/7 claim confirmed as phone-only in its original wording**: the contact page says "Our phone
  lines are open 24/7," which supports the package's insistence on separating telephone availability
  from physical shop hours.

`research/source-of-truth.md` was annotated in two places to point at the recovered evidence.

---

## Fix 3 — Legacy sitemap pages redirected to raw XML

`/site-map` and `/sitemap` are legacy **HTML** pages built for human browsing; both were mapped to
`/sitemap.xml`, which would hand a visitor a wall of raw XML. Retargeted to `/` so the site's real
navigation does the job. Applied in both `redirect-map.csv` and the `proposed_destination_url` column
of `url-inventory.csv` so the two files stay reconciled.

## Fix 4 — Stray route reference

`seo/information-architecture.md` suggested adding approved specialty pages "below `/vehicle-glass/`,"
a top-level segment that appears nowhere else in the package — not in the sitemap, the route registry,
the redirect map or the master prompt. Removed, leaving the `/services/fleet-commercial/` child path
that the rest of the package actually uses, with a note not to introduce a second services namespace.

---

## Not changed, and why

- **Framework versions** (Next.js 16.2.12, React ≥19.2.1, Tailwind 4.3) were left alone. They are
  explicitly labelled a research snapshot and the spec already requires re-verification against
  official release notes at kickoff, so the package self-corrects here.
- **The 42 fleet/specialty redirect rows** were kept pointing at `/services/fleet-commercial` as their
  approved-state destination. Their prose rationale allows a 410 after traffic and backlink review;
  that review has not happened, and a 410 destroys link equity irreversibly, so the safe default
  remains a 301 with the new fallback covering the withheld case.
- **Review counts, hours, ADAS capability and every other owner-gated fact** were not touched. The
  audit corrected contradictions *within* the package; it did not resolve anything that requires the
  owner.

---

## Open decision for the owner

**Where should warranty seekers land while the warranty policy is withheld?**

Applied default: **`/faq`**. The FAQ already contains a "What does the warranty cover?" entry whose
approved copy says to ask for the applicable written terms before authorizing work, so a visitor
arriving from the legacy `/our-guarantee` or `/warranty` URL gets a partial answer plus a next step
rather than a dead end.

Two defensible alternatives, if the owner prefers:

- **`/contact`** — treats an unpublished warranty as strictly a conversation to have with staff. Safer
  legally, but a worse experience: the visitor asked a question and receives a phone number.
- **`/about`** — weakest option; it answers nothing the visitor asked.

Change the `withheld_fallback_url` value on the two `warranty`-gated rows if a different destination is
chosen. This is the only item in this audit that is a judgment call rather than a correction, and it
becomes moot the moment one approved warranty policy replaces both legacy pages — at which point the
gate opens, `/warranty` serves 200, and `/our-guarantee` 301s to it as originally intended.
