import { createFileRoute } from "@tanstack/react-router";
import { buildSeo } from "@/lib/seo";
import { siteConfig } from "@/config/site";
import {
  buildBreadcrumbListSchema,
  buildFAQPageSchema,
} from "@/lib/schema";
import { LocationPage } from "@/components/LocationPage";
import { lewisvilleCity, lewisvilleFaqs } from "@/content/cities/lewisville";

const ENTRY = siteConfig.cities.find((c) => c.slug === "lewisville")!;

const DESCRIPTION = `Mobile auto glass service in Lewisville, TX — Old Town Lewisville, Lakeside, Vista Ridge, Castle Hills. Windshield replacement and repair at your home or office. Call or text ${siteConfig.phone.display}.`;

export const Route = createFileRoute("/locations/lewisville")({
  component: LewisvilleRoute,
  head: () =>
    buildSeo({
      title: "Windshield Replacement in Lewisville, TX",
      description: DESCRIPTION,
      canonical: "/locations/lewisville",
      noindex: ENTRY.placeholder ?? false,
      schema: [
        buildBreadcrumbListSchema({
          items: [
            { name: "Home", url: "/", position: 1 },
            { name: "Service Areas", url: "/locations", position: 2 },
            { name: "Lewisville", url: "/locations/lewisville", position: 3 },
          ],
        }),
        buildFAQPageSchema({ faqs: lewisvilleFaqs }),
      ],
    }),
});

function LewisvilleRoute() {
  return <LocationPage {...lewisvilleCity} />;
}
