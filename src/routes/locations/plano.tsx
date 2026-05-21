import { createFileRoute } from "@tanstack/react-router";
import { buildSeo } from "@/lib/seo";
import { siteConfig } from "@/config/site";
import {
  buildBreadcrumbListSchema,
  buildFAQPageSchema,
} from "@/lib/schema";
import { LocationPage } from "@/components/LocationPage";
import { planoCity, planoFaqs } from "@/content/cities/plano";

const ENTRY = siteConfig.cities.find((c) => c.slug === "plano")!;

const DESCRIPTION = `Mobile auto glass service in Plano, TX — Legacy West, Willow Bend, West Plano, Russwood Acres. Windshield replacement and repair at your home or office. Call or text ${siteConfig.phone.display}.`;

export const Route = createFileRoute("/locations/plano")({
  component: PlanoRoute,
  head: () =>
    buildSeo({
      title: "Windshield Replacement in Plano, TX",
      description: DESCRIPTION,
      canonical: "/locations/plano",
      noindex: ENTRY.placeholder ?? false,
      schema: [
        buildBreadcrumbListSchema({
          items: [
            { name: "Home", url: "/", position: 1 },
            { name: "Service Areas", url: "/locations", position: 2 },
            { name: "Plano", url: "/locations/plano", position: 3 },
          ],
        }),
        buildFAQPageSchema({ faqs: planoFaqs }),
      ],
    }),
});

function PlanoRoute() {
  return <LocationPage {...planoCity} />;
}
