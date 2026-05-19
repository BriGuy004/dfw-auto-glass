import { createFileRoute } from "@tanstack/react-router";
import { buildSeo } from "@/lib/seo";
import { buildArticleSchema, buildBreadcrumbListSchema } from "@/lib/schema";
import { learnArticles } from "@/data/learn";
import { EsLearnPlaceholder } from "@/components/EsLearnPlaceholder";

const ENTRY = learnArticles.find(
  (a) => a.slug === "side-window-replacement-process",
)!;

const HEADLINE =
  "Reemplazo de Ventana Lateral: Proceso y Diferencias del Parabrisas";
const SUBHEAD =
  "El vidrio lateral se rompe en guijarros. El proceso de reemplazo es totalmente diferente al trabajo de parabrisas.";
const DESCRIPTION =
  "Las ventanas laterales son vidrio templado que se hace pedazos en guijarros cuando se rompe. Proceso diferente al reemplazo del parabrisas: aspirar los desechos, instalar vidrio nuevo en el riel, recalibrar el interruptor de la ventana.";

export const Route = createFileRoute(
  "/es/learn/side-window-replacement-process",
)({
  component: LearnPage,
  head: () =>
    buildSeo({
      title: "Vidrio Lateral vs. Daño en Parabrisas",
      description: DESCRIPTION,
      canonical: "/es/learn/side-window-replacement-process",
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
              url: "/es/learn/side-window-replacement-process",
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
