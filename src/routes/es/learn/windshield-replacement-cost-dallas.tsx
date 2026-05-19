import { createFileRoute } from "@tanstack/react-router";
import { buildSeo } from "@/lib/seo";
import { buildArticleSchema, buildBreadcrumbListSchema } from "@/lib/schema";
import { learnArticles } from "@/data/learn";
import { EsLearnPlaceholder } from "@/components/EsLearnPlaceholder";

const ENTRY = learnArticles.find(
  (a) => a.slug === "windshield-replacement-cost-dallas",
)!;

const HEADLINE = "¿Cuánto Cuesta el Reemplazo de Parabrisas en Dallas?";
const SUBHEAD =
  "El reemplazo de parabrisas en Dallas cuesta entre $300-$900 según su vehículo. Esto es lo que determina el precio.";
const DESCRIPTION =
  "El costo del reemplazo de parabrisas en Dallas típicamente corre entre $300-$700 para sedanes, $400-$900 para SUV/camionetas, más para vehículos equipados con ADAS. OEM vs. aftermarket afecta los precios.";

export const Route = createFileRoute(
  "/es/learn/windshield-replacement-cost-dallas",
)({
  component: LearnPage,
  head: () =>
    buildSeo({
      title:
        "Costo del Reemplazo de Parabrisas en Dallas | Guía de Precios",
      description: DESCRIPTION,
      canonical: "/es/learn/windshield-replacement-cost-dallas",
      noindex: ENTRY.placeholder ?? false,
      schema: [
        buildArticleSchema({
          headline: HEADLINE,
          description: DESCRIPTION,
        }),
        buildBreadcrumbListSchema({
          items: [
            { name: "Inicio", url: "/es", position: 1 },
            { name: "Información", url: "/es/learn", position: 2 },
            {
              name: HEADLINE,
              url: "/es/learn/windshield-replacement-cost-dallas",
              position: 3,
            },
          ],
        }),
      ],
    }),
});

function LearnPage() {
  return <EsLearnPlaceholder headline={HEADLINE} subhead={SUBHEAD} />;
}
