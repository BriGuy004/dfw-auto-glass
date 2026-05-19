import { createFileRoute } from "@tanstack/react-router";
import { buildSeo } from "@/lib/seo";
import { buildArticleSchema, buildBreadcrumbListSchema } from "@/lib/schema";
import { learnArticles } from "@/data/learn";
import { EsLearnPlaceholder } from "@/components/EsLearnPlaceholder";

const ENTRY = learnArticles.find(
  (a) => a.slug === "quality-auto-glass-installer-signs",
)!;

const HEADLINE =
  "Cómo Identificar un Instalador de Vidrio Automotriz de Calidad";
const SUBHEAD =
  "Los talleres baratos se saltan la imprimación, usan adhesivo genérico, apresuran la calibración. Esto es qué preguntar.";
const DESCRIPTION =
  "Un instalador de calidad usa imprimantes de uretano, adhesivo de especificación OEM, tiempo apropiado de manejo seguro y calibración ADAS certificada. Los talleres baratos cortan esquinas en los cuatro.";

export const Route = createFileRoute(
  "/es/learn/quality-auto-glass-installer-signs",
)({
  component: LearnPage,
  head: () =>
    buildSeo({
      title: "Cómo Identificar un Instalador de Vidrio Automotriz de Calidad",
      description: DESCRIPTION,
      canonical: "/es/learn/quality-auto-glass-installer-signs",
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
              url: "/es/learn/quality-auto-glass-installer-signs",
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
