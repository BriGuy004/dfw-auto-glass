import { siteConfig } from "@/config/site";
import type { Locale } from "@/lib/i18n";

// Append the brand suffix only when the result still fits Google's ~60-char
// SERP cap. Long descriptive titles (service/learn pages) already carry
// "Dallas"/service context, so they stand alone rather than getting the
// brand truncated mid-phrase.
function buildTitle(title: string): string {
  const suffix = ` | ${siteConfig.brandShort}`;
  return title.length + suffix.length <= 60 ? `${title}${suffix}` : title;
}

interface SeoProps {
  title?: string;
  description?: string;
  canonical?: string;
  ogImage?: string;
  noindex?: boolean;
  schema?: object[];
  // Optional locale override. If omitted, inferred from canonical
  // (canonical starting with /es is treated as Spanish).
  locale?: Locale;
  // When true, suppress hreflang alternates (e.g. pages without translations).
  noAlternates?: boolean;
}

function inferLocale(canonical: string): Locale {
  return canonical === "/es" || canonical.startsWith("/es/") ? "es" : "en";
}

function altPathsFor(canonical: string): { en: string; es: string } {
  const isEs = canonical === "/es" || canonical.startsWith("/es/");
  if (isEs) {
    const stripped = canonical.replace(/^\/es/, "");
    const enPath = stripped === "" ? "/" : stripped;
    return { en: enPath, es: canonical };
  }
  const esPath = canonical === "/" ? "/es" : `/es${canonical}`;
  return { en: canonical, es: esPath };
}

export function buildSeo({
  title,
  description,
  canonical,
  ogImage,
  noindex,
  schema,
  locale,
  noAlternates,
}: SeoProps = {}) {
  const canonicalPath = canonical ?? "/";
  const resolvedLocale: Locale = locale ?? inferLocale(canonicalPath);
  const ogLocale = resolvedLocale === "es" ? "es_MX" : "en_US";

  const fullTitle = title
    ? buildTitle(title)
    : `${siteConfig.brandShort} | ${siteConfig.tagline}`;

  const desc = description ?? siteConfig.description;
  const canonicalUrl = `${siteConfig.domain}${canonicalPath}`;
  const image = `${siteConfig.domain}${ogImage ?? siteConfig.ogImage}`;

  const alts = altPathsFor(canonicalPath);
  const enUrl = `${siteConfig.domain}${alts.en}`;
  const esUrl = `${siteConfig.domain}${alts.es}`;

  const links: Array<Record<string, string>> = [
    { rel: "canonical", href: canonicalUrl },
  ];
  if (!noAlternates) {
    // hrefLang (camelCase) is the React prop name; renders as the `hreflang`
    // HTML attribute. Using the lowercase form here triggers a React warning.
    links.push(
      { rel: "alternate", hrefLang: "en", href: enUrl },
      { rel: "alternate", hrefLang: "es-MX", href: esUrl },
      { rel: "alternate", hrefLang: "x-default", href: enUrl },
    );
  }

  return {
    meta: [
      { title: fullTitle },
      { name: "description", content: desc },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "theme-color", content: "#1e40af" },
      noindex
        ? { name: "robots", content: "noindex, nofollow" }
        : { name: "robots", content: "index, follow" },

      // Open Graph
      { property: "og:type", content: "website" },
      { property: "og:locale", content: ogLocale },
      { property: "og:site_name", content: siteConfig.brandShort },
      { property: "og:title", content: fullTitle },
      { property: "og:description", content: desc },
      { property: "og:url", content: canonicalUrl },
      { property: "og:image", content: image },

      // Twitter
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: fullTitle },
      { name: "twitter:description", content: desc },
      { name: "twitter:image", content: image },
    ],
    links,
    scripts: (schema ?? []).map((s) => ({
      type: "application/ld+json",
      children: JSON.stringify(s),
    })),
  };
}
