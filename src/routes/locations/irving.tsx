import { createFileRoute } from "@tanstack/react-router";
import { buildSeo } from "@/lib/seo";
import { siteConfig } from "@/config/site";
import {
  buildBreadcrumbListSchema,
  buildFAQPageSchema,
} from "@/lib/schema";
import { LocationPage } from "@/components/LocationPage";
import { irvingCity, irvingFaqs } from "@/content/cities/irving";

const ENTRY = siteConfig.cities.find((c) => c.slug === "irving")!;

const DESCRIPTION = `Mobile auto glass service in Irving, TX — Las Colinas, Valley Ranch, Downtown Irving, MacArthur Park. Windshield replacement and repair at your home or office. Call or text ${siteConfig.phone.display}.`;

export const Route = createFileRoute("/locations/irving")({
  component: IrvingRoute,
  head: () =>
    buildSeo({
      title: "Windshield Replacement in Irving, TX",
      description: DESCRIPTION,
      canonical: "/locations/irving",
      noindex: ENTRY.placeholder ?? false,
      schema: [
        buildBreadcrumbListSchema({
          items: [
            { name: "Home", url: "/", position: 1 },
            { name: "Service Areas", url: "/locations", position: 2 },
            { name: "Irving", url: "/locations/irving", position: 3 },
          ],
        }),
        buildFAQPageSchema({ faqs: irvingFaqs }),
      ],
    }),
});

function IrvingRoute() {
  return <LocationPage {...irvingCity} />;
}
