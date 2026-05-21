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

const ENTRY = siteConfig.cities.find((c) => c.slug === "richardson")!;

const NEIGHBORHOODS = [
  "Telecom Corridor",
  "Canyon Creek",
  "J.J. Pearce",
  "Cottonwood Park",
  "Heights Park",
  "CityLine",
];

const HIGHWAYS = [
  "US-75 (Central Expressway)",
  "President George Bush Turnpike",
  "Belt Line Road",
  "Campbell Road",
];

const ZIPS = ["75080", "75081", "75082", "75083", "75085"];

const INTRO1 =
  "Richardson se sitúa a lo largo de la US-75 (Central Expressway), con el President George Bush Turnpike cortando por el extremo norte y Belt Line Road manejando el tráfico este-oeste a través del núcleo más antiguo de la ciudad. Los campus corporativos del Telecom Corridor y CityLine concentran el tráfico de pasajeros entre semana a lo largo de la US-75, y la construcción a lo largo del Bush Turnpike — que ha sido casi sin parar durante años — produce un suministro regular de daño por desechos voladores en los corredores de autopista.";

const INTRO2 =
  `La temporada de granizo corre de marzo a junio en el Norte de Texas, y las tormentas que suben por la US-75 pueden golpear duro a Richardson — una sola supercélula puede dañar parabrisas en Canyon Creek y el Telecom Corridor en una tarde. El calor del verano de junio a septiembre empuja las temperaturas del pavimento más allá de 150°F, lo suficiente para convertir una astilla pequeña en una grieta de extremo a extremo en horas. La combinación mantiene la demanda constante tanto para reparación móvil de astillas como para reemplazo completo de parabrisas, con opciones asistidas por seguro y de pago en efectivo ambas comunes en el mercado de Richardson. Llame al ${siteConfig.phone.display} para confirmar la cobertura de su dirección.`;

const FAQS = standardCityFaqs("Richardson");

const DESCRIPTION =
  `Servicio móvil de vidrio automotriz en Richardson, TX — Telecom Corridor, CityLine, Canyon Creek, J.J. Pearce. Reemplazo y reparación de parabrisas en su casa u oficina. Llame o envíe un mensaje al ${siteConfig.phone.display}.`;

export const Route = createFileRoute("/es/locations/richardson")({
  component: LocationPage,
  head: () =>
    buildSeo({
      title:
        "Vidrio Automotriz Richardson, TX | Reparación y Reemplazo de Parabrisas el Mismo Día",
      description: DESCRIPTION,
      canonical: "/es/locations/richardson",
      noindex: ENTRY.placeholder ?? false,
      schema: [
        buildBreadcrumbListSchema({
          items: [
            { name: "Inicio", url: "/es", position: 1 },
            { name: "Áreas de Servicio", url: "/es/locations", position: 2 },
            { name: "Richardson", url: "/es/locations/richardson", position: 3 },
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
