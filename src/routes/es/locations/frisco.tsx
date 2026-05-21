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

const ENTRY = siteConfig.cities.find((c) => c.slug === "frisco")!;

const NEIGHBORHOODS = [
  "The Star District",
  "Stonebriar",
  "Frisco Square",
  "Phillips Creek Ranch",
  "Hidden Cove",
  "Plantation Resort",
];

const HIGHWAYS = [
  "Dallas North Tollway",
  "Sam Rayburn Tollway (SH-121)",
  "Preston Road",
  "Main Street (FM 720)",
];

const ZIPS = ["75033", "75034", "75035", "75036", "75068"];

const INTRO1 =
  "Frisco se sitúa en la intersección del Dallas North Tollway y el Sam Rayburn Tollway (SH-121), con Preston Road cargando el tráfico norte-sur por el corazón de la ciudad y Main Street (FM 720) cortando este-oeste por el núcleo más antiguo. El corredor del Tollway en particular ve actividad de construcción sin parar mientras Frisco continúa expandiéndose al norte, y los camiones de carga de grava y camiones de concreto que alimentan esos proyectos producen un flujo constante de daño por desechos voladores en los corredores de autopista.";

const INTRO2 =
  `La temporada de granizo corre de marzo a junio en todo el Condado de Collin, y Frisco se ubica directamente dentro del cinturón de granizo del Norte de Texas — una sola tormenta puede producir cientos de parabrisas dañados en Phillips Creek Ranch y Stonebriar en una tarde. El calor del verano de junio a septiembre empuja las temperaturas del pavimento más allá de 150°F, lo suficiente para convertir una astilla pequeña en una grieta de extremo a extremo en horas. Tanto la reparación móvil de astillas como el reemplazo completo de parabrisas tienen demanda constante en Frisco, con opciones asistidas por seguro y de pago en efectivo ambas comunes. Llame al ${siteConfig.phone.display} para confirmar la cobertura de su dirección.`;

const FAQS = standardCityFaqs("Frisco");

const DESCRIPTION =
  `Servicio móvil de vidrio automotriz en Frisco, TX — Star District, Stonebriar, Phillips Creek Ranch, Frisco Square. Reemplazo y reparación de parabrisas en su casa u oficina. Llame o envíe un mensaje al ${siteConfig.phone.display}.`;

export const Route = createFileRoute("/es/locations/frisco")({
  component: LocationPage,
  head: () =>
    buildSeo({
      title:
        "Vidrio Automotriz Frisco, TX | Reparación y Reemplazo de Parabrisas el Mismo Día",
      description: DESCRIPTION,
      canonical: "/es/locations/frisco",
      noindex: ENTRY.placeholder ?? false,
      schema: [
        buildBreadcrumbListSchema({
          items: [
            { name: "Inicio", url: "/es", position: 1 },
            { name: "Áreas de Servicio", url: "/es/locations", position: 2 },
            { name: "Frisco", url: "/es/locations/frisco", position: 3 },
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
