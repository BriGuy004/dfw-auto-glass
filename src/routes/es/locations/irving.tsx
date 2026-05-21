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

const ENTRY = siteConfig.cities.find((c) => c.slug === "irving")!;

const NEIGHBORHOODS = [
  "Las Colinas",
  "Valley Ranch",
  "Downtown Irving",
  "MacArthur Park",
  "Hackberry Creek",
  "South Irving",
];

const HIGHWAYS = [
  "I-635 (LBJ Freeway)",
  "I-35E (Stemmons Freeway)",
  "SH-114",
  "President George Bush Turnpike",
];

const ZIPS = ["75038", "75039", "75060", "75061", "75062", "75063"];

const INTRO1 =
  "Irving se sitúa en la intersección de la I-635 (LBJ Freeway), I-35E (Stemmons) y SH-114, con el President George Bush Turnpike cortando por el extremo norte y el Aeropuerto Internacional DFW bordeando el lado oeste. Esa combinación — carga de la LBJ, tráfico hacia el aeropuerto en la SH-114, y construcción constante a lo largo del corredor de la SH-114 a través de Las Colinas — produce una de las exposiciones más constantes a desechos de autopista en todo DFW, por lo que los conductores de Irving tienden a ver el daño de astillas y grietas como un problema recurrente en lugar de único.";

const INTRO2 =
  `La temporada de granizo corre de marzo a junio en el Norte de Texas, y las tormentas que se mueven al este por la I-35E pueden agrupar daño en Las Colinas y Valley Ranch en una sola tarde. El calor del verano de junio a septiembre empuja las temperaturas del pavimento más allá de 150°F, lo suficiente para convertir una astilla pequeña en una grieta de extremo a extremo en horas. La combinación mantiene la demanda constante tanto para reparación móvil de astillas como para reemplazo completo de parabrisas, con opciones asistidas por seguro y de pago en efectivo ambas comunes en el mercado de Irving. Llame al ${siteConfig.phone.display} para confirmar la cobertura de su dirección.`;

const FAQS = standardCityFaqs("Irving");

const DESCRIPTION =
  `Servicio móvil de vidrio automotriz en Irving, TX — Las Colinas, Valley Ranch, Downtown Irving, MacArthur Park. Reemplazo y reparación de parabrisas en su casa u oficina. Llame o envíe un mensaje al ${siteConfig.phone.display}.`;

export const Route = createFileRoute("/es/locations/irving")({
  component: LocationPage,
  head: () =>
    buildSeo({
      title:
        "Vidrio Automotriz Irving, TX | Reparación y Reemplazo de Parabrisas el Mismo Día",
      description: DESCRIPTION,
      canonical: "/es/locations/irving",
      noindex: ENTRY.placeholder ?? false,
      schema: [
        buildBreadcrumbListSchema({
          items: [
            { name: "Inicio", url: "/es", position: 1 },
            { name: "Áreas de Servicio", url: "/es/locations", position: 2 },
            { name: "Irving", url: "/es/locations/irving", position: 3 },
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
