import { createFileRoute, notFound } from "@tanstack/react-router";
import { buildSeo } from "@/lib/seo";
import { siteConfig } from "@/config/site";
import {
  buildBreadcrumbListSchema,
  buildFAQPageSchema,
} from "@/lib/schema";
import { LocationPage } from "@/components/LocationPage";
import { getCityEntry } from "@/content/cities";

export const Route = createFileRoute("/locations/$slug")({
  component: CityRoute,
  head: ({ params }) => {
    const entry = getCityEntry(params.slug);
    const configEntry = siteConfig.cities.find((c) => c.slug === params.slug);

    if (!entry || !configEntry) {
      // Unknown slug — minimal noindex head; the component throws notFound()
      // so the router renders the 404 UI instead of this page's chrome.
      return buildSeo({
        canonical: `/locations/${params.slug}`,
        noindex: true,
      });
    }

    const city = entry.data;
    return buildSeo({
      title: `Windshield Replacement in ${city.name}, TX`,
      description: city.metaDescription,
      canonical: `/locations/${city.slug}`,
      noindex: configEntry.placeholder ?? false,
      schema: [
        buildBreadcrumbListSchema({
          items: [
            { name: "Home", url: "/", position: 1 },
            { name: "Service Areas", url: "/locations", position: 2 },
            { name: city.name, url: `/locations/${city.slug}`, position: 3 },
          ],
        }),
        buildFAQPageSchema({ faqs: entry.faqs }),
      ],
    });
  },
});

function CityRoute() {
  const { slug } = Route.useParams();
  const entry = getCityEntry(slug);
  if (!entry) {
    throw notFound();
  }
  return <LocationPage {...entry.data} />;
}
