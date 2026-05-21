import { createFileRoute } from "@tanstack/react-router";
import { buildSeo } from "@/lib/seo";
import { siteConfig } from "@/config/site";
import {
  buildBreadcrumbListSchema,
  buildFAQPageSchema,
} from "@/lib/schema";
import { LocationPage } from "@/components/LocationPage";
import { mckinneyCity, mckinneyFaqs } from "@/content/cities/mckinney";

const ENTRY = siteConfig.cities.find((c) => c.slug === "mckinney")!;

const DESCRIPTION = `Mobile auto glass service in McKinney, TX — Historic Downtown McKinney, Stonebridge Ranch, Adriatica Village, Craig Ranch. Windshield replacement and repair at your home or office. Call or text ${siteConfig.phone.display}.`;

export const Route = createFileRoute("/locations/mckinney")({
  component: McKinneyRoute,
  head: () =>
    buildSeo({
      title: "Windshield Replacement in McKinney, TX",
      description: DESCRIPTION,
      canonical: "/locations/mckinney",
      noindex: ENTRY.placeholder ?? false,
      schema: [
        buildBreadcrumbListSchema({
          items: [
            { name: "Home", url: "/", position: 1 },
            { name: "Service Areas", url: "/locations", position: 2 },
            { name: "McKinney", url: "/locations/mckinney", position: 3 },
          ],
        }),
        buildFAQPageSchema({ faqs: mckinneyFaqs }),
      ],
    }),
});

function McKinneyRoute() {
  return <LocationPage {...mckinneyCity} />;
}
