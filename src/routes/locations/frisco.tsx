import { createFileRoute } from "@tanstack/react-router";
import { buildSeo } from "@/lib/seo";
import { siteConfig } from "@/config/site";
import {
  buildBreadcrumbListSchema,
  buildFAQPageSchema,
} from "@/lib/schema";
import { LocationPage } from "@/components/LocationPage";
import { friscoCity, friscoFaqs } from "@/content/cities/frisco";

const ENTRY = siteConfig.cities.find((c) => c.slug === "frisco")!;

const DESCRIPTION = `Mobile auto glass service in Frisco, TX — Star District, Stonebriar, Phillips Creek Ranch, Frisco Square. Windshield replacement and repair at your home or office. Call or text ${siteConfig.phone.display}.`;

export const Route = createFileRoute("/locations/frisco")({
  component: FriscoRoute,
  head: () =>
    buildSeo({
      title: "Windshield Replacement in Frisco, TX",
      description: DESCRIPTION,
      canonical: "/locations/frisco",
      noindex: ENTRY.placeholder ?? false,
      schema: [
        buildBreadcrumbListSchema({
          items: [
            { name: "Home", url: "/", position: 1 },
            { name: "Service Areas", url: "/locations", position: 2 },
            { name: "Frisco", url: "/locations/frisco", position: 3 },
          ],
        }),
        buildFAQPageSchema({ faqs: friscoFaqs }),
      ],
    }),
});

function FriscoRoute() {
  return <LocationPage {...friscoCity} />;
}
