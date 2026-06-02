import { siteConfig } from "@/config/site";
import { visibleServices } from "@/data/services";
import { learnArticles } from "@/data/learn";

interface SitemapEntry {
  path: string;
  priority: number;
  changefreq: "weekly" | "monthly";
}

function escapeXml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

// English path -> Spanish equivalent. "/" maps to "/es", everything else
// gets the "/es" prefix.
function esEquivalent(path: string): string {
  return path === "/" ? "/es" : `/es${path}`;
}

export function buildSitemapXml(): string {
  const lastmod = new Date().toISOString().split("T")[0];
  const entries: SitemapEntry[] = [
    { path: "/", priority: 1.0, changefreq: "weekly" },
    { path: "/services", priority: 0.8, changefreq: "weekly" },
    { path: "/locations", priority: 0.8, changefreq: "weekly" },
    { path: "/learn", priority: 0.8, changefreq: "weekly" },
    { path: "/about", priority: 0.8, changefreq: "weekly" },
    { path: "/contact", priority: 0.8, changefreq: "weekly" },
    ...visibleServices.map((s) => ({
      path: `/services/${s.slug}`,
      priority: 0.7,
      changefreq: "monthly" as const,
    })),
    ...siteConfig.cities.map((c) => ({
      path: `/locations/${c.slug}`,
      priority: 0.7,
      changefreq: "monthly" as const,
    })),
    // Placeholder articles are noindexed until written — keep them out of the
    // sitemap so it never advertises a noindex URL.
    ...learnArticles
      .filter((a) => !a.placeholder)
      .map((a) => ({
        path: `/learn/${a.slug}`,
        priority: 0.6,
        changefreq: "monthly" as const,
      })),
  ];

  // Each English entry becomes two <url> blocks (English + Spanish) with
  // mutual xhtml:link hreflang alternates so Google can pair them.
  const blocks = entries.flatMap((e) => {
    const enPath = e.path;
    const esPath = esEquivalent(e.path);
    const enUrl = `${siteConfig.domain}${enPath}`;
    const esUrl = `${siteConfig.domain}${esPath}`;

    const altLinks = `    <xhtml:link rel="alternate" hreflang="en" href="${escapeXml(enUrl)}"/>
    <xhtml:link rel="alternate" hreflang="es-MX" href="${escapeXml(esUrl)}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${escapeXml(enUrl)}"/>`;

    const enBlock = `  <url>
    <loc>${escapeXml(enUrl)}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${e.changefreq}</changefreq>
    <priority>${e.priority.toFixed(1)}</priority>
${altLinks}
  </url>`;

    const esBlock = `  <url>
    <loc>${escapeXml(esUrl)}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${e.changefreq}</changefreq>
    <priority>${e.priority.toFixed(1)}</priority>
${altLinks}
  </url>`;

    return [enBlock, esBlock];
  });

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${blocks.join("\n")}
</urlset>
`;
}
