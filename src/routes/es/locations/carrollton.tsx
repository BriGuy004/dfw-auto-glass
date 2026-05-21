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

const ENTRY = siteConfig.cities.find((c) => c.slug === "carrollton")!;

const NEIGHBORHOODS = [
  "Old Downtown Carrollton",
  "Hebron",
  "Trinity Mills",
  "Indian Creek",
  "Highland Hills",
  "Castle Hills (sur)",
];

const HIGHWAYS = [
  "I-35E (Stemmons Freeway)",
  "President George Bush Turnpike",
  "Belt Line Road",
  "Sam Rayburn Tollway (SH-121, borde norte)",
];

const ZIPS = ["75006", "75007", "75010"];

const INTRO1 =
  "Carrollton se sitúa a lo largo de la I-35E (Stemmons Freeway), con el President George Bush Turnpike cortando este-oeste por el corazón de la ciudad y Belt Line Road cargando el tráfico de pasajeros más antiguo a través de los vecindarios más viejos. El Sam Rayburn Tollway (SH-121) corre justo al norte a lo largo de la línea de Lewisville, y el tráfico de camiones y carga moviéndose por la I-35E hacia Lewisville y Denton es uno de los productores más confiables de daño por desechos voladores en el norte del metro.";

const INTRO2 =
  `La temporada de granizo corre de marzo a junio en el Norte de Texas, y Carrollton se sitúa en un corredor activo de granizo — las tormentas moviéndose al este por la I-35E pueden dañar parabrisas en Hebron y Trinity Mills en una sola tarde. El calor del verano de junio a septiembre empuja las temperaturas del pavimento más allá de 150°F, lo suficiente para convertir una astilla pequeña en una grieta de extremo a extremo en horas. La combinación mantiene la demanda constante tanto para reparación móvil de astillas como para reemplazo completo de parabrisas, con opciones asistidas por seguro y de pago en efectivo ambas comunes en el mercado de Carrollton. Llame al ${siteConfig.phone.display} para confirmar la cobertura de su dirección.`;

const FAQS = standardCityFaqs("Carrollton");

const DESCRIPTION =
  `Servicio móvil de vidrio automotriz en Carrollton, TX — Old Downtown Carrollton, Hebron, Trinity Mills, Indian Creek. Reemplazo y reparación de parabrisas en su casa u oficina. Llame o envíe un mensaje al ${siteConfig.phone.display}.`;

export const Route = createFileRoute("/es/locations/carrollton")({
  component: LocationPage,
  head: () =>
    buildSeo({
      title:
        "Vidrio Automotriz Carrollton, TX | Reparación y Reemplazo de Parabrisas el Mismo Día",
      description: DESCRIPTION,
      canonical: "/es/locations/carrollton",
      noindex: ENTRY.placeholder ?? false,
      schema: [
        buildBreadcrumbListSchema({
          items: [
            { name: "Inicio", url: "/es", position: 1 },
            { name: "Áreas de Servicio", url: "/es/locations", position: 2 },
            { name: "Carrollton", url: "/es/locations/carrollton", position: 3 },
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
