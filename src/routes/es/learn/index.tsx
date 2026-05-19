import { createFileRoute } from "@tanstack/react-router";
import { buildSeo } from "@/lib/seo";
import { learnArticles } from "@/data/learn";
import { buildBreadcrumbListSchema } from "@/lib/schema";

const LEARN_ES: Record<string, { h1: string; excerpt: string }> = {
  "windshield-repair-vs-replacement": {
    h1: "Reparación vs. Reemplazo de Parabrisas: Cuándo Elegir Cada Uno",
    excerpt: "¿Reparar o reemplazar? Tres reglas le dicen cuál.",
  },
  "texas-windshield-laws": {
    h1: "Leyes de Parabrisas en Texas: Lo que los Conductores Necesitan Saber",
    excerpt:
      "¿Parabrisas estrellado en Texas? Esto es lo que dice la ley realmente.",
  },
  "insurance-windshield-replacement-texas": {
    h1: "¿Subirá Mi Seguro la Prima por un Reclamo de Parabrisas en Texas?",
    excerpt:
      "No, su prima no subirá. Esto es exactamente cómo funcionan los reclamos de vidrio en Texas.",
  },
  "adas-calibration-explained": {
    h1: "Calibración ADAS: Por Qué Importa Después del Reemplazo del Parabrisas",
    excerpt:
      "Saltarse la calibración en un parabrisas moderno es el error #1 de los talleres baratos.",
  },
  "how-long-windshield-replacement-takes": {
    h1: "¿Cuánto Tiempo Tarda un Reemplazo de Parabrisas?",
    excerpt:
      "La mayoría de reemplazos: 60-90 min de instalación más 1 hora de tiempo de curado. Aquí está el desglose completo.",
  },
  "windshield-replacement-cost-dallas": {
    h1: "¿Cuánto Cuesta el Reemplazo de Parabrisas en Dallas?",
    excerpt:
      "El reemplazo de parabrisas en Dallas cuesta entre $300-$900 según su vehículo. Esto es lo que determina el precio.",
  },
  "mobile-auto-glass-service-explained": {
    h1: "Servicio Móvil de Vidrio Automotriz: Cómo Funciona en Dallas",
    excerpt:
      "Servicio móvil: vamos a usted. Así funciona realmente y qué preparar.",
  },
  "oem-vs-aftermarket-windshield": {
    h1: "Parabrisas OEM vs. Aftermarket: ¿Cuál es el Adecuado para Usted?",
    excerpt:
      "OEM cuesta más. Aftermarket está bien para la mayoría de carros. Vehículos con ADAS a menudo necesitan OEM. Aquí está por qué.",
  },
  "new-windshield-cure-time": {
    h1: "¿Cuánto Debe Curarse un Parabrisas Nuevo Antes de Manejar?",
    excerpt:
      "Seguro para manejar en aproximadamente 1 hora. Esto es lo que debe evitar durante el siguiente día.",
  },
  "cracked-windshield-how-long-drive": {
    h1: "¿Cuánto Tiempo Puede Manejar con un Parabrisas Estrellado en Texas?",
    excerpt:
      "¿Legalmente? Depende de la ubicación de la grieta. ¿En la práctica? Las grietas se extienden rápido en el calor de Texas.",
  },
  "hail-damage-windshield-options": {
    h1: "Daño por Granizo en Parabrisas: Sus Opciones en Dallas",
    excerpt:
      "¿Daño por granizo en Dallas? Cuándo reparar vs. reemplazar y cómo lo maneja el seguro.",
  },
  "why-some-claims-not-fully-covered": {
    h1: "Por Qué Algunos Reclamos de Seguro No Cubren el Reemplazo Completo",
    excerpt:
      "Su póliza puede que no cubra todo. Aquí están los vacíos comunes.",
  },
  "quality-auto-glass-installer-signs": {
    h1: "Cómo Identificar un Instalador de Vidrio Automotriz de Calidad",
    excerpt:
      "Los talleres baratos se saltan la imprimación, usan adhesivo genérico, apresuran la calibración. Esto es qué preguntar.",
  },
  "windshield-wiper-issues-after-replacement": {
    h1: "Rayas de Limpiaparabrisas Después del Reemplazo: Causas y Soluciones",
    excerpt:
      "¿Parabrisas nuevo, limpiaparabrisas que rayan? Usualmente es un arreglo de hojas, no un problema de vidrio.",
  },
  "side-window-replacement-process": {
    h1: "Reemplazo de Ventana Lateral: Proceso y Diferencias del Parabrisas",
    excerpt:
      "El vidrio lateral se rompe en guijarros. El proceso de reemplazo es totalmente diferente al trabajo de parabrisas.",
  },
};

export const Route = createFileRoute("/es/learn/")({
  component: LearnHub,
  head: () =>
    buildSeo({
      title: "Guía de Vidrio Automotriz | Recursos para Conductores de Dallas",
      description:
        "Guías en español sencillo para conductores de Dallas: reparación vs. reemplazo de parabrisas, leyes de vidrio de Texas, reclamos de seguro, calibración ADAS, OEM vs. aftermarket y más.",
      canonical: "/es/learn",
      schema: [
        buildBreadcrumbListSchema({
          items: [
            { name: "Inicio", url: "/es", position: 1 },
            { name: "Información", url: "/es/learn", position: 2 },
          ],
        }),
      ],
    }),
});

function LearnHub() {
  return (
    <main className="min-h-screen bg-background">
      <section className="container mx-auto px-4 py-16">
        <h1 className="text-4xl font-bold tracking-tight">
          Guías de Vidrio Automotriz para Conductores de Dallas
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
          Respuestas en español sencillo a las preguntas que más nos hacen —
          precios, leyes, seguro, calibración y más.
        </p>
        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {learnArticles.map((a) => {
            const es = LEARN_ES[a.slug];
            return (
              <li key={a.slug}>
                <a
                  href={`/es/learn/${a.slug}`}
                  className="block h-full rounded-xl border border-border bg-card p-6 shadow-sm transition hover:border-primary hover:shadow"
                >
                  <h2 className="text-xl font-semibold">{es?.h1 ?? a.h1}</h2>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {es?.excerpt ?? a.excerpt}
                  </p>
                  <span className="mt-4 inline-block text-sm font-semibold text-primary">
                    Leer Más →
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </section>
    </main>
  );
}
