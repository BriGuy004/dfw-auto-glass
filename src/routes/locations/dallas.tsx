import { createFileRoute } from "@tanstack/react-router";
import { buildSeo } from "@/lib/seo";
import { siteConfig } from "@/config/site";
import {
  buildBreadcrumbListSchema,
  buildFAQPageSchema,
} from "@/lib/schema";
import { LocationPage } from "@/components/LocationPage";
import { dallasCity, dallasFaqs } from "@/content/cities/dallas";

const ENTRY = siteConfig.cities.find((c) => c.slug === "dallas")!;

const DESCRIPTION = `Mobile auto glass service in Dallas, TX — Uptown, Lakewood, Oak Cliff, North Dallas. Windshield replacement and repair at your home or office. Call or text ${siteConfig.phone.display}.`;

export const Route = createFileRoute("/locations/dallas")({
  component: DallasRoute,
  head: () =>
    buildSeo({
      title: "Windshield Replacement in Dallas, TX",
      description: DESCRIPTION,
      canonical: "/locations/dallas",
      noindex: ENTRY.placeholder ?? false,
      schema: [
        buildBreadcrumbListSchema({
          items: [
            { name: "Home", url: "/", position: 1 },
            { name: "Service Areas", url: "/locations", position: 2 },
            { name: "Dallas", url: "/locations/dallas", position: 3 },
          ],
        }),
        buildFAQPageSchema({ faqs: dallasFaqs }),
      ],
    }),
});

function DallasRoute() {
  return <LocationPage {...dallasCity} />;
}
