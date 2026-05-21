# Clone-Readiness Audit — dfw-auto-glass

**Date:** 2026-05-20
**Goal:** Identify every hardcoded string that would block a clean fork to (a) a different city/same industry, or (b) a different industry entirely.
**Method:** `grep -rnI` across `src/` and `public/` (excluding `node_modules`, `dist`, `.git`, `.tanstack`, auto-generated `routeTree.gen.ts`). Read-only.
**Scope:** 130 source files (`*.ts`, `*.tsx`, `*.html`, `*.txt`, `*.json`, `*.css`), of which ~97 contain at least one flagged string.

## Executive summary

- **Total flagged matches (deduped across categories): ~3,500.** Industry terms alone (`windshield` + `auto glass` + `ADAS` + service slugs) account for ~2,600.
- **Files touched: 97 distinct source files** (excluding `routeTree.gen.ts`).
- **Existing centralization:** `src/config/site.ts` already holds brand name, domain, phone, city list, schema business type, OG image, and locale — a solid foundation. The two missing centralization gaps are **email** (`info@windshieldprosdallas.com`) and **operating entity** (`Jumpstart`).
- **Most-touched files (excluding `routeTree.gen.ts`, which is generated):**

  | Rank | File | Hardcoded matches |
  |---:|---|---:|
  | 1 | `src/routes/es/index.tsx` | 38 |
  | 2 | `src/routes/index.tsx` | 34 |
  | 3 | `src/routes/locations/plano.tsx` | 34 |
  | 4 | `src/routes/locations/dallas.tsx` | 32 |
  | 5 | `src/routes/locations/mesquite.tsx` | 32 |
  | 6 | `src/data/services.ts` | 32 |
  | 7 | `src/routes/locations/mckinney.tsx` | 31 |
  | 8 | `src/routes/locations/lewisville.tsx` | 31 |
  | 9 | `src/routes/locations/irving.tsx` | 31 |
  | 10 | `src/routes/locations/garland.tsx` / `frisco.tsx` / `carrollton.tsx` | 31 each |

  (The 10 location pages contribute ~310 matches; the 11 service pages and 16 learn articles roughly double that.)

- **Refactor complexity:**
  - **Geo clone (Dallas → e.g. Phoenix, same industry): L.** Mechanical name swaps are easy, but each location page has 30–50 lines of **unique landmark/freeway/neighborhood prose** that has to be rewritten by hand. The Spanish mirror under `/es/` doubles every change.
  - **Industry clone (auto glass → e.g. roofing): XL.** Essentially a rewrite. Service slugs, FAQ banks, learn articles, schema type, and copy across 80+ files all bake "windshield/auto glass" into the URL space and the H1s. Easier to start from a blank template than to find-and-replace.

---

## By category

### A. Brand identity — 65 matches, 5 distinct files

- `"Dallas Windshield and Auto Glass Pros"` — 34 matches
- `"Dallas Auto Glass Pros"` — 3 matches
- `windshieldprosdallas.com` (as brand label, not URL) — 28 matches

**Top files:**
1. `src/routes/privacy.tsx` (10 — heavy use of domain + brand name in legal copy)
2. `src/routes/es/privacy.tsx` (10)
3. `src/routes/terms.tsx` (6)
4. `src/routes/es/terms.tsx` (6)
5. `src/routes/about.tsx` / `src/routes/es/about.tsx` (3 each)

**Samples:**
- `src/routes/terms.tsx:10` — `"Terms of service for Dallas Windshield and Auto Glass Pros — lead generation Service operated by Jumpstart in Dallas-Fort Worth."`
- `src/routes/locations/dallas.tsx:142` — `"…Dallas Windshield and Auto Glass Pros is a lead-routing service…"`
- `src/lib/i18n.ts:` (footer_disclosure) — `"Operated by Jumpstart. Dallas Windshield and Auto Glass Pros shares information…"`

**Recommendation:** Already mostly served by `siteConfig.brandName` / `brandShort`. Remaining literal occurrences are inside long-form legal/about prose — refactor to interpolate `siteConfig.brandName` instead of literal string.

---

### B. Geography — metro — 869 matches

- `Dallas` (standalone, word-boundary) — 359
- `Dallas-Fort Worth` / `DFW` — 235
- `Texas` / `TX` (word-boundary) — 434
- `Dallas Metroplex` — 11
- `DFW International Airport` — 2
- Texas-specific highways — 128
- Weather refs (hail/heat) — 54

**Top files for Texas highway refs:**
1. `src/routes/locations/garland.tsx` (8) — references LBJ, US-75, I-30
2. `src/routes/locations/dallas.tsx` (8)
3. `src/routes/locations/carrollton.tsx` (8)
4. `src/routes/locations/richardson.tsx` (7)
5. `src/routes/locations/plano.tsx` (6) — Dallas North Tollway, Sam Rayburn (SH-121), US-75, PGBT

**Samples:**
- `src/routes/locations/plano.tsx:33-36` — array of named freeways
- `src/routes/locations/mesquite.tsx:208` — full paragraph on I-635/I-30/US-80 freight patterns
- `src/routes/locations/irving.tsx:210` — paragraph including SH-114, DFW Airport construction

**Recommendation:**
- `Dallas`, `DFW`, `Dallas Metroplex` → `market.ts` (single source: `marketShort`, `marketLong`, `marketRegion`).
- Highway and weather references → **per-city markdown** (one `docs/content/cities/<slug>.md` per location). The current per-page prose in each `src/routes/locations/<slug>.tsx` should source landmark/highway/weather data from a frontmatter block or named export.
- `Texas` (legal venue) → `market.ts` `legalState`. (See category E.)

---

### C. Geography — satellite cities — 410 matches

City names (Plano, Frisco, McKinney, Carrollton, Garland, Irving, Lewisville, Mesquite, Richardson) appear 410 times across `src/`. The list itself is centralized in `src/config/site.ts:cities[]` and `src/data/cities.ts`, but **the per-city body content lives inline inside each route**:

- 10 `src/routes/locations/<city>.tsx` files, ~250 lines each, with ~30 of those lines being city-unique (zip codes inlined again, named neighborhoods, named landmarks, named freeway intersections, named seasonal patterns).
- 10 `src/routes/es/locations/<city>.tsx` mirrors with translated versions of the same.

**Samples — uniquely-named content per city:**
- `src/routes/locations/plano.tsx:24` — `"Legacy West"`, `109` — `"Toyota HQ corporate parking"`
- `src/routes/locations/mesquite.tsx:25` — `"Town East"`, `108` — `"Town East Mall, the Mesquite Championship Rodeo, the Mesquite Arts Center"`
- `src/routes/locations/irving.tsx:24-25` — `"Las Colinas"`, `"Valley Ranch"`, `108` — `"Toyota Music Factory"`

**Lat/lng coords** — 4 matches, all in `src/lib/schema.ts:19-27` (Dallas 32.7767, -96.7970). Used for `LocalBusiness` `geo` and `GeoCircle.geoMidpoint`. **Not in `site.ts`.** Hardcoded.

**Recommendation:**
- Keep slug+name in `market.ts:cities[]`.
- Move the per-city body content (zip codes, neighborhoods, landmarks, freeways, FAQs, weather paragraphs) into `docs/content/cities/<slug>.md` files with frontmatter. The route files become thin shells that import the markdown.
- Move lat/lng to `market.ts:center` (and a per-city `cities[].coord`).
- The `/es/locations/<slug>.tsx` mirrors need a parallel `<slug>.es.md` (or a `locales` block in one combined file).

---

### D. Contact — 101 matches

- Phone display `(972) 833-8883` — 73 (e.g. 3 per location page × 11 location pages + service pages + chrome)
- Phone tel format `+19728338883` — 1 (in `src/config/site.ts:16`)
- Phone bare `9728338883` — 1
- Email `info@windshieldprosdallas.com` — 18
- Domain in URLs `https://windshieldprosdallas.com` — 10

**Top files for phone display (3 each):** every `src/routes/locations/<city>.tsx` and its `/es/` mirror — phone is interpolated three times per page.

**Email samples:**
- `src/routes/terms.tsx:212` — `href="mailto:info@windshieldprosdallas.com"`
- `src/routes/privacy.tsx:207` — same
- `src/components/SiteFooter.tsx` — 2 hits

**Domain in URLs:**
- `src/lib/seo.ts:59` — uses `siteConfig.domain` (good)
- `src/lib/sitemap.ts:58` — uses `siteConfig.domain` (good)
- `public/robots.txt:5` — **hardcoded** with a `# Update this URL when cloning template` comment

**Recommendation:**
- Phone is already in `site.ts`. The 73 literal occurrences should be refactored to use `siteConfig.phone.display` rather than the literal `(972) 833-8883`. Many already do (e.g. the location-page `{PHONE}` interpolation pattern is visible in samples) — audit which ones still don't.
- **Add `email: 'info@…'` to `site.ts`** and refactor the 18 literal email occurrences.
- `public/robots.txt` cannot easily reference `siteConfig` (it's a static file). Document a build-step substitution or generate `robots.txt` from a template at build time.

---

### E. Legal / jurisdiction — 32 matches

- `Jumpstart` (operating entity) — 18 across 5 files (`src/lib/i18n.ts`, `src/routes/privacy.tsx`, `src/routes/terms.tsx`, plus `/es/` mirrors)
- `State of Texas` / `Texas state` / `Texas law` — 10
- `Dallas County` — 2 (in `terms.tsx:166` for legal venue, and `mesquite.tsx:211` for a hail paragraph)
- `TDPSA` / `Texas Data Privacy and Security Act` — 2 (both in `privacy.tsx` + `/es/` mirror)

**Samples:**
- `src/routes/terms.tsx:166` — `"…governed by the laws of the State of Texas… brought exclusively in the state or federal courts located in Dallas County, Texas."`
- `src/routes/privacy.tsx:230` — `"Texas residents have additional rights under the Texas Data Privacy and Security Act (TDPSA), effective July 2024."`
- `src/lib/i18n.ts:` (footer_disclosure) — `"Operated by Jumpstart. Dallas Windshield and Auto Glass Pros shares information…"`

**Recommendation:**
- **Add to `market.ts`:** `legalEntity: 'Jumpstart'`, `legalState: 'Texas'`, `legalCounty: 'Dallas County'`, `legalVenue: 'state or federal courts located in Dallas County, Texas'`.
- TDPSA-vs-CCPA section in privacy needs to be **per-state** when cloning. Recommend a `legal.privacyLaws` array in `market.ts` that the privacy page maps over.
- Don't try to make the privacy/terms long-form copy fully templatable — it'll fight you. Leave the body as per-clone markdown sourced from `docs/content/legal/privacy.md` and `terms.md`.

---

### F. Industry — auto glass — 2,302 matches

- `auto glass` / `auto-glass` — 387
- `windshield` / `windshields` — 1,123
- `ADAS` / `Advanced Driver Assistance` — 234
- `back window` / `side window` / `rear window` — 108
- `sunroof` — 111
- `stone chip` / `rock chip` / `crack repair` — 85
- `OEM` / `aftermarket` — 103
- `mobile service` / `in-shop` — 161
- Schema.org `AutoRepair` — 1 (in `site.ts:35`, used by `schema.ts`)

**Top files (`windshield` only, excluding `routeTree.gen.ts`):**
1. `src/data/learn.ts` (48)
2. `src/routes/services/windshield-replacement.tsx` (31)
3. `src/routes/index.tsx` (27)
4. `src/routes/services/windshield-repair.tsx` (24)
5. `src/routes/learn/texas-windshield-laws.tsx` (24)

**Recommendation:**
- Schema type centralizes cleanly (`site.ts:business.type` → `industry.ts:schemaType`).
- Vocabulary (windshield, ADAS, OEM/aftermarket) — **do not try to templatize.** These are baked into URL slugs, H1s, FAQ banks, learn articles, and Spanish translations. For an industry clone, treat the entire `src/routes/services/`, `src/routes/learn/`, and the locations-page body copy as throwaway and start fresh from a `services.json` + new content set.
- An `industry.ts` file is still useful for top-level metadata: `verticalNoun: 'auto glass'`, `verticalNounEs: 'vidrio automotriz'`, `mainPainPointShort: 'cracked windshield'`. Used to interpolate top-of-page H1s and meta descriptions on shared chrome.

---

### G. Industry — services — 852 matches across 11 routes + data + nav

Service slugs: `windshield-replacement`, `windshield-repair`, `back-window-replacement`, `side-window-replacement`, `adas-calibration`, `mobile-auto-glass`, `same-day-service`, `sunroof-glass-repair`, `classic-car-glass`, `commercial-fleet-glass`.

**Top files (excluding `routeTree.gen.ts:312`):**
1. `src/components/SiteHeader.tsx` (14 — nav links)
2. `src/routes/services/windshield-replacement.tsx` (8)
3. `src/routes/services/adas-calibration.tsx` (8)
4. `src/routes/index.tsx` (8 — homepage service grid)
5. `src/routes/es/services/windshield-replacement.tsx` (8)
6. `src/routes/es/index.tsx` (8)

**Service data shape** in `src/data/services.ts` is good — has `slug`, `name`, `shortName`, `h1`, `title`, `description`, `excerpt`, `placeholder`, `hidden`. But the route files themselves (`src/routes/services/<slug>.tsx`) hold the actual page body inline — long-form prose, FAQs, schema calls.

**Recommendation:**
- Service slugs **define the URL space** — they're a public contract with Google. For a geo clone (same industry), leave them alone. For an industry clone, the slugs get rewritten anyway.
- Per-service body copy should move to `docs/content/services/<slug>.md` (frontmatter for title/h1/description, body for prose + FAQs), with the `.tsx` route file becoming a renderer. This was the pattern needed for cities (category C) and is the same pattern here.
- Nav lists (`SiteHeader.tsx`, `SiteFooter.tsx`) should iterate over `services.filter(s => !s.hidden && !s.placeholder)` rather than hardcoding the slug list.

---

### H. Localization — 788 matches

- `es-MX` / `es_MX` (locale strings) — 4 explicit
- `Metroplex de Dallas` (Spanish brand phrase) — 11 (across `/es/` route bodies + `i18n.ts:T.es.footer_*`)
- `hreflang` — 11 (correctly centralized in `src/lib/sitemap.ts` and `src/lib/seo.ts`)
- `/es/` prefix in route paths — 750 (`/es/foo` literals across components and links)

**Samples:**
- `src/routes/__root.tsx:107` — `const htmlLang = locale === "es" ? "es-MX" : "en";`
- `src/lib/seo.ts:52` — `const ogLocale = resolvedLocale === "es" ? "es_MX" : "en_US";`
- `src/lib/i18n.ts:` (T.es) — `footer_brand_tagline: "Servicio móvil de vidrio automotriz el mismo día en todo el Metroplex de Dallas"`

**Spanish dialect risk:** `es-MX` is hardcoded as the Spanish variant. A clone targeting Miami (Cuban/Spanish dialect closer to `es-US` or `es-419`) or Los Angeles (mixed Mexican/Central American) might want a different `hreflang`. Worth a single config field.

**Recommendation:**
- `es-MX` / `es_MX` → `market.ts:spanishVariant` and `market.ts:ogLocaleEs`.
- `Metroplex de Dallas` should derive from `market.ts:marketLongEs` (a Spanish variant of `marketLong`).
- The `/es/` URL prefix is a hard convention — fine to leave as a literal, since changing it would break too many internal links. Treat it as part of the framework, not configuration.
- The 43 `/es/*` route files double every per-page change. **For a non-Spanish clone, delete the `/es/` tree entirely** and remove the locale toggle. This is a 5-minute prune, not a refactor.

---

## Proposed config schema

Two new files plus per-content directories. Keep `site.ts` for now and gradually migrate fields into the more granular files.

### `src/config/market.ts` (geo + brand + legal — changes per geo clone)

```ts
export const market = {
  // Brand
  brandName: 'Dallas Windshield and Auto Glass Pros',
  brandShort: 'Dallas Auto Glass Pros',
  domain: 'https://windshieldprosdallas.com',
  ogImage: '/og-default.png',

  // Contact
  phone: { display: '(972) 833-8883', tel: '+19728338883' },
  email: 'info@windshieldprosdallas.com',

  // Geography
  marketShort: 'Dallas',            // "in Dallas"
  marketLong: 'Dallas-Fort Worth',  // "across Dallas-Fort Worth"
  marketRegion: 'Dallas Metroplex', // "the Dallas Metroplex"
  marketLongEs: 'Metroplex de Dallas',
  center: { lat: 32.7767, lng: -96.7970, radiusMeters: 50000 },
  cities: [
    { slug: 'dallas', name: 'Dallas', coord: { lat: 32.7767, lng: -96.7970 } },
    // …10 cities
  ],

  // Locale
  locale: 'en_US',
  spanishVariant: 'es-MX',
  ogLocaleEs: 'es_MX',
  bilingual: true,                  // false → prune /es/ tree

  // Legal
  legalEntity: 'Jumpstart',
  legalState: 'Texas',
  legalCounty: 'Dallas County',
  legalVenue: 'state or federal courts located in Dallas County, Texas',
  privacyLaws: [
    { code: 'TDPSA', name: 'Texas Data Privacy and Security Act', effective: 'July 2024' },
    // California always applies via CCPA/CPRA — keep cross-state
  ],

  // Schema
  schemaType: 'AutoRepair',
  priceRange: '$$',
  openingHours: 'Mo-Sa 07:00-21:00, Su 09:00-19:00',
} as const;
```

### `src/config/industry.ts` (vertical — changes per industry clone)

```ts
export const industry = {
  vertical: 'auto-glass',
  verticalNoun: 'auto glass',
  verticalNounEs: 'vidrio automotriz',
  mainPainPoint: 'cracked windshield',
  schemaType: 'AutoRepair', // duplicates market.ts; pick one home
  services: [
    // moved from src/data/services.ts (keeps shape)
  ],
  learnArticles: [
    // moved from src/data/learn.ts
  ],
  // Default FAQ bank + glossary used as fallback content for thin city pages
} as const;
```

### `docs/content/cities/<slug>.md` (per-city — changes per location)

Frontmatter with zip codes, neighborhoods, freeways, weather. Body with the unique landmark/intersection prose currently inlined in each `src/routes/locations/<city>.tsx`. Optional `<slug>.es.md` for the Spanish mirror.

### `docs/content/services/<slug>.md` (per-service)

Same pattern — frontmatter for metadata, body for the long-form prose currently in each `src/routes/services/<slug>.tsx`.

---

## Migration phases (recommended order)

### Phase 1 — Lift-and-shift (1 day, low risk, highest ROI)

The cheap wins that unlock everything else.

1. Add `email` to `siteConfig`; refactor 18 literal email occurrences.
2. Add `legalEntity`, `legalState`, `legalCounty`, `legalVenue` to `siteConfig`; refactor privacy/terms long-form to interpolate them. **Test:** privacy and terms pages still render unchanged.
3. Move lat/lng from `src/lib/schema.ts:19-27` into `siteConfig.center`. **Test:** `LocalBusiness` schema still validates in Rich Results Tester.
4. Delete `public/robots.txt`; generate it from a build-time template that reads `siteConfig.domain`.
5. Audit the 73 `(972) 833-8883` literal phone occurrences — confirm they all interpolate `siteConfig.phone.display`, replace any stragglers.

**At end of Phase 1, a same-industry geo clone is just:** edit `site.ts` + delete/replace per-city markdown (which doesn't exist yet — that's Phase 2). You still have to hand-edit each `locations/<city>.tsx` for body content, but everything else is config.

### Phase 2 — Extract city + service content to markdown (3–5 days, medium risk)

The expensive but high-payoff one. Each location and service page becomes a thin renderer + a markdown content file.

1. Define content schema (frontmatter fields) for `cities/<slug>.md` and `services/<slug>.md`. Mirror the inline arrays currently in each `.tsx` file.
2. Migrate **one** city (Plano is the cleanest reference) and one service (`windshield-replacement`) end to end. Verify rendered HTML diff is zero against the existing route. **Test:** Lighthouse score unchanged.
3. Roll out to remaining 9 cities and 10 services.
4. Add a `cities/<slug>.es.md` parallel for the Spanish mirrors (or store both locales in one file under a `locales:` key).

**Risk:** The `buildFAQPageSchema` and `buildServiceSchema` calls inside each route file consume the page's FAQ data. Moving FAQs to frontmatter means the schema builder needs to receive frontmatter-derived data. Solvable but worth a careful pass — schema is a meaningful SEO surface.

**Risk:** The `/es/` mirror routes import the same `src/data/services.ts` and `src/data/learn.ts`, but page bodies are translated. Keep both `.md` and `.es.md` files or a single file with locale subkeys — but don't fork the schema field set.

### Phase 3 — Split `site.ts` into `market.ts` + `industry.ts` (half day, low risk)

Once Phase 1 + 2 are done, the split is mechanical. Two new files, re-export from `site.ts` for backwards compat, then progressively migrate imports.

### Phase 4 — Generator / CLI for new clones (optional)

Once the content is markdown and config is centralized, a `pnpm clone <new-domain>` script that scaffolds a fresh repo with empty content/ folders and a stub `market.ts` becomes a 100-line script. Defer until you actually have 2+ clones in production.

---

## Surprises / anomalies

1. **`src/data/cities.ts` exists but is partially redundant.** `siteConfig.cities` has `{slug, name}`, while `src/data/cities.ts:CityData` has `{slug, name, fullName, zipCodes[], population, excerpt, placeholder}`. The two should merge. Currently downstream code chooses one or the other inconsistently.

2. **The `placeholder: false` field on every city and service** suggests there's a pattern for stub pages — but every entry is `false`. Either dead code or a feature that never shipped. Worth a 30-second decision: keep as documented intent, or delete.

3. **`hidden: true` flag on 3 services** (sunroof, classic car, commercial fleet) hides them from nav but ships the routes. That's a real and useful pattern — preserve it through any refactor.

4. **`src/routes/locations/dallas.tsx:142` self-describes the business as a "lead-routing service"** while `src/routes/about.tsx` and the Schema.org `AutoRepair` type imply a direct provider. The legal-vs-marketing distinction is real (Jumpstart routes leads, partner shops do the work), but the schema type may be slightly off. `AutoRepair` is a `LocalBusiness` subtype that implies direct service provision; a more honest type is `Service` provided by `Organization` with `providerMobility`. **Worth a separate decision before cloning** — getting this right once is easier than fixing it 5 times across clones.

5. **`+19728338883` appears once but `9728338883` (bare) also appears once.** Inconsistent format outside `site.ts`. Possible legacy reference — worth a `grep -n` pass and standardization on `siteConfig.phone.tel`.

6. **`src/lib/i18n.ts` has the footer disclosure literal in two languages**, including the brand name and operating entity inline. Both the English and Spanish footers reference `"Jumpstart"` and `"Dallas Windshield and Auto Glass Pros"` — a clone has to update two hardcoded strings inside i18n.ts plus all the long-form copy. Interpolation here would require either a template-string approach (`t(locale, key, vars)`) or migrating the disclosure to its own component.

7. **No CMS, no JSON content source.** All content is `.tsx` source. This makes Phase 2 the unavoidable bridge to true clonability — you cannot ship a clone without engineering involvement until content moves to markdown (or DB/CMS).

8. **`/es/` tree mirrors `/` 1:1 (43 files).** Every page is duplicated. This is fine for two locales but starts to bite at three. If `bilingual: false`, you should be able to delete the entire `/es/` tree without touching any English page — that's a useful test of how independent the trees actually are.

---

*Raw grep output not committed. Methodology: `grep -rnI --include='*.ts' --include='*.tsx' --include='*.html' --include='*.txt' --include='*.json' --include='*.css' --exclude-dir={node_modules,dist,.git,.tanstack}` for each category, with `cut -d: -f1 | sort | uniq -c | sort -rn` for file-hotspot aggregation.*
