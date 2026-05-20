# Lighthouse Audit — windshieldprosdallas.com (mobile)

**Date:** 2026-05-20
**Audit source:** Local Lighthouse 13.3.0 (Playwright `chrome-headless-shell` 147.0.7727.15)
**Form factor:** mobile, simulated 4G throttling
**Origin:** apex `https://windshieldprosdallas.com` (post-www-to-apex switch, commit e1683ea)

> Note: PSI API was attempted first but returned HTTP 429 (project quota = 0). Fell back to local Lighthouse with the same throttling profile PSI uses. Scores are comparable, not identical to PSI numbers — single-run variance ±5 perf points is normal.

## Scores

| Page | Perf | A11y | Best-Pract | SEO |
|------|-----:|-----:|-----------:|----:|
| Homepage (`/`) | **86** | 95 | 100 | 100 |
| `/services/same-day-service` | **58** | 96 | 100 | 100 |
| `/locations/plano` | **81** | 96 | 100 | 100 |

## Core Web Vitals (mobile)

| Page | LCP | CLS | TBT | FCP | SI | Total weight |
|------|----:|----:|----:|----:|---:|-------------:|
| Homepage | 1.8 s | 0 | **520 ms** | 1.2 s | 1.8 s | 289 KB |
| Same-day | **4.3 s** | 0 | **900 ms** | **3.3 s** | 3.4 s | 624 KB |
| Plano | 1.7 s | 0 | **750 ms** | 1.1 s | 1.3 s | 232 KB |

Bold = fails Google's "good" threshold (LCP ≥ 2.5s, TBT ≥ 200ms, FCP ≥ 1.8s).

## Common issues across all 3 pages

These show up sitewide → highest-priority fixes because one change touches every page.

1. **Google Maps iframe in `SiteFooter.tsx:42`** — loads ~190 KB of unused JS on every page (`main.js`, `init_embed.js`, `places.js`, `common.js`, `util.js`, `map.js`). Drives most of the TBT (520–900 ms) and main-thread work (2.3–3.1 s) numbers.
2. **No `<main>` landmark** — `__root.tsx` doesn't wrap route content in `<main>`. A11y failure (`landmark-one-main` score 0) on every page despite overall a11y 95+.
3. **`text-brand` color contrast fails 4.5:1** — `--brand: oklch(0.62 0.19 145)` ≈ #11a22f on white = 3.36:1. Anywhere link text uses `text-brand` it fails WCAG AA. Audit flagged it on homepage; same-day & plano have the same component.
4. **Missing source maps for large first-party JS** — `valid-source-maps` score 0 on all pages. Pure best-practice failure (debugging hygiene), no user-visible impact.
5. **Main-thread work 2.3–3.1 s** — almost entirely caused by item #1.
6. **TBT > 500 ms on all pages** — same root cause as #1.

## Per-page critical findings

### `/services/same-day-service` (perf 58) — worst page on the site

- **LCP 4.3 s** (score 0.42) — fails by ~1.8 s.
- **TBT 900 ms** (score 0.31) — 4.5× the "good" threshold.
- **FCP 3.3 s** (score 0.39) — almost double "good."
- **Unused JS: 263 KB**. Lighthouse estimates **750 ms LCP savings** if removed.
  - First-party route bundle `index-DomTyu1y.js`: 189 KB total, **73 KB unused**.
  - Google Maps embed: same ~190 KB of unused code as everywhere else.
- **JS execution time 1.8 s** (`bootup-time` score 0).
- **Forced reflow** detected (`forced-reflow-insight` score 0).

This page has the most content of the 3 (FAQ schema, long copy) but the perf gap vs. homepage isn't content weight — it's bundle size. The route is shipping more JS than it needs.

### Homepage `/` (perf 86)

- TBT 520 ms is the only meaningful CWV failure. LCP is fine (1.8 s).
- Unused JS: 74 KB. Estimated savings small relative to total weight.
- Color contrast on `a.text-brand` (5+ instances on the page).
- "Network dependency tree" score 0 — critical-path requests chain too deep.

### `/locations/plano` (perf 81)

- TBT 750 ms is the meaningful failure. LCP 1.7 s is fine.
- Same Maps-iframe bloat as homepage; no page-specific perf issues.

## Top 5 recommended fixes (ranked)

| # | Fix | Page(s) | Est. perf gain | Dev time | Files |
|---|-----|---------|---------------:|---------:|-------|
| 1 | Lazy-load the Google Maps iframe in the footer (replace with click-to-load thumbnail, or `loading="lazy"` + IntersectionObserver) | sitewide | **+10–20 perf points** on all pages; ~500–700 ms TBT reduction | 30–45 min | `src/components/SiteFooter.tsx:42` |
| 2 | Code-split / shrink the `/services/same-day-service` route bundle (currently 189 KB, 73 KB unused) | same-day | **+15–25 perf points** on that page; LCP 4.3 s → ~2.5 s | 1–2 hr | `src/routes/services/same-day-service.tsx`, check for heavy non-route imports |
| 3 | Darken `--brand` from `oklch(0.62 0.19 145)` to ~`oklch(0.50 0.19 145)` to clear 4.5:1 against white | sitewide | A11y 95 → 100 sitewide | 5 min + visual review | `src/styles.css:70` |
| 4 | Wrap route content in `<main>` in `__root.tsx` | sitewide | A11y 95 → ~98 sitewide; fixes screen-reader landmark navigation | 5 min | `src/routes/__root.tsx` |
| 5 | Generate source maps in the prod build (Vite: `build.sourcemap: true`) | sitewide | Best-practices score stays at 100 but the warning clears; useful for future debugging | 5 min + redeploy | `vite.config.ts` |

## Quick wins (under 10 min each)

- **Brand color contrast** (#3 above). Single line in `src/styles.css:70`. Test with a contrast checker before merging.
- **`<main>` landmark** (#4 above). One JSX wrapper in `__root.tsx`.
- **Sourcemaps on** (#5 above). Single line in `vite.config.ts`.
- **`loading="lazy"` on the footer Maps iframe** — the absolute cheapest version of fix #1. Won't kill the JS download (browsers still fetch when the iframe enters viewport), but defers it past LCP. ~5 min, partial of the gain from #1.

## What's NOT broken (don't touch)

- **CLS = 0 on all pages.** Layout stability is perfect.
- **SEO = 100 across the board.** Title/meta/canonicals all correct (the recent www→apex switch is reflected).
- **Best Practices = 100** apart from source maps. HTTPS, no console errors, no deprecated APIs.
- **Image delivery flagged at score 0.5** but only 16 KB of savings — not worth chasing.

---

*Raw JSON: `/tmp/lighthouse-{home,same-day,plano}.json`. Not committed.*
