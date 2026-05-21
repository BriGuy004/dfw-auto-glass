# Clone-Validation Dry Run: Houston, TX

**Date:** 2026-05-20
**Branch:** `clone-validation-houston-throwaway` (deleted after report)
**Method:** Edit only `src/config/site.ts` (brand + domain + email + phone + coordinates + cities array), then build and grep the output for what stayed Dallas.
**Build result:** Clean. No new TypeScript or build errors. Phase 1 refactor did not break a Houston-shaped config.

---

## What flipped via siteConfig (wins)

These changed correctly across the entire site by editing one file:

- **Schema.org `geo` + `serviceArea.geoMidpoint`** — `latitude/longitude` flipped to Houston (29.7604 / -95.3698). Zero Dallas-coord (32.7767) occurrences in `dist/`.
- **Schema `areaServed` city list** — emits all 10 Houston metro cities (Houston, Sugar Land, The Woodlands, Katy, Pearland, Spring, Cypress, League City, Pasadena, Missouri City). Zero Dallas-metro cities in this field.
- **Header + footer city menus** — `src/components/SiteHeader.tsx` and `src/components/SiteFooter.tsx` render Houston cities. (Visible in built JS chunks; consumes `siteConfig.cities.map(...)`.)
- **Sitemap entries for `/locations/*`** — `src/lib/sitemap.ts` enumerates Houston cities for the per-city URLs (though the URLs themselves still point at Dallas slugs — see gap below).
- **Per-page service `areaServed`** — every `src/routes/services/*.tsx` and `src/routes/es/services/*.tsx` consumes `siteConfig.cities.map(c => \`${c.name}, TX\`)` for its Service schema. All 18 service pages emit Houston cities.
- **Email + legal entity** — `info@houstonwindshieldpros.com` and Jumpstart flip via `siteConfig.email` / `siteConfig.legalEntity`.
- **Two phone-display sites flipped to (713) 555-0100** — header CTA and one other consumer of `siteConfig.phone.display`.
- **Canonical domain in `<head>`** — `siteConfig.domain` flips.

---

## What stayed Dallas (architectural gaps)

### Magnitude

- **387 hits** of "Dallas" in `src/` outside `config/site.ts`, across **75 files**.
- **72 hits** of the hardcoded phone string `(972) 833-8883` (vs. only 2 places that consumed `siteConfig.phone.display`).
- **36 hits** of the brand string `"Dallas Windshield"` baked into body copy and meta descriptions (vs. only 9 places that consumed `siteConfig.brandName`/`brandShort`).
- **22 route files** named after Dallas cities (English + Spanish duplicates of dallas/plano/frisco/garland/mesquite/richardson/carrollton/irving/lewisville/mckinney).
- **69 hits** of Dallas-metro neighborhood/landmark strings (Uptown, Lakewood, Oak Cliff, Belt Line, Telecom Corridor, Las Colinas, Castle Hills, Old Town Lewisville, etc.).
- **robots.txt** hardcodes `https://windshieldprosdallas.com/sitemap.xml` in `public/robots.txt`.

### Categorized gaps

#### 1. Schema / SEO meta (HIGH priority — silent SEO sabotage if missed)

| File | Line | Snippet |
|---|---|---|
| `src/config/site.ts` | 17 | `tagline: 'Same-day windshield replacement & repair across Dallas-Fort Worth'` |
| `src/config/site.ts` | 18 | `description: 'Cracked windshield in Dallas? Get same-day...across DFW...'` |
| `src/routes/index.tsx` | 161 | `title: "Dallas Windshield Replacement & Auto Glass"` |
| `src/routes/index.tsx` | 163 | `"Mobile auto glass service across Dallas Metroplex: Dallas, Plano, Frisco, Garland, Irving..."` |
| `src/routes/about.tsx` | 11 | `"Learn about Dallas Windshield and Auto Glass Pros — DFW auto glass service..."` |
| `src/routes/locations/index.tsx` | 10–12 | `title: "Auto Glass Service Areas \| Dallas-Fort Worth Metroplex"`, description references DFW + Dallas city list |
| `src/routes/services/*.tsx` (18 files) | ~25 | Each service has its own description string referencing Dallas/DFW/specific city names |
| `public/robots.txt` | 5 | `Sitemap: https://windshieldprosdallas.com/sitemap.xml` |

#### 2. Chrome (header/footer/nav text) — minor

The locations menu, header phone, and footer area-coverage list flip via siteConfig. **No chrome gaps detected.**

#### 3. Body copy (per-page content) — biggest single category

| File | Hits | Representative snippet |
|---|---|---|
| `src/routes/index.tsx` | 25 | "Why Dallas Drivers Choose Us", "Coverage across Dallas, Plano, Garland, Mesquite, Richardson, Carrollton, Irving, and Lewisville", "I-635", "North Texas hailstorm" |
| `src/routes/locations/dallas.tsx` | 27 | Every paragraph references Dallas-specific neighborhoods and landmarks |
| `src/routes/es/locations/dallas.tsx` | 11 | Spanish version of the same |
| `src/routes/about.tsx` | ~10 | "We coordinate auto glass service across the DFW metroplex, from Plano and Frisco down through Dallas, Garland, Mesquite, and the mid-cities" |
| `src/routes/contact.tsx` | 5 | "Mobile service across the DFW Metroplex — Dallas, Plano, Garland, Mesquite, Richardson, Carrollton, Irving, Lewisville, Frisco, and McKinney" |
| `src/routes/learn/*.tsx` (11 files) | ~5 each | Articles reference "DFW", "I-635", "North Texas hail", Dallas-metro city lists |
| `src/routes/es/learn/*.tsx` (~10 files) | ~5 each | Spanish learn articles, same pattern |
| `src/routes/services/same-day-service.tsx` | 4 | "DFW Same-Day Service", "Mobile service across the DFW metroplex", "Dallas, Plano, Frisco, Richardson, Garland, Mesquite, Irving, Carrollton, Arlington..." |
| `src/routes/services/mobile-auto-glass.tsx` | 1 | Description references "Dallas, Plano, Frisco, Garland, Irving" |
| `src/routes/terms.tsx` | 5 | Legal copy mentions Dallas service area |

**Geographic landmarks baked into body copy:**
- Highways: `I-635`, `I-35E`, `LBJ`, `Sam Rayburn Tollway`, `Belt Line`, `US-75`
- Districts: `Telecom Corridor`, `Las Colinas`, `DFW International Airport`, `Uptown`, `Lakewood`, `Oak Cliff`, `North Dallas`, `Castle Hills`, `Old Town Lewisville`, `Stonebriar`, `Legacy West`, `Star District`, `Lake Lewisville`, `Canyon Creek`, `Craig Ranch`, `Stonebridge Ranch`
- Climate-specific phrases: "North Texas hail belt", "North Texas hailstorm"

#### 4. Image alt text / filenames

| File | Line | Issue |
|---|---|---|
| `src/routes/index.tsx` | 243 | `alt="Auto glass technician performing windshield repair in Dallas"` |
| `public/images/hero-technician.png` | — | Filename is location-neutral (good), but city-specific photography in a Houston deploy would be a content liability, not a code issue |

#### 5. Route filenames + auto-generated route tree

| File / path | Issue |
|---|---|
| `src/routes/locations/{dallas,plano,frisco,garland,mesquite,richardson,carrollton,irving,lewisville,mckinney}.tsx` | 11 English location pages with Dallas-city slugs |
| `src/routes/es/locations/{dallas,plano,frisco,garland,mesquite,richardson,carrollton,irving,lewisville,mckinney}.tsx` | 11 Spanish location pages, same Dallas-city slugs |
| `src/routes/learn/windshield-replacement-cost-dallas.tsx` | Slug itself is Dallas-specific |
| `src/routeTree.gen.ts` | Auto-regenerates from route filenames; 36 Dallas references will follow filename changes |
| `src/components/SiteHeader.tsx`, `src/components/SiteFooter.tsx` | Link to `/locations/{slug}` — slugs from `siteConfig.cities` (already Houston), but pages don't exist at those routes, so links 404 |

#### 6. Hardcoded data tables (NOT siteConfig)

| File | Hits | Issue |
|---|---|---|
| `src/data/services.ts` | 28 | Service titles/descriptions reference Dallas + DFW + Dallas-metro cities |
| `src/data/learn.ts` | 14 | Learn-article titles/descriptions reference Dallas/DFW |
| `src/routes/index.tsx` (lines 42–48, `CITY_DESCRIPTIONS`) | — | Hardcoded slug-to-neighborhood map (`dallas: "Uptown, Lakewood, Oak Cliff..."`, `richardson: "Telecom Corridor, UTD area"`, `irving: "Las Colinas, DFW International Airport area"`) |

#### 7. i18n strings

| File | Hits |
|---|---|
| `src/lib/i18n.ts` | 9 (Dallas + DFW in Spanish UI strings) |

#### 8. Phone number — leaks past `siteConfig.phone`

The phone string `(972) 833-8883` is hardcoded as a literal in **72 places**, mostly inside FAQ answers, page meta descriptions, and city-specific service copy. Only 2 build-output sites read it from `siteConfig.phone.display`. Anyone changing the phone today must edit 72 files.

#### 9. Brand name — leaks past `siteConfig.brandName`

`"Dallas Windshield and Auto Glass Pros"` and `"Dallas Auto Glass Pros"` appear hardcoded in **36 places**, mostly inside meta descriptions, OG tags, and JSON-LD `name:` fields that bypass the `siteConfig` constants.

---

## Estimated effort for a real city #2

| Bucket | Hours | Notes |
|---|---|---|
| **Phase 1.5 cleanup** — extract tagline + description to siteConfig; replace 72 hardcoded `(972) 833-8883` literals with `siteConfig.phone.display`; replace 36 hardcoded brand strings with `siteConfig.brandName`/`brandShort`; templatize `public/robots.txt` sitemap URL; pull `CITY_DESCRIPTIONS` map into `siteConfig.cities[].neighborhoods`; pull `src/data/services.ts` + `src/data/learn.ts` titles/descriptions through a template function | **8–12 h** | Mechanical but spread across 75 files. High value: every future clone benefits. |
| **Route file rename + per-city body rewrite** — rename 22 location routes (English + Spanish) to Houston city slugs; rewrite per-city neighborhood/landmark text (Telecom Corridor → Energy Corridor, I-635 → I-610, etc.). Each location page is ~150 lines of city-specific copy. | **15–20 h** | Manual writing per city. Cannot be automated — the whole point of location pages is they read as locally researched. |
| **Hub-page body rewrite** — index.tsx, about.tsx, contact.tsx, locations/index.tsx: rewrite Dallas/DFW/Metroplex references and city lists. ~10 highway names + ~20 neighborhood names to swap. | **3–4 h** | Lots of small edits, each requiring a Houston-equivalent. |
| **Learn-article geo updates** — 11 English + ~10 Spanish learn articles each have 3–6 DFW/Dallas references. Some are climate-specific ("North Texas hail belt") and need Houston equivalents ("Gulf Coast hurricane season", "Houston flood-debris"). | **6–8 h** | Climate/regional substitution is content work, not find-and-replace. |
| **Service-page descriptions** — 18 service pages × 2 locales = 36 files, ~1 hardcoded Dallas/DFW reference each. | **2 h** | Mechanical once Phase 1.5 cleanup is done. |
| **i18n + meta sweep** — Spanish strings in `src/lib/i18n.ts`, page titles, OG descriptions across 50+ pages. | **2–3 h** | |
| **Verification + QA** — `grep -rn Dallas src/` returns zero; build clean; manually walk every page on a Houston deploy preview. | **2 h** | |
| **Total** | **38–51 h** | Realistically a **1–1.5 week** project for one operator. |

---

## Architecture verdict

### Did Phase 1 hold up?

**Partially.** Phase 1 (email + legalEntity + cities + coordinates extracted to `siteConfig`) is correctly scoped and works as designed — schema, header, footer, sitemap, and per-page Service `areaServed` all flip cleanly. But Phase 1 only covered the **structured-data layer**. The **content layer** (body copy, meta descriptions, FAQ answers, route filenames) was never touched and remains 100% hardcoded to Dallas.

### Biggest surprise — what did we get wrong?

**The phone number leak.** Even though `siteConfig.phone.display` exists and is documented as the canonical source, it's only used in **2 build-output locations**. The other **72 places** the phone appears are hardcoded `(972) 833-8883` literals embedded inside meta description strings, FAQ answer bodies, and Service-schema description fields. This is the single highest-impact "Phase 1 oversight" — every operator updating the phone today edits 72 files, and any clone inherits 72 wrong phone numbers.

Same pattern, smaller scale, for `brandName` (36 leaks) and `brandShort` (~10 leaks).

Root cause: the `siteConfig` constants were introduced AFTER the body copy was already written. Phase 1 retroactively centralized the data but never migrated the legacy string literals.

### Recommended next steps before committing to real city #2

1. **Run Phase 1.5: hardcode sweep.** Before picking a city #2, do a mechanical pass:
   - Replace all `(972) 833-8883` with `${siteConfig.phone.display}` in template literals (or `{siteConfig.phone.display}` in JSX).
   - Replace all `"Dallas Windshield and Auto Glass Pros"` and `"Dallas Auto Glass Pros"` with `siteConfig.brandName` / `brandShort`.
   - Extract `tagline` and `description` from `siteConfig` consumers (they currently still say "Dallas-Fort Worth" / "DFW"). Add them to the per-market change list.
   - Templatize `public/robots.txt` (or generate at build time from `siteConfig.domain`).
   - **Target:** `grep -rn "(972) 833-8883" src/` returns zero. `grep -rn "Dallas Windshield" src/` returns zero outside `siteConfig`.
   - **Estimated:** 4–6 hours.

2. **Decide on the body-copy strategy.** The 75 files containing "Dallas" are not a config problem — they're per-market content. Two options:
   - **(a) Markdown-driven content:** Move per-page body copy out of `.tsx` files and into per-market `content/{slug}.md` files. New market = new content folder. Code stays one tree.
   - **(b) Fork per market:** Keep code per-market. New city = `git checkout -b market-houston`, do the manual rewrite, deploy as separate site. No code-sharing, but no abstractions to maintain either.
   - For a single-operator solo business at the stop-gap-revenue stage, **option (b) is faster to ship.** Option (a) is right if/when there are 5+ markets to maintain in parallel.

3. **DO NOT pick a real city #2 yet.** A Houston clone built today against this codebase would ship with 387 Dallas references in the source and 72 wrong phone numbers in the build. That's a brand liability, not a working second market. Phase 1.5 cleanup must land first.

4. **Future Phase 2 work** (only after a real city #2 is committed to): generalize `CITY_DESCRIPTIONS`, `src/data/services.ts`, `src/data/learn.ts`, and the per-city location page templates so a new market reads from a single content config rather than copy-edits per file.
