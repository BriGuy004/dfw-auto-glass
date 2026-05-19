import { createFileRoute } from "@tanstack/react-router";
import { buildSeo } from "@/lib/seo";
import { buildArticleSchema, buildBreadcrumbListSchema } from "@/lib/schema";
import { learnArticles } from "@/data/learn";
import { EsLearnPlaceholder } from "@/components/EsLearnPlaceholder";

const ENTRY = learnArticles.find(
  (a) => a.slug === "hail-damage-windshield-options",
)!;

const HEADLINE = "Daño por Granizo en Parabrisas: Sus Opciones en Dallas";
const SUBHEAD =
  "¿Daño por granizo en Dallas? Cuándo reparar vs. reemplazar y cómo lo maneja el seguro.";
const DESCRIPTION =
  "Los parabrisas dañados por granizo pueden repararse si las astillas son pequeñas y pocas; reemplazarse si están estrellados o en la línea de visión del conductor. La cobertura comprehensiva de Texas típicamente paga.";

export const Route = createFileRoute(
  "/es/learn/hail-damage-windshield-options",
)({
  component: LearnPage,
  head: () =>
    buildSeo({
      title: "Daño por Granizo en Parabrisas | Guía de Dallas",
      description: DESCRIPTION,
      canonical: "/es/learn/hail-damage-windshield-options",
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
              url: "/es/learn/hail-damage-windshield-options",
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
