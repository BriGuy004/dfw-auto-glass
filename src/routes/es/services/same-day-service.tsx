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

const ENTRY = services.find((s) => s.slug === "same-day-service")!;

const SERVICE_DESCRIPTION =
  "Reemplazo y reparación de parabrisas el mismo día en Dallas. Servicio de vidrio automotriz de emergencia cuando lo necesita ahora. Despacho móvil en todo DFW.";

const FAQS = [
  {
    question:
      "¿Realmente puedo obtener servicio de parabrisas el mismo día en Dallas?",
    answer:
      "En muchos casos, sí — para vehículos comunes, vidrio común y un tiempo de reserva razonable. Los vehículos especializados, carros más nuevos con mucho ADAS y vidrio menos común a veces requieren pedir partes, lo que agrega un día o dos. Llame o envíe un mensaje y le diremos si su vehículo específico es un candidato para el mismo día.",
  },
  {
    question:
      "¿A qué hora necesito llamar para obtener servicio el mismo día?",
    answer:
      "Más temprano en el día da la mayor flexibilidad. Las llamadas antes de media mañana usualmente obtienen el mismo día. Para media tarde, el mismo día depende de la parte, la ubicación y cómo está la agenda. Las solicitudes fuera de horas se enrutan para la siguiente mañana.",
  },
  {
    question: "¿El servicio el mismo día cuesta más?",
    answer:
      "Para trabajos comunes, no — el servicio móvil el mismo día es el estándar, no un costo adicional. Los vehículos especializados y el trabajo de emergencia fuera de horas pueden tener precios diferentes. La cotización se da por adelantado por teléfono para que no haya sorpresas.",
  },
  {
    question: "¿Necesito estar ahí todo el tiempo?",
    answer:
      "No necesariamente. Una vez que el vehículo está configurado y el técnico confirma que el lugar es correcto, muchos trabajos continúan mientras usted está adentro. Necesitará estar disponible al final para la entrega, el pago y la guía de cuidados posteriores.",
  },
  {
    question: "¿Qué cuenta como emergencia?",
    answer:
      "Un parabrisas estrellado de extremo a extremo cruzando la vista del conductor, una ventana lateral rota en un robo, o vidrio trasero estrellado — cualquier cosa que afecte la visibilidad, seguridad o capacidad de manejar de forma segura. Los trabajos con urgencia de seguridad o clima se priorizan sobre la programación rutinaria.",
  },
];

export const Route = createFileRoute("/es/services/same-day-service")({
  component: ServicePage,
  head: () =>
    buildSeo({
      title:
        "Vidrio Automotriz el Mismo Día Dallas, TX | Servicio de Emergencia",
      description: SERVICE_DESCRIPTION,
      canonical: "/es/services/same-day-service",
      noindex: ENTRY.placeholder ?? false,
      schema: [
        buildServiceSchema({
          serviceName: "Servicio el Mismo Día",
          serviceDescription: SERVICE_DESCRIPTION,
          areaServed: siteConfig.cities.map((c) => `${c.name}, TX`),
        }),
        buildBreadcrumbListSchema({
          items: [
            { name: "Inicio", url: "/es", position: 1 },
            { name: "Servicios", url: "/es/services", position: 2 },
            {
              name: "Servicio el Mismo Día",
              url: "/es/services/same-day-service",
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
              Servicio el Mismo Día en DFW
            </p>
            <h1 className="mt-4 text-3xl font-extrabold leading-tight md:text-5xl">
              Servicio de Vidrio Automotriz el Mismo Día en Dallas, TX
            </h1>
            <p className="mt-5 text-base text-muted-foreground md:text-lg">
              ¿Parabrisas estrellado esta mañana? Llame al{" "}
              {siteConfig.phone.display} y lo conectaremos con un operador de
              vidrio automotriz verificado en DFW que a menudo puede
              atenderlo esta tarde, dependiendo de la disponibilidad del
              vehículo y del vidrio.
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
            <QuoteForm source="service:same-day-service" />
          </div>
        </div>
      </section>
    </main>
  );
}
