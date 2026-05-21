# Lighthouse Audit (post-fix) — windshieldprosdallas.com (mobile)

**Date:** 2026-05-20 (post commit `0ff9eb2` — Maps iframe removal, brand darken, `<main>` landmark)
**Audit source:** Local Lighthouse 13.3.0, system Chrome 148.0.7778.178 at `/usr/bin/google-chrome-stable`
**Form factor:** mobile, simulated 4G throttling (same profile as baseline)
**Origin:** apex `https://windshieldprosdallas.com`
**Baseline for comparison:** [`lighthouse-2026-05-20.md`](./lighthouse-2026-05-20.md) (Chromium 147 via Playwright shell)

> Single-run variance is ±5 perf points; deltas at or below that should be treated as noise. The Chrome binary changed too (Playwright shell 147 → system Chrome 148) — most of the gain is real, but rerun before publishing exact numbers.

## Scores — before vs after

| Page | Before (Perf/A11y/BP/SEO) | After (Perf/A11y/BP/SEO) | Delta |
|------|---:|---:|---:|
| Homepage (`/`) | 86 / 95 / 100 / 100 | **93** / **96** / 100 / 100 | **+7** / +1 / 0 / 0 |
| `/services/same-day-service` | 58 / 96 / 100 / 100 | **88** / 96 / 100 / 100 | **+30** / 0 / 0 / 0 |
| `/locations/plano` | 81 / 96 / 100 / 100 | **87** / 96 / 100 / 100 | **+6** / 0 / 0 / 0 |

## Core Web Vitals — before vs after (mobile)

| Page | LCP (before → after) | CLS | TBT (before → after) | FCP (before → after) |
|------|---:|---:|---:|---:|
| Homepage | 1.8 s → **2.5 s** | 0 → 0 | **520 ms → 90 ms** | 1.2 s → 2.5 s |
| Same-day | **4.3 s → 3.0 s** | 0 → 0 | **900 ms → 40 ms** | **3.3 s → 2.7 s** |
| Plano | 1.7 s → **3.2 s** | 0 → 0 | **750 ms → 40 ms** | 1.1 s → 2.7 s |

Bold = changed materially. LCP/FCP **regressed** on homepage and Plano while the perf score still rose — that's because TBT collapse dominates the mobile perf score (TBT is 30% weight, LCP 25%, FCP 10%). The LCP/FCP regression is most likely **single-run variance from network conditions during this run**, not a real change (no LCP-touching code shipped between runs).

## Prediction check

| Prediction | Result | Verdict |
|------------|--------|---------|
| Same-day 58 → ~75–80 | **88** | **Beat** (over by ~10 pts) |
| Sitewide a11y 95 → ~99 | **96 sitewide** (homepage 95 → 96, others unchanged at 96) | **Refuted** — see "Why a11y didn't reach 99" below |
| TBT ~500 ms reduction | **430–860 ms reduction** across pages | **Confirmed and exceeded** on same-day/plano (-860/-710 ms) |

## Why a11y didn't reach 99

Brand-color darken worked — the `text-brand` contrast violation is gone. But Lighthouse now flags a **different** color-contrast offender: the small footer disclosure text shrunk in commit `bb0c2c4`:

```
<p class="text-[11px] leading-relaxed text-muted-foreground/70">
  Operated by Jumpstart. Dallas Windshield and Auto Glass Pros…
```

`text-muted-foreground/70` resolves to `#8f9cae` on `#f9faf8` = **2.66:1** at 11px — fails WCAG AA (needs 4.5:1 for small text). Two `<p>` instances flagged: the "Operated by Jumpstart" disclosure and the copyright line. Both in `SiteFooter.tsx`.

Fix options (5 min each):
- Drop the `/70` opacity (use solid `text-muted-foreground` → ~4.5:1).
- Bump font size to 14px (qualifies as large text → 3:1 threshold).
- Use a darker token (e.g. `text-foreground/60`).

`<main>` landmark fix is reflected — no landmark audit failures remain.

## TBT collapse — confirmed

The Maps iframe removal was the right call. Same-day TBT went from 900 ms (4.5× threshold) to 40 ms (5× under threshold). Main-thread-tasks audit now scores 1.0 on all three pages.

Unused JS on same-day dropped from 263 KiB → 74 KiB (about the size of the Maps embed). The remaining 74 KiB is first-party route bundle — the original fix #2 (code-split same-day route) is no longer urgent now that the page scores 88.

## What's still on the punch list

1. **Footer disclosure contrast** (newly surfaced). 5 min in `SiteFooter.tsx`. Gets sitewide a11y to ~99.
2. **Source maps** (`build.sourcemap: true` in `vite.config.ts`). Still flagged. Doesn't move the score but useful for debugging.
3. **LCP/FCP variance on home + plano**. Rerun once to confirm whether the regression is real or noise; if real, investigate.

## What's settled — do not touch

- TBT sitewide. All three pages now well under the 200 ms "good" threshold.
- `<main>` landmark — fixed.
- `text-brand` contrast — fixed.
- CLS = 0 everywhere. SEO = 100 everywhere. BP = 100 everywhere.

---

*Raw JSON: `/tmp/lighthouse-{home,same-day,plano}-postfix.json`. Not committed.*
