import { createFileRoute } from "@tanstack/react-router";
import { buildSeo } from "@/lib/seo";
import { buildArticleSchema, buildBreadcrumbListSchema } from "@/lib/schema";
import { learnArticles } from "@/data/learn";
import { EsLearnPlaceholder } from "@/components/EsLearnPlaceholder";

const ENTRY = learnArticles.find(
  (a) => a.slug === "windshield-wiper-issues-after-replacement",
)!;

const HEADLINE =
  "Rayas de Limpiaparabrisas Después del Reemplazo: Causas y Soluciones";
const SUBHEAD =
  "¿Parabrisas nuevo, limpiaparabrisas que rayan? Usualmente es un arreglo de hojas, no un problema de vidrio.";
const DESCRIPTION =
  "¿Parabrisas nuevo con rayas? Usualmente las hojas de los limpiaparabrisas se adaptaron a la curvatura del vidrio viejo. Reemplace las hojas al mismo tiempo que el parabrisas. Limpiar el vidrio nuevo también ayuda.";

export const Route = createFileRoute(
  "/es/learn/windshield-wiper-issues-after-replacement",
)({
  component: LearnPage,
  head: () =>
    buildSeo({
      title: "Problemas de Limpiaparabrisas Después del Reemplazo",
      description: DESCRIPTION,
      canonical: "/es/learn/windshield-wiper-issues-after-replacement",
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
              url: "/es/learn/windshield-wiper-issues-after-replacement",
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
