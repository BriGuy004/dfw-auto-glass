import { createFileRoute } from "@tanstack/react-router";
import { buildSeo } from "@/lib/seo";
import { siteConfig } from "@/config/site";
import {
  buildBreadcrumbListSchema,
  buildFAQPageSchema,
} from "@/lib/schema";
import { LocationPage } from "@/components/LocationPage";
import { garlandCity, garlandFaqs } from "@/content/cities/garland";

const ENTRY = siteConfig.cities.find((c) => c.slug === "garland")!;

const DESCRIPTION = `Mobile auto glass service in Garland, TX — Firewheel, Downtown Garland, Lake Ray Hubbard area, Duck Creek. Windshield replacement and repair at your home or office. Call or text ${siteConfig.phone.display}.`;

export const Route = createFileRoute("/locations/garland")({
  component: GarlandRoute,
  head: () =>
    buildSeo({
      title: "Windshield Replacement in Garland, TX",
      description: DESCRIPTION,
      canonical: "/locations/garland",
      noindex: ENTRY.placeholder ?? false,
      schema: [
        buildBreadcrumbListSchema({
          items: [
            { name: "Home", url: "/", position: 1 },
            { name: "Service Areas", url: "/locations", position: 2 },
            { name: "Garland", url: "/locations/garland", position: 3 },
          ],
        }),
        buildFAQPageSchema({ faqs: garlandFaqs }),
      ],
    }),
});

function GarlandRoute() {
  return <LocationPage {...garlandCity} />;
}
