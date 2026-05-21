import { createFileRoute } from "@tanstack/react-router";
import { buildSeo } from "@/lib/seo";
import { siteConfig } from "@/config/site";
import { buildBreadcrumbListSchema } from "@/lib/schema";

const CITY_EXCERPT_ES: Record<string, string> = {
  dallas:
    "Servicio móvil de vidrio automotriz en todos los vecindarios de Dallas — Uptown, Lakewood, Oak Cliff, Norte de Dallas.",
  plano:
    "Servicio de vidrio automotriz en todo Plano — Willow Bend, Russwood Acres, área Legacy, todas las principales subdivisiones.",
  garland:
    "Servicio móvil de vidrio automotriz en Garland y Rowlett — servicio el mismo día, sin seguro requerido.",
  mesquite:
    "Servicio de vidrio automotriz para conductores de Mesquite — reparación de parabrisas, reemplazo, vidrio lateral y trasero.",
  richardson:
    "Servicio móvil de vidrio automotriz en Richardson — Telecom Corridor, todos los vecindarios cerca de UTD.",
  carrollton:
    "Servicio de parabrisas el mismo día en Carrollton, Farmers Branch y área de Addison.",
  irving:
    "Servicio móvil de vidrio automotriz para Irving y Las Colinas — área del Aeropuerto DFW, campus corporativos.",
  lewisville:
    "Servicio de vidrio automotriz en Lewisville, Flower Mound y Castle Hills — servicio el mismo día disponible.",
  frisco:
    "Servicio móvil de vidrio automotriz para Frisco — vehículos más nuevos, calibración ADAS hecha correctamente.",
  mckinney:
    "Servicio de vidrio automotriz en todo McKinney — desde el centro histórico hasta nuevos desarrollos.",
};

export const Route = createFileRoute("/es/locations/")({
  component: LocationsHub,
  head: () =>
    buildSeo({
      title: "Áreas de Servicio | Metro de Dallas-Fort Worth",
      description:
        "Cobertura móvil de vidrio automotriz en todo el metro DFW — Dallas, Plano, Garland, Mesquite, Richardson, Carrollton, Irving, Lewisville y suburbios cercanos.",
      canonical: "/es/locations",
      schema: [
        buildBreadcrumbListSchema({
          items: [
            { name: "Inicio", url: "/es", position: 1 },
            { name: "Áreas de Servicio", url: "/es/locations", position: 2 },
          ],
        }),
      ],
    }),
});

function LocationsHub() {
  return (
    <main className="min-h-screen bg-background">
      <section className="container mx-auto px-4 py-16">
        <h1 className="text-4xl font-bold tracking-tight">
          Áreas de Servicio en el Metro DFW
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
          Despachamos técnicos móviles en todo el metro de Dallas-Fort Worth.
          Elija su ciudad para detalles locales.
        </p>
        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {siteConfig.cities.map((c) => (
            <li key={c.slug}>
              <a
                href={`/es/locations/${c.slug}`}
                className="block h-full rounded-xl border border-border bg-card p-6 shadow-sm transition hover:border-primary hover:shadow"
              >
                <h2 className="text-xl font-semibold">{c.fullName}</h2>
                <p className="mt-2 text-sm text-muted-foreground">
                  {CITY_EXCERPT_ES[c.slug] ?? c.excerpt}
                </p>
                <span className="mt-4 inline-block text-sm font-semibold text-primary">
                  Ver Detalles →
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
