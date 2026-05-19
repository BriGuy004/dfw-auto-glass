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

const ENTRY = services.find((s) => s.slug === "commercial-fleet-glass")!;

const SERVICE_DESCRIPTION =
  "Servicio de vidrio automotriz para flotas comerciales en Dallas. Precios por volumen, mantenimiento programado, cuentas de facturación para flotas de entrega, contratistas y servicio.";

const FAQS = [
  {
    question: "¿Establecen cuentas de facturación para flotas?",
    answer:
      "Sí. La facturación de flotas — incluyendo facturación mensual consolidada, portales de gerentes de flota e incorporación como proveedor aprobado — es parte de cómo se enruta el trabajo de flotas. La configuración exacta depende del tamaño de la flota y cómo el operador receptor maneja la facturación. Lo explicaremos en la primera llamada.",
  },
  {
    question:
      "¿Pueden programar trabajo de vidrio recurrente o de mantenimiento programado?",
    answer:
      "Sí. Muchas flotas de entrega, servicio y contratistas prefieren ventanas de inspección y reemplazo programadas que eviten sacar vehículos de servicio inesperadamente. Los ciclos, ubicaciones y tiempos se coordinan con el gerente de flota.",
  },
  {
    question: "¿Con qué tipos de flotas trabajan?",
    answer:
      "Entrega (última milla, paquetería, comida), servicio (climatización, plomería, eléctrica), contratistas, viajes compartidos y flotas corporativas — donde sea que un vehículo fuera de servicio por un día sea un costo real. Nos ajustamos al tipo de trabajo que hace el vehículo.",
  },
  {
    question:
      "¿Puede un técnico ir a nuestra instalación u obra?",
    answer:
      "Sí. La mayoría del trabajo de flota se realiza en el sitio en el patio, depósito o ubicación de trabajo del cliente para evitar mover vehículos. El acceso, espacio de trabajo y tiempo se coordinan con el contacto de la flota.",
  },
  {
    question: "¿Qué hay de las reparaciones de flota de emergencia?",
    answer:
      "La respuesta el mismo día está disponible para muchas direcciones de DFW para vidrio de flota de emergencia — parabrisas roto, vidrio lateral destrozado después de un robo, daño en ventana trasera. Los precios y el tiempo de respuesta dependen del vehículo y la parte.",
  },
];

export const Route = createFileRoute("/es/services/commercial-fleet-glass")({
  component: ServicePage,
  head: () =>
    buildSeo({
      title:
        "Vidrio Automotriz para Flotas Comerciales Dallas, TX | Precios por Volumen",
      description: SERVICE_DESCRIPTION,
      canonical: "/es/services/commercial-fleet-glass",
      noindex: ENTRY.placeholder ?? false,
      schema: [
        buildServiceSchema({
          serviceName: "Vidrio para Flota Comercial",
          serviceDescription: SERVICE_DESCRIPTION,
          areaServed: siteConfig.cities.map((c) => `${c.name}, TX`),
        }),
        buildBreadcrumbListSchema({
          items: [
            { name: "Inicio", url: "/es", position: 1 },
            { name: "Servicios", url: "/es/services", position: 2 },
            {
              name: "Vidrio para Flota Comercial",
              url: "/es/services/commercial-fleet-glass",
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
              Vidrio Automotriz para Flotas en DFW
            </p>
            <h1 className="mt-4 text-3xl font-extrabold leading-tight md:text-5xl">
              Vidrio Automotriz para Flotas Comerciales en Dallas, TX
            </h1>
            <p className="mt-5 text-base text-muted-foreground md:text-lg">
              ¿Maneja una flota? Llame al {siteConfig.phone.display} y lo
              conectaremos con un operador de vidrio automotriz verificado en
              DFW que apoya cuentas de facturación, trabajo programado y
              respuesta rápida para vehículos que no pueden quedarse
              detenidos.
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
            <QuoteForm source="service:commercial-fleet-glass" />
          </div>
        </div>
      </section>
    </main>
  );
}
