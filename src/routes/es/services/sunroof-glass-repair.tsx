import { Phone } from "lucide-react";
import { createFileRoute } from "@tanstack/react-router";
import { buildSeo } from "@/lib/seo";
import { siteConfig } from "@/config/site";
import {
  buildServiceSchema,
  buildBreadcrumbListSchema,
  buildFAQPageSchema,
} from "@/lib/schema";
import { services } from "@/data/services";
import { QuoteForm } from "@/components/QuoteForm";

const ENTRY = services.find((s) => s.slug === "sunroof-glass-repair")!;

const SERVICE_DESCRIPTION =
  "Reparación de quemacocos o techo corredizo en Dallas. Servicio especializado para quemacocos agrietados, con goteras o estrellados. Cotizaciones gratis.";

const FAQS = [
  {
    question: "¿La reparación de quemacocos es igual a la del parabrisas?",
    answer:
      "No. El vidrio del quemacocos, el sistema de drenaje, el riel del sello y el mecanismo del motor son todos separados del parabrisas. Muchos talleres generales evitan el trabajo de quemacocos porque las partes y procedimientos son específicos del vehículo. Manejamos el trabajo especializado como un servicio enrutado para vehículos donde tiene sentido.",
  },
  {
    question:
      "Mi quemacocos tiene goteras pero el vidrio no está agrietado. ¿Es un problema de vidrio?",
    answer:
      "A menudo son los tubos de drenaje o el sello, no el vidrio en sí. Los cuatro tubos de drenaje que corren desde la bandeja del quemacocos hacia abajo a través de los pilares hasta el suelo frecuentemente se obstruyen con desechos. Diagnosticaremos la fuente antes de recomendar un reemplazo de vidrio que puede no ser necesario.",
  },
  {
    question:
      "¿Un quemacocos agrietado puede repararse o necesita reemplazo?",
    answer:
      "Depende del tipo de daño y del vehículo. Las astillas pequeñas a veces pueden estabilizarse; las grietas más grandes, vidrio estrellado o daño al marco usualmente requieren reemplazo. Envíe una foto y le diremos qué camino es realista para su quemacocos.",
  },
  {
    question: "¿Cuánto tarda el reemplazo del vidrio del quemacocos?",
    answer:
      "El reemplazo del quemacocos usualmente tarda más que un parabrisas porque el ensamble involucra el riel, motor, drenaje y sello — típicamente de dos a cuatro horas dependiendo del vehículo. Las partes especializadas pueden necesitar pedirse para vehículos menos comunes.",
  },
  {
    question:
      "¿Las instalaciones de quemacocos aftermarket están cubiertas?",
    answer:
      "Los quemacocos aftermarket — instalados después de que el vehículo salió de fábrica — pueden ser más complejos porque la parte usualmente es propietaria del instalador. A veces podemos enrutar esos trabajos, pero la respuesta depende del instalador original y las partes disponibles. Llame con los detalles del vehículo y le diremos lo que encontremos.",
  },
];

export const Route = createFileRoute("/es/services/sunroof-glass-repair")({
  component: ServicePage,
  head: () =>
    buildSeo({
      title:
        "Reparación de Quemacocos Dallas, TX | Reemplazo de Techo Corredizo",
      description: SERVICE_DESCRIPTION,
      canonical: "/es/services/sunroof-glass-repair",
      noindex: ENTRY.placeholder ?? false,
      schema: [
        buildServiceSchema({
          serviceName: "Reparación de Quemacocos",
          serviceDescription: SERVICE_DESCRIPTION,
          areaServed: siteConfig.cities.map((c) => `${c.name}, TX`),
        }),
        buildBreadcrumbListSchema({
          items: [
            { name: "Inicio", url: "/es", position: 1 },
            { name: "Servicios", url: "/es/services", position: 2 },
            {
              name: "Reparación de Quemacocos",
              url: "/es/services/sunroof-glass-repair",
              position: 3,
            },
          ],
        }),
        buildFAQPageSchema({ faqs: FAQS }),
      ],
    }),
});

function ServicePage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <section className="bg-background">
        <div className="mx-auto grid max-w-6xl items-start gap-10 px-4 py-10 md:grid-cols-[1.1fr_0.9fr] md:gap-12 md:py-14">
          <div className="flex flex-col">
            <p className="text-xs font-semibold uppercase tracking-widest text-brand md:text-sm">
              Reparación de Quemacocos en DFW
            </p>
            <h1 className="mt-4 text-3xl font-extrabold leading-tight md:text-5xl">
              Reparación y Reemplazo de Quemacocos en Dallas, TX
            </h1>
            <p className="mt-5 text-base text-muted-foreground md:text-lg">
              ¿Quemacocos agrietado o con goteras? Llame al{" "}
              {siteConfig.phone.display} y lo conectaremos con un operador de
              vidrio automotriz verificado en DFW que maneja el trabajo
              especializado de quemacocos y techo corredizo que muchos talleres
              generales evitan — incluyendo diagnóstico de drenaje y sello.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={`tel:${siteConfig.phone.tel}`}
                className="inline-flex items-center justify-center gap-3 rounded-lg bg-primary px-6 text-primary-foreground shadow-lg hover:bg-primary/90"
                style={{ minHeight: "64px" }}
                aria-label={`Llame ${siteConfig.phone.display}`}
              >
                <Phone className="h-5 w-5" />
                <span className="text-xl font-extrabold tracking-tight">
                  Llame Ahora {siteConfig.phone.display}
                </span>
              </a>
              <a
                href={`sms:${siteConfig.phone.tel}`}
                className="rounded-lg border border-border bg-background px-5 py-3 text-base font-semibold hover:bg-accent"
              >
                Envíe una Foto del Daño
              </a>
            </div>
            <p className="mt-6 text-sm text-muted-foreground">
              Contenido completo de esta página próximamente. Llame ahora para
              una cotización gratis inmediata.
            </p>
          </div>

          <div id="quote" className="scroll-mt-20">
            <QuoteForm source="service:sunroof-glass-repair" />
          </div>
        </div>
      </section>
    </main>
  );
}
