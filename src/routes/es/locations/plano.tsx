import { createFileRoute } from "@tanstack/react-router";
import { buildSeo } from "@/lib/seo";
import {
  buildBreadcrumbListSchema,
  buildFAQPageSchema,
} from "@/lib/schema";
import { siteConfig } from "@/config/site";
import {
  EsLocationPage,
  standardCityFaqs,
} from "@/components/EsLocationPage";

const ENTRY = siteConfig.cities.find((c) => c.slug === "plano")!;

const NEIGHBORHOODS = [
  "Legacy West",
  "West Plano",
  "East Plano",
  "Willow Bend",
  "Shops at Legacy",
  "Downtown Plano",
];

const HIGHWAYS = [
  "Dallas North Tollway",
  "Sam Rayburn Tollway (SH-121)",
  "US-75 (Central Expressway)",
  "President George Bush Turnpike",
];

const ZIPS = ["75023", "75024", "75025", "75074", "75075", "75093", "75094"];

const INTRO1 =
  "Plano se sitúa donde el Dallas North Tollway se encuentra con el Sam Rayburn Tollway (SH-121), con la US-75 (Central Expressway) corriendo por el lado este y el President George Bush Turnpike cortando por el sur. El tráfico corporativo pesado se mueve diariamente por Legacy West y el campus de la sede de Toyota, y las zonas de construcción que se extienden hacia el norte por el Tollway hacia Frisco producen daño regular por desechos voladores en los corredores de autopista.";

const INTRO2 =
  `La temporada de granizo corre de marzo a junio en todo el Condado de Collin, y Plano se ubica directamente dentro del cinturón de granizo del Norte de Texas — una sola tormenta puede producir cientos de parabrisas dañados en West Plano y Willow Bend en una tarde. El calor del verano de junio a septiembre empuja las temperaturas del pavimento más allá de 150°F, lo suficiente para convertir una astilla pequeña en una grieta de extremo a extremo en horas. Tanto la reparación móvil de astillas como el reemplazo completo de parabrisas tienen demanda constante en Plano, con opciones asistidas por seguro y de pago en efectivo ambas comunes. Llame al ${siteConfig.phone.display} para confirmar la cobertura de su dirección.`;

const FAQS = [
  ...standardCityFaqs("Plano").slice(0, 1),
  {
    question: "¿Sirven Legacy West y West Plano?",
    answer:
      "Sí. Legacy West (75024), West Plano (75093, 75025), Willow Bend (75093), East Plano (75074) y Downtown Plano (75074) están todos servidos. La configuración móvil funciona en el estacionamiento corporativo de Toyota HQ, los campus de oficinas de Legacy West, Shops at Willow Bend y subdivisiones residenciales en toda la ciudad. La mayoría de direcciones de Plano caen dentro de la cobertura móvil estándar.",
  },
  ...standardCityFaqs("Plano").slice(1),
];

const DESCRIPTION =
  `Servicio móvil de vidrio automotriz en Plano, TX — Legacy West, Willow Bend, West Plano, Russwood Acres. Reemplazo y reparación de parabrisas en su casa u oficina. Llame o envíe un mensaje al ${siteConfig.phone.display}.`;

export const Route = createFileRoute("/es/locations/plano")({
  component: LocationPage,
  head: () =>
    buildSeo({
      title:
        "Vidrio Automotriz Plano, TX | Reparación y Reemplazo de Parabrisas el Mismo Día",
      description: DESCRIPTION,
      canonical: "/es/locations/plano",
      noindex: ENTRY.placeholder ?? false,
      schema: [
        buildBreadcrumbListSchema({
          items: [
            { name: "Inicio", url: "/es", position: 1 },
            { name: "Áreas de Servicio", url: "/es/locations", position: 2 },
            { name: "Plano", url: "/es/locations/plano", position: 3 },
          ],
        }),
        buildFAQPageSchema({ faqs: FAQS }),
      ],
    }),
});

function LocationPage() {
  return (
    <EsLocationPage
      city={ENTRY}
      neighborhoods={NEIGHBORHOODS}
      highways={HIGHWAYS}
      zips={ZIPS}
      intro1={INTRO1}
      intro2={INTRO2}
      faqs={FAQS}
    />
  );
}
