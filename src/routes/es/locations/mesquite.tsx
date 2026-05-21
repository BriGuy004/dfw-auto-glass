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

const ENTRY = siteConfig.cities.find((c) => c.slug === "mesquite")!;

const NEIGHBORHOODS = [
  "Downtown Mesquite",
  "Town East",
  "Northwest Mesquite",
  "Skyline",
  "Hagan Hill",
  "Creek Crossing",
];

const HIGHWAYS = [
  "I-635 (LBJ Freeway)",
  "I-30",
  "US-80",
  "Town East Boulevard",
];

const ZIPS = ["75149", "75150", "75180", "75181"];

const INTRO1 =
  "Mesquite se sitúa en la intersección de la I-635 (LBJ Freeway), I-30 y US-80, con Town East Boulevard manejando el tráfico comercial y minorista por el corazón de la ciudad. La combinación del flujo de carga de la I-635 en el lado oeste, el tráfico de pasajeros de la I-30 moviéndose al este hacia Rockwall, y la US-80 cargando camiones de largo recorrido hacia el este de Texas produce una de las exposiciones más densas a desechos de autopista en todo el lado este del metroplex — la razón cotidiana por la que los conductores de Mesquite terminan necesitando trabajo de astilla o parabrisas.";

const INTRO2 =
  `La temporada de granizo corre de marzo a junio en el Norte de Texas, y Mesquite atrapa una buena parte de las tormentas que se mueven al este a través del Condado de Dallas. El calor del verano de junio a septiembre empuja las temperaturas del pavimento más allá de 150°F, lo suficiente para convertir una astilla pequeña en una grieta de extremo a extremo en horas. La combinación mantiene la demanda constante tanto para reparación móvil de astillas como para reemplazo completo de parabrisas, con opciones asistidas por seguro y de pago en efectivo ambas comunes en el mercado de Mesquite. Llame al ${siteConfig.phone.display} para confirmar la cobertura de su dirección.`;

const FAQS = standardCityFaqs("Mesquite");

const DESCRIPTION =
  `Servicio móvil de vidrio automotriz en Mesquite, TX — Town East, Downtown Mesquite, Northwest Mesquite, Skyline. Reemplazo y reparación de parabrisas en su casa u oficina. Llame o envíe un mensaje al ${siteConfig.phone.display}.`;

export const Route = createFileRoute("/es/locations/mesquite")({
  component: LocationPage,
  head: () =>
    buildSeo({
      title:
        "Vidrio Automotriz Mesquite, TX | Reparación y Reemplazo de Parabrisas el Mismo Día",
      description: DESCRIPTION,
      canonical: "/es/locations/mesquite",
      noindex: ENTRY.placeholder ?? false,
      schema: [
        buildBreadcrumbListSchema({
          items: [
            { name: "Inicio", url: "/es", position: 1 },
            { name: "Áreas de Servicio", url: "/es/locations", position: 2 },
            { name: "Mesquite", url: "/es/locations/mesquite", position: 3 },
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
