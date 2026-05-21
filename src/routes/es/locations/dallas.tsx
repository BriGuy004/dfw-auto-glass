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

const ENTRY = siteConfig.cities.find((c) => c.slug === "dallas")!;

const NEIGHBORHOODS = [
  "Downtown",
  "Uptown",
  "Deep Ellum",
  "Bishop Arts",
  "Lakewood",
  "Oak Cliff",
  "Preston Hollow",
  "Norte de Dallas",
  "Este de Dallas",
  "Trinity Groves",
  "Lower Greenville",
  "M Streets",
];

const HIGHWAYS = [
  "Dallas North Tollway",
  "US-75 (Central Expressway)",
  "I-30",
  "I-35E",
  "LBJ (I-635)",
  "Sam Rayburn Tollway",
];

const ZIPS = [
  "75201",
  "75202",
  "75204",
  "75206",
  "75214",
  "75218",
  "75219",
  "75225",
  "75230",
  "75240",
];

const INTRO1 =
  "Dallas se sitúa donde el Dallas North Tollway se encuentra con la I-30, la I-35E y la US-75 (Central Expressway), con la LBJ (I-635) rodeando el lado norte y Woodall Rodgers cortando por el centro. Esa combinación de autopistas interestatales de alto tráfico, camiones de carga de grava moviendo material de construcción en la US-75 y la I-35E, y el movimiento constante de mercancía en la I-30 crea una exposición constante a piedras voladoras y desechos del camino — la razón cotidiana por la que los conductores de Dallas terminan necesitando reparación de parabrisas.";

const INTRO2 =
  `La temporada de granizo corre de marzo a junio en el Norte de Texas, y una sola supercélula puede dañar parabrisas en múltiples vecindarios de Dallas en una tarde. El calor del verano de junio a septiembre empuja las temperaturas del pavimento más allá de 150°F, lo suficiente para convertir una astilla pequeña en una grieta de extremo a extremo en horas. La combinación mantiene la demanda constante tanto para reparación móvil de astillas como para reemplazo completo de parabrisas, con opciones asistidas por seguro y de pago en efectivo ambas comunes en el mercado de Dallas. Llame al ${siteConfig.phone.display} para confirmar la cobertura de su dirección.`;

const FAQS = [
  ...standardCityFaqs("Dallas").slice(0, 1),
  {
    question: "¿Sirven el centro de Dallas?",
    answer:
      "Sí. Los códigos postales del centro 75201 y 75202, Uptown 75204 y el núcleo urbano amplio están todos servidos. La configuración móvil funciona en estacionamientos de oficinas, lotes de condominios y estacionamiento en la calle donde el lugar es seguro y razonablemente nivelado. Las reservas comunes del centro son en garajes de estacionamiento de oficinas, garajes residenciales de condominios y el West End.",
  },
  ...standardCityFaqs("Dallas").slice(1),
];

const DESCRIPTION =
  `Servicio móvil de vidrio automotriz en Dallas, TX — Uptown, Lakewood, Oak Cliff, Norte de Dallas. Reemplazo y reparación de parabrisas en su casa u oficina. Llame o envíe un mensaje al ${siteConfig.phone.display}.`;

export const Route = createFileRoute("/es/locations/dallas")({
  component: LocationPage,
  head: () =>
    buildSeo({
      title:
        "Vidrio Automotriz Dallas, TX | Reparación y Reemplazo de Parabrisas el Mismo Día",
      description: DESCRIPTION,
      canonical: "/es/locations/dallas",
      noindex: ENTRY.placeholder ?? false,
      schema: [
        buildBreadcrumbListSchema({
          items: [
            { name: "Inicio", url: "/es", position: 1 },
            { name: "Áreas de Servicio", url: "/es/locations", position: 2 },
            { name: "Dallas", url: "/es/locations/dallas", position: 3 },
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
