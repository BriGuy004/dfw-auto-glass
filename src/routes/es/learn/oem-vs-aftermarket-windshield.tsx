import { createFileRoute } from "@tanstack/react-router";
import { buildSeo } from "@/lib/seo";
import { buildArticleSchema, buildBreadcrumbListSchema } from "@/lib/schema";
import { learnArticles } from "@/data/learn";
import { EsLearnPlaceholder } from "@/components/EsLearnPlaceholder";

const ENTRY = learnArticles.find(
  (a) => a.slug === "oem-vs-aftermarket-windshield",
)!;

const HEADLINE =
  "Parabrisas OEM vs. Aftermarket: ¿Cuál es el Adecuado para Usted?";
const SUBHEAD =
  "OEM cuesta más. Aftermarket está bien para la mayoría de carros. Vehículos con ADAS a menudo necesitan OEM. Aquí está por qué.";
const DESCRIPTION =
  "Los parabrisas OEM están hechos por el fabricante original; los aftermarket están hechos por terceros según especificación. Ambos cumplen los estándares de seguridad. Los vehículos con ADAS a menudo necesitan OEM para precisión de calibración.";

export const Route = createFileRoute("/es/learn/oem-vs-aftermarket-windshield")(
  {
    component: LearnPage,
    head: () =>
      buildSeo({
        title: "Parabrisas OEM vs. Aftermarket | Guía de Dallas",
        description: DESCRIPTION,
        canonical: "/es/learn/oem-vs-aftermarket-windshield",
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
                url: "/es/learn/oem-vs-aftermarket-windshield",
                position: 3,
              },
            ],
          }),
        ],
      }),
  },
);

function LearnPage() {
  return <EsLearnPlaceholder headline={HEADLINE} subhead={SUBHEAD} />;
}
