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

const ENTRY = siteConfig.cities.find((c) => c.slug === "lewisville")!;

const NEIGHBORHOODS = [
  "Old Town Lewisville",
  "Lakeside",
  "Vista Ridge",
  "Castle Hills",
  "Highland Village (borde sur)",
  "Hebron 121 Station",
];

const HIGHWAYS = [
  "I-35E (Stemmons Freeway)",
  "Sam Rayburn Tollway (SH-121)",
  "FM 1171 (Main Street)",
  "FM 3040 (Round Grove Road)",
];

const ZIPS = ["75056", "75057", "75067", "75077"];

const INTRO1 =
  "Lewisville se sitúa en la intersección de la I-35E (Stemmons Freeway) y el Sam Rayburn Tollway (SH-121), con la FM 1171 (Main Street) corriendo este-oeste por el núcleo más antiguo y la FM 3040 (Round Grove Road) cargando tráfico entre Old Town y Castle Hills. La combinación de tráfico pesado de camiones norte-sur en la I-35E, tráfico recreativo hacia el lago los fines de semana, y el flujo constante de pasajeros de la SH-121 entre Lewisville y Plano produce una de las exposiciones más constantes a desechos del camino en el perímetro norte del metroplex.";

const INTRO2 =
  `La temporada de granizo corre de marzo a junio en el Norte de Texas, y Lewisville se sitúa en un corredor activo de granizo que atrapa tormentas moviéndose al este desde el Condado de Denton — una sola supercélula puede dañar parabrisas en Vista Ridge y los vecindarios de Lake Lewisville en una tarde. El calor del verano de junio a septiembre empuja las temperaturas del pavimento más allá de 150°F, lo suficiente para convertir una astilla pequeña en una grieta de extremo a extremo en horas. La combinación mantiene la demanda constante tanto para reparación móvil de astillas como para reemplazo completo de parabrisas, con opciones asistidas por seguro y de pago en efectivo ambas comunes en el mercado de Lewisville. Llame al ${siteConfig.phone.display} para confirmar la cobertura de su dirección.`;

const FAQS = standardCityFaqs("Lewisville");

const DESCRIPTION =
  `Servicio móvil de vidrio automotriz en Lewisville, TX — Old Town Lewisville, Lakeside, Vista Ridge, Castle Hills. Reemplazo y reparación de parabrisas en su casa u oficina. Llame o envíe un mensaje al ${siteConfig.phone.display}.`;

export const Route = createFileRoute("/es/locations/lewisville")({
  component: LocationPage,
  head: () =>
    buildSeo({
      title:
        "Vidrio Automotriz Lewisville, TX | Reparación y Reemplazo de Parabrisas el Mismo Día",
      description: DESCRIPTION,
      canonical: "/es/locations/lewisville",
      noindex: ENTRY.placeholder ?? false,
      schema: [
        buildBreadcrumbListSchema({
          items: [
            { name: "Inicio", url: "/es", position: 1 },
            { name: "Áreas de Servicio", url: "/es/locations", position: 2 },
            { name: "Lewisville", url: "/es/locations/lewisville", position: 3 },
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
