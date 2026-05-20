import { createFileRoute } from "@tanstack/react-router";
import { buildSeo } from "@/lib/seo";
import { visibleServices } from "@/data/services";
import { buildBreadcrumbListSchema } from "@/lib/schema";

const SERVICE_ES: Record<
  string,
  { name: string; excerpt: string }
> = {
  "windshield-replacement": {
    name: "Reemplazo de Parabrisas",
    excerpt:
      "¿Parabrisas estrellado o roto? Lo reemplazamos el mismo día con servicio móvil en todo DFW.",
  },
  "windshield-repair": {
    name: "Reparación de Astillas y Grietas",
    excerpt:
      "Astillas y grietas pequeñas reparadas en 30 minutos. A menudo gratis con seguro — Texas exime el deducible en reparación de astillas.",
  },
  "side-window-replacement": {
    name: "Reemplazo de Ventana Lateral",
    excerpt:
      "¿Vidrio de puerta o ventana lateral roto? Reemplazamos vidrio lateral el mismo día en su ubicación.",
  },
  "back-window-replacement": {
    name: "Reemplazo de Ventana Trasera",
    excerpt:
      "¿Ventana trasera estrellada? La reemplazamos con reconexión adecuada del desempañador.",
  },
  "sunroof-glass-repair": {
    name: "Reparación de Quemacocos",
    excerpt:
      "¿Quemacocos agrietado o con goteras? Manejamos el trabajo especializado que la mayoría de talleres evita.",
  },
  "adas-calibration": {
    name: "Calibración ADAS",
    excerpt:
      "Asistente de carril, frenado automático, control de crucero adaptivo — necesitan recalibración después del reemplazo del parabrisas en la mayoría de vehículos 2018+.",
  },
  "mobile-auto-glass": {
    name: "Servicio Móvil de Vidrio Automotriz",
    excerpt:
      "No maneje con un parabrisas dañado. Vamos a usted — casa, oficina, estacionamiento, donde sea.",
  },
  "same-day-service": {
    name: "Servicio el Mismo Día",
    excerpt:
      "¿Parabrisas estrellado esta mañana? Podemos reemplazarlo esta tarde.",
  },
  "commercial-fleet-glass": {
    name: "Vidrio para Flota Comercial",
    excerpt:
      "¿Maneja una flota? Manejamos trabajo programado y de emergencia con precios por volumen y cuentas de facturación.",
  },
  "classic-car-glass": {
    name: "Vidrio para Carros Clásicos y Vintage",
    excerpt:
      "¿Restaurando un clásico? Conseguimos vidrio vintage y molduras que los especialistas usualmente subcontratan.",
  },
};

export const Route = createFileRoute("/es/services/")({
  component: ServicesHub,
  head: () =>
    buildSeo({
      title: "Servicios de Vidrio Automotriz Dallas, TX",
      description:
        "Servicio completo de vidrio automotriz en Dallas-Fort Worth: reemplazo y reparación de parabrisas, vidrio lateral y trasero, quemacocos, calibración ADAS, servicio móvil y el mismo día.",
      canonical: "/es/services",
      schema: [
        buildBreadcrumbListSchema({
          items: [
            { name: "Inicio", url: "/es", position: 1 },
            { name: "Servicios", url: "/es/services", position: 2 },
          ],
        }),
      ],
    }),
});

function ServicesHub() {
  return (
    <main className="min-h-screen bg-background">
      <section className="container mx-auto px-4 py-16">
        <h1 className="text-4xl font-bold tracking-tight">
          Servicios de Vidrio Automotriz en Dallas-Fort Worth
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
          Todo lo que hacemos — desde reparación de astillas hasta reemplazo
          completo, calibración ADAS y cuentas de flota.
        </p>
        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visibleServices.map((s) => {
            const es = SERVICE_ES[s.slug];
            return (
              <li key={s.slug}>
                <a
                  href={`/es/services/${s.slug}`}
                  className="block h-full rounded-xl border border-border bg-card p-6 shadow-sm transition hover:border-primary hover:shadow"
                >
                  <h2 className="text-xl font-semibold">
                    {es?.name ?? s.shortName}
                  </h2>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {es?.excerpt ?? s.excerpt}
                  </p>
                  <span className="mt-4 inline-block text-sm font-semibold text-primary">
                    Más Información →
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
