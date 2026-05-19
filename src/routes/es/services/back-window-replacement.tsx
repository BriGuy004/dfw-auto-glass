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

const ENTRY = services.find((s) => s.slug === "back-window-replacement")!;

const SERVICE_DESCRIPTION =
  "Reemplazo de ventana trasera en Dallas-Fort Worth. Servicio móvil, reconexión del desempañador incluida. Cotizaciones gratis.";

const FAQS = [
  {
    question:
      "¿La rejilla del desempañador seguirá funcionando después del reemplazo de la ventana trasera?",
    answer:
      "Sí — reconectar correctamente la rejilla del desempañador es parte del reemplazo. El vidrio trasero nuevo viene con la rejilla del desempañador impresa, y las conexiones de cableado del vehículo se reconectan al vidrio nuevo durante la instalación.",
  },
  {
    question:
      "¿Y la antena integrada o la recepción de radio?",
    answer:
      "Muchas ventanas traseras tienen una antena de radio integrada. El vidrio de reemplazo para vehículos que originalmente tenían una usualmente tiene la antena correspondiente integrada. La conexión se reasocia durante la instalación. Si nota un problema de recepción después, díganos — usualmente se rastrea a una conexión olvidada que es rápida de arreglar.",
  },
  {
    question: "¿Cuánto tarda el reemplazo de la ventana trasera?",
    answer:
      "La mayoría de reemplazos de ventana trasera toman de 60 a 90 minutos en el sitio, dependiendo del vehículo. El tiempo de curado del adhesivo es similar al de un parabrisas. Recibirá una guía clara sobre cuándo es seguro manejar y qué evitar por el resto del día.",
  },
  {
    question:
      "Mi ventana trasera se rompió en miles de pedazos — ¿es normal?",
    answer:
      "Sí. El vidrio trasero es templado, así que se rompe en pedazos pequeños por diseño — más seguro que esquirlas grandes. La limpieza incluye una aspirada minuciosa del área de carga, los rieles del asiento y las molduras antes de que entre el vidrio nuevo.",
  },
  {
    question: "¿Puedo manejar con una ventana trasera rota?",
    answer:
      "Viajes cortos con una cubierta plástica temporal a veces son posibles, pero no es buena idea por mucho tiempo. La visibilidad se reduce, el riesgo de robo aumenta y el agua entra al interior con cualquier lluvia. La mayoría de reemplazos de ventana trasera pueden programarse el mismo día o al día siguiente en todo DFW.",
  },
];

export const Route = createFileRoute("/es/services/back-window-replacement")({
  component: ServicePage,
  head: () =>
    buildSeo({
      title: "Reemplazo de Ventana Trasera Dallas, TX | Vidrio Trasero",
      description: SERVICE_DESCRIPTION,
      canonical: "/es/services/back-window-replacement",
      noindex: ENTRY.placeholder ?? false,
      schema: [
        buildServiceSchema({
          serviceName: "Reemplazo de Ventana Trasera",
          serviceDescription: SERVICE_DESCRIPTION,
          areaServed: siteConfig.cities.map((c) => `${c.name}, TX`),
        }),
        buildBreadcrumbListSchema({
          items: [
            { name: "Inicio", url: "/es", position: 1 },
            { name: "Servicios", url: "/es/services", position: 2 },
            {
              name: "Reemplazo de Ventana Trasera",
              url: "/es/services/back-window-replacement",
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
              Reemplazo de Ventana Trasera en DFW
            </p>
            <h1 className="mt-4 text-3xl font-extrabold leading-tight md:text-5xl">
              Reemplazo de Ventana Trasera Dallas, TX — Servicio Móvil el
              Mismo Día
            </h1>
            <p className="mt-5 text-base text-muted-foreground md:text-lg">
              ¿Ventana trasera estrellada? Llame al {siteConfig.phone.display} y
              lo conectaremos con un operador de vidrio automotriz verificado
              en DFW. Instalación móvil con reconexión adecuada de la rejilla
              del desempañador — la mayoría de trabajos manejados el mismo día
              o al día siguiente, en efectivo o con seguro.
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
            <QuoteForm source="service:back-window-replacement" />
          </div>
        </div>
      </section>
    </main>
  );
}
