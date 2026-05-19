import { createFileRoute } from "@tanstack/react-router";
import { buildSeo } from "@/lib/seo";
import { buildArticleSchema, buildBreadcrumbListSchema } from "@/lib/schema";
import { learnArticles } from "@/data/learn";
import { EsLearnPlaceholder } from "@/components/EsLearnPlaceholder";

const ENTRY = learnArticles.find((a) => a.slug === "new-windshield-cure-time")!;

const HEADLINE =
  "¿Cuánto Debe Curarse un Parabrisas Nuevo Antes de Manejar?";
const SUBHEAD =
  "Seguro para manejar en aproximadamente 1 hora. Esto es lo que debe evitar durante el siguiente día.";
const DESCRIPTION =
  "La mayoría de adhesivos alcanzan el Tiempo de Manejo Seguro en 30-60 minutos. El curado completo toma 24 horas. Evite los lavados de carros por 48 horas y cerrar puertas con fuerza por 24 horas.";

export const Route = createFileRoute("/es/learn/new-windshield-cure-time")({
  component: LearnPage,
  head: () =>
    buildSeo({
      title: "Tiempo de Curado de Parabrisas Nuevo | Manejo Seguro",
      description: DESCRIPTION,
      canonical: "/es/learn/new-windshield-cure-time",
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
              url: "/es/learn/new-windshield-cure-time",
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
