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

const ENTRY = siteConfig.cities.find((c) => c.slug === "mckinney")!;

const NEIGHBORHOODS = [
  "Historic Downtown McKinney",
  "Adriatica Village",
  "Stonebridge Ranch",
  "Craig Ranch",
  "Eldorado",
  "Tucker Hill",
];

const HIGHWAYS = [
  "US-75 (Central Expressway)",
  "US-380 (University Drive)",
  "Sam Rayburn Tollway (SH-121)",
  "SH-5 (McDonald Street)",
];

const ZIPS = ["75069", "75070", "75071", "75072"];

const INTRO1 =
  "McKinney se sitúa donde la US-75 (Central Expressway) se encuentra con la US-380 (University Drive), con el Sam Rayburn Tollway (SH-121) cargando tráfico este-oeste por el borde sur y la SH-5 (McDonald Street) corriendo por el núcleo histórico. La construcción constante a lo largo de la US-380 mientras McKinney se expande al oeste, combinada con el tráfico pesado de pasajeros y carga en la US-75 que sube desde Plano y Allen, produce el flujo constante de daño por desechos voladores que impulsa la mayoría del trabajo de astillas y grietas para los conductores de McKinney.";

const INTRO2 =
  `La temporada de granizo corre de marzo a junio en todo el Condado de Collin, y McKinney se ubica dentro del tramo más activo del cinturón de granizo del Norte de Texas — una sola supercélula puede dañar parabrisas en Stonebridge Ranch y Craig Ranch en una tarde. El calor del verano de junio a septiembre empuja las temperaturas del pavimento más allá de 150°F, lo suficiente para convertir una astilla pequeña en una grieta de extremo a extremo en horas. La combinación mantiene la demanda constante tanto para reparación móvil de astillas como para reemplazo completo de parabrisas, con opciones asistidas por seguro y de pago en efectivo ambas comunes en el mercado de McKinney. Llame al ${siteConfig.phone.display} para confirmar la cobertura de su dirección.`;

const FAQS = standardCityFaqs("McKinney");

const DESCRIPTION =
  `Servicio móvil de vidrio automotriz en McKinney, TX — Historic Downtown McKinney, Stonebridge Ranch, Adriatica Village, Craig Ranch. Reemplazo y reparación de parabrisas en su casa u oficina. Llame o envíe un mensaje al ${siteConfig.phone.display}.`;

export const Route = createFileRoute("/es/locations/mckinney")({
  component: LocationPage,
  head: () =>
    buildSeo({
      title:
        "Vidrio Automotriz McKinney, TX | Reparación y Reemplazo de Parabrisas el Mismo Día",
      description: DESCRIPTION,
      canonical: "/es/locations/mckinney",
      noindex: ENTRY.placeholder ?? false,
      schema: [
        buildBreadcrumbListSchema({
          items: [
            { name: "Inicio", url: "/es", position: 1 },
            { name: "Áreas de Servicio", url: "/es/locations", position: 2 },
            { name: "McKinney", url: "/es/locations/mckinney", position: 3 },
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
