import { createFileRoute } from "@tanstack/react-router";
import { buildSeo } from "@/lib/seo";
import { buildArticleSchema, buildBreadcrumbListSchema } from "@/lib/schema";
import { learnArticles } from "@/data/learn";
import { EsLearnPlaceholder } from "@/components/EsLearnPlaceholder";

const ENTRY = learnArticles.find(
  (a) => a.slug === "mobile-auto-glass-service-explained",
)!;

const HEADLINE =
  "Servicio Móvil de Vidrio Automotriz: Cómo Funciona en Dallas";
const SUBHEAD =
  "Servicio móvil: vamos a usted. Así funciona realmente y qué preparar.";
const DESCRIPTION =
  "El servicio móvil de vidrio automotriz va a su casa, oficina o cochera. Llevamos las herramientas, el vidrio y el equipo de calibración. Esto es lo que puede esperar.";

export const Route = createFileRoute(
  "/es/learn/mobile-auto-glass-service-explained",
)({
  component: LearnPage,
  head: () =>
    buildSeo({
      title: "Servicio Móvil de Vidrio Automotriz | Cómo Funciona",
      description: DESCRIPTION,
      canonical: "/es/learn/mobile-auto-glass-service-explained",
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
              url: "/es/learn/mobile-auto-glass-service-explained",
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
