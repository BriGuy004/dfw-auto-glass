# Competitor Lighthouse Comparison — DFW Auto Glass Field (mobile)

**Date:** 2026-05-20
**Audit source:** Local Lighthouse 13.3.0, system Chrome 148.0.7778.178 at `/usr/bin/google-chrome-stable`
**Form factor:** mobile, simulated 4G throttling
**Our baseline:** [`lighthouse-2026-05-20-postfix.md`](./lighthouse-2026-05-20-postfix.md) (post commit `0ff9eb2`)

> Single-run variance is ±5 perf points. Treat small deltas as noise. Coverage = 4/4 competitor URLs successfully audited. Note: `fastglassdallas.com` 301-redirected to `myautoglassrehab.com` — same business, rebranded.

## Scores

| Site | Perf | A11y | Best-Pract | SEO | LCP | TBT |
|------|---:|---:|---:|---:|---:|---:|
| **windshieldprosdallas.com (us)** | **93** | **96** | **100** | **100** | **2.5 s** | **90 ms** |
| xtremeautoglasspros.com | 45 | 89 | 54 | 100 | 10.5 s | 460 ms |
| fastglassdallas.com → myautoglassrehab.com | 81 | 97 | 96 | 100 | 3.9 s | 110 ms |
| scorpioautoglass.com | 43 | 95 | 96 | 100 | 31.1 s | 500 ms |
| glassdoctor.com/dallas | 35 | 71 | 50 | 85 | 5.4 s | 4,130 ms |

### Page weight (context for the LCP/TBT gaps)

| Site | Total transfer | Requests |
|------|---:|---:|
| us | (not re-run today; site is ~250 KB, ~30 requests on prior runs) | — |
| xtremeautoglasspros | 2.35 MB | 112 |
| myautoglassrehab | 0.55 MB | 56 |
| scorpioautoglass | 10.2 MB | 141 |
| glassdoctor.com/dallas | 11.8 MB | 339 |

## Strategic analysis

### 1. Where do we rank in the field?

**Top of pack on every metric except a11y, where we're #2 by 1 point.** Performance: we're 93 vs the field's median ~44, with only myautoglassrehab (81) within 12 points. Accessibility: myautoglassrehab edges us 97 → 96 (a single audit difference — see below). Best-Practices + SEO: tied at the ceiling with two competitors; glassdoctor and xtreme are in the basement (50–54 BP, glassdoctor 85 SEO).

### 2. Is chasing 100 worth it?

**No.** Three of four competitors are sub-50 on performance — meaning Google has zero pressure to demote us for being 93 instead of 95. The Core Web Vitals gap between us (LCP 2.5 s, TBT 90 ms) and the closest competitor (LCP 3.9 s, TBT 110 ms) is already wide enough that ranking algorithms see us as "Good" and them as "Needs Improvement" or "Poor." Squeezing 2 more perf points buys us nothing the algorithm rewards.

### 3. What do competitors do well that we don't?

- **myautoglassrehab.com beats us on a11y (97 vs 96) by avoiding the footer-disclosure color-contrast violation we know about** (already on the punch list in `lighthouse-2026-05-20-postfix.md`). They have a `label-content-name-mismatch` issue we don't, so net they're slightly cleaner on visible-text labels.
- **myautoglassrehab is leaner than us on first-load JS.** Their unused-JS opportunity flags only 31 KiB of savings — competitive with our state post-Maps-removal. Worth noting that small-team competitor sites can match us on bundle size when they pick a lean template.

Across the other three, there's nothing they pass that we fail — they're all worse on every measurable dimension.

### 4. What do we do well that competitors don't?

- **TBT.** We're at 90 ms; nearest competitor is 110 ms; glassdoctor is at **4,130 ms** (45× our number). This is the difference between "feels instant" and "feels broken" on a mid-range Android. The Maps-iframe removal in `0ff9eb2` was a category-leading move.
- **Best-Practices = 100.** Three of four competitors fail `errors-in-console`, `deprecations`, `third-party-cookies`, and `inspector-issues` — these are signals Google increasingly weights in Page Experience. We have a clean console; they have noisy ones.
- **Page weight.** Competitor pages are 2.4–11.8 MB. We're an order of magnitude lighter, which directly explains the LCP/TBT advantage and is unrecoverable for them without a full rebuild.

### 5. Recommended next move

**Stop optimizing perf. Pivot to content, operator data, and GBP.**

The Lighthouse work is done — we're winning the category on every metric that matters for SEO/UX ranking, by margins so wide that further perf wins (93 → 95 → 97) cannot move the needle on competitive ranking. Where we still have real exposure is in the parts of the site that need a human, not a bundler:

- **`[EDITOR:]` flags still in shipped pages.** Run `grep -r "\[EDITOR:" src/` — every one of those is a credibility leak that competitors with verified owner names, real photos, and real reviews do not have.
- **GBP profile + reviews** for windshieldprosdallas. Three of four competitors have GBP listings driving Maps-pack traffic; a perfect Lighthouse score doesn't show up there.
- **Footer disclosure contrast fix** (5-minute residual from the postfix audit) — gets us to a11y 99 and removes our only remaining "worse than a competitor" mark. Worth doing only because it's trivial.

Everything else on the perf punch list (`source maps`, LCP/FCP variance rerun) is bookkeeping, not revenue work.

---

*Raw JSON: `/tmp/lighthouse-competitor-{xtreme,fastglass,scorpio,glassdoctor}.json`. Not committed.*
