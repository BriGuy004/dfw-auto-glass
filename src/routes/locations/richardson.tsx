import { createFileRoute } from "@tanstack/react-router";
import { buildSeo } from "@/lib/seo";
import { siteConfig } from "@/config/site";
import {
  buildBreadcrumbListSchema,
  buildFAQPageSchema,
} from "@/lib/schema";
import { LocationPage } from "@/components/LocationPage";
import { richardsonCity, richardsonFaqs } from "@/content/cities/richardson";

const ENTRY = siteConfig.cities.find((c) => c.slug === "richardson")!;

const DESCRIPTION = `Mobile auto glass service in Richardson, TX — Telecom Corridor, CityLine, Canyon Creek, J.J. Pearce. Windshield replacement and repair at your home or office. Call or text ${siteConfig.phone.display}.`;

export const Route = createFileRoute("/locations/richardson")({
  component: RichardsonRoute,
  head: () =>
    buildSeo({
      title: "Windshield Replacement in Richardson, TX",
      description: DESCRIPTION,
      canonical: "/locations/richardson",
      noindex: ENTRY.placeholder ?? false,
      schema: [
        buildBreadcrumbListSchema({
          items: [
            { name: "Home", url: "/", position: 1 },
            { name: "Service Areas", url: "/locations", position: 2 },
            { name: "Richardson", url: "/locations/richardson", position: 3 },
          ],
        }),
        buildFAQPageSchema({ faqs: richardsonFaqs }),
      ],
    }),
});

function RichardsonRoute() {
  return <LocationPage {...richardsonCity} />;
}
