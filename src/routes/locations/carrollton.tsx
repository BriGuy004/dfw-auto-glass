import { createFileRoute } from "@tanstack/react-router";
import { buildSeo } from "@/lib/seo";
import { siteConfig } from "@/config/site";
import {
  buildBreadcrumbListSchema,
  buildFAQPageSchema,
} from "@/lib/schema";
import { LocationPage } from "@/components/LocationPage";
import { carrolltonCity, carrolltonFaqs } from "@/content/cities/carrollton";

const ENTRY = siteConfig.cities.find((c) => c.slug === "carrollton")!;

const DESCRIPTION = `Mobile auto glass service in Carrollton, TX — Old Downtown Carrollton, Hebron, Trinity Mills, Indian Creek. Windshield replacement and repair at your home or office. Call or text ${siteConfig.phone.display}.`;

export const Route = createFileRoute("/locations/carrollton")({
  component: CarrolltonRoute,
  head: () =>
    buildSeo({
      title: "Windshield Replacement in Carrollton, TX",
      description: DESCRIPTION,
      canonical: "/locations/carrollton",
      noindex: ENTRY.placeholder ?? false,
      schema: [
        buildBreadcrumbListSchema({
          items: [
            { name: "Home", url: "/", position: 1 },
            { name: "Service Areas", url: "/locations", position: 2 },
            { name: "Carrollton", url: "/locations/carrollton", position: 3 },
          ],
        }),
        buildFAQPageSchema({ faqs: carrolltonFaqs }),
      ],
    }),
});

function CarrolltonRoute() {
  return <LocationPage {...carrolltonCity} />;
}
