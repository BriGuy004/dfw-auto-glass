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

const ENTRY = siteConfig.cities.find((c) => c.slug === "garland")!;

const NEIGHBORHOODS = [
  "Firewheel",
  "Downtown Garland",
  "Duck Creek",
  "Embree",
  "Área de Lake Ray Hubbard",
  "South Garland",
];

const HIGHWAYS = [
  "I-635 (LBJ Freeway)",
  "I-30",
  "President George Bush Turnpike",
  "Northwest Highway (Loop 12)",
];

const ZIPS = ["75040", "75041", "75042", "75043", "75044"];

const INTRO1 =
  "Garland se sitúa en el punto de encuentro de la I-635 (LBJ Freeway), I-30 y el President George Bush Turnpike, con la Northwest Highway (Loop 12) alimentando tráfico desde el oeste de Dallas. Esa combinación de tráfico de carga del lado norte de la LBJ, flujo de pasajeros este-oeste por la I-30 hacia Lake Ray Hubbard, y el volumen pesado de camiones en el Bush Turnpike genera exposición constante a piedras voladoras y desechos del camino — la causa cotidiana de las astillas y grietas que los conductores de Garland terminan trayéndonos.";

const INTRO2 =
  `La temporada de granizo corre de marzo a junio en el Norte de Texas, y Garland se sitúa en uno de los corredores de granizo más activos al este de Dallas — una sola supercélula entrando por la I-30 puede dañar parabrisas en Firewheel y los vecindarios de Lake Ray Hubbard en una sola tarde. El calor del verano de junio a septiembre empuja las temperaturas del pavimento más allá de 150°F, lo suficiente para convertir una astilla pequeña en una grieta de extremo a extremo en horas. La combinación mantiene la demanda constante tanto para reparación móvil de astillas como para reemplazo completo de parabrisas, con opciones asistidas por seguro y de pago en efectivo ambas comunes en el mercado de Garland. Llame al ${siteConfig.phone.display} para confirmar la cobertura de su dirección.`;

const FAQS = standardCityFaqs("Garland");

const DESCRIPTION =
  `Servicio móvil de vidrio automotriz en Garland, TX — Firewheel, Downtown Garland, área de Lake Ray Hubbard, Duck Creek. Reemplazo y reparación de parabrisas en su casa u oficina. Llame o envíe un mensaje al ${siteConfig.phone.display}.`;

export const Route = createFileRoute("/es/locations/garland")({
  component: LocationPage,
  head: () =>
    buildSeo({
      title:
        "Vidrio Automotriz Garland, TX | Reparación y Reemplazo de Parabrisas el Mismo Día",
      description: DESCRIPTION,
      canonical: "/es/locations/garland",
      noindex: ENTRY.placeholder ?? false,
      schema: [
        buildBreadcrumbListSchema({
          items: [
            { name: "Inicio", url: "/es", position: 1 },
            { name: "Áreas de Servicio", url: "/es/locations", position: 2 },
            { name: "Garland", url: "/es/locations/garland", position: 3 },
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
