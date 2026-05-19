import { createFileRoute } from "@tanstack/react-router";
import { buildSeo } from "@/lib/seo";
import { buildArticleSchema, buildBreadcrumbListSchema } from "@/lib/schema";
import { learnArticles } from "@/data/learn";
import { EsLearnPlaceholder } from "@/components/EsLearnPlaceholder";

const ENTRY = learnArticles.find(
  (a) => a.slug === "why-some-claims-not-fully-covered",
)!;

const HEADLINE =
  "Por Qué Algunos Reclamos de Seguro No Cubren el Reemplazo Completo";
const SUBHEAD = "Su póliza puede que no cubra todo. Aquí están los vacíos comunes.";
const DESCRIPTION =
  "Algunas pólizas cubren solo el monto del deducible, excluyen el vidrio OEM o limitan la calibración ADAS. Lea su póliza o llame a su agente antes de agendar.";

export const Route = createFileRoute(
  "/es/learn/why-some-claims-not-fully-covered",
)({
  component: LearnPage,
  head: () =>
    buildSeo({
      title: "Por Qué el Seguro No Cubre el Reemplazo Completo",
      description: DESCRIPTION,
      canonical: "/es/learn/why-some-claims-not-fully-covered",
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
              url: "/es/learn/why-some-claims-not-fully-covered",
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
