import { createFileRoute } from "@tanstack/react-router";
import { buildSeo } from "@/lib/seo";
import { siteConfig } from "@/config/site";
import {
  buildBreadcrumbListSchema,
  buildFAQPageSchema,
} from "@/lib/schema";
import { LocationPage } from "@/components/LocationPage";
import { mesquiteCity, mesquiteFaqs } from "@/content/cities/mesquite";

const ENTRY = siteConfig.cities.find((c) => c.slug === "mesquite")!;

const DESCRIPTION = `Mobile auto glass service in Mesquite, TX — Town East, Downtown Mesquite, Northwest Mesquite, Skyline. Windshield replacement and repair at your home or office. Call or text ${siteConfig.phone.display}.`;

export const Route = createFileRoute("/locations/mesquite")({
  component: MesquiteRoute,
  head: () =>
    buildSeo({
      title: "Windshield Replacement in Mesquite, TX",
      description: DESCRIPTION,
      canonical: "/locations/mesquite",
      noindex: ENTRY.placeholder ?? false,
      schema: [
        buildBreadcrumbListSchema({
          items: [
            { name: "Home", url: "/", position: 1 },
            { name: "Service Areas", url: "/locations", position: 2 },
            { name: "Mesquite", url: "/locations/mesquite", position: 3 },
          ],
        }),
        buildFAQPageSchema({ faqs: mesquiteFaqs }),
      ],
    }),
});

function MesquiteRoute() {
  return <LocationPage {...mesquiteCity} />;
}
