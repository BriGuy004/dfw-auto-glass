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

const ENTRY = services.find((s) => s.slug === "classic-car-glass")!;

const SERVICE_DESCRIPTION =
  "Reemplazo de vidrio para carros clásicos y vintage en Dallas. Búsqueda especializada para vehículos restaurados, empaques de hule, vidrio de estilo original. Cotizaciones gratis.";

const FAQS = [
  {
    question:
      "¿Pueden conseguir vidrio para vehículos más antiguos o vintage?",
    answer:
      "Para muchos vehículos clásicos, sí — aunque el tiempo de búsqueda depende del año, marca y modelo. Algunos vidrios son reproducción, algunos son NOS (new old stock, nuevo de stock viejo) y algunos necesitan venir de un proveedor especializado. Espere un cronograma más largo que un parabrisas moderno y un perfil de precio diferente.",
  },
  {
    question:
      "¿Se reutilizarán los empaques y molduras originales?",
    answer:
      "A veces sí, a menudo no. Muchos vehículos más antiguos usan una instalación con empaque de hule en lugar de adhesivo de uretano, y ese empaque puede estar deteriorado para cuando se reemplaza el vidrio. Los empaques de reemplazo son parte de la conversación cuando llame.",
  },
  {
    question:
      "¿Los vehículos clásicos usan el mismo método de instalación que los carros modernos?",
    answer:
      "No. Los parabrisas modernos se adhieren a la carrocería con uretano. Muchos vehículos pre-1980 usan una instalación de canaleta con empaque de hule. La técnica, las herramientas y el tiempo requerido son diferentes — por eso la mayoría de talleres generales de vidrio automotriz no toman este trabajo.",
  },
  {
    question:
      "¿Y si el vidrio de mi carro clásico es curvo o raro?",
    answer:
      "Los parabrisas curvos, vidrios traseros divididos, ventanas traseras envolventes y otras formas especializadas son comunes en los clásicos. La búsqueda para estos toma más tiempo y el precio refleja la rareza. Llame con el año, marca y modelo y le diremos qué es realista.",
  },
  {
    question:
      "¿Funcionará el servicio móvil para un carro clásico?",
    answer:
      "Para muchas instalaciones de carros clásicos, un entorno más controlado es la decisión correcta — empaques, selladores de estilo original y protección cuidadosa de la carrocería se benefician todos del espacio de trabajo. Seremos honestos sobre si el móvil o el estilo de taller funciona mejor para su vehículo específico.",
  },
];

export const Route = createFileRoute("/es/services/classic-car-glass")({
  component: ServicePage,
  head: () =>
    buildSeo({
      title:
        "Vidrio para Carros Clásicos Dallas, TX | Vidrio Automotriz Vintage",
      description: SERVICE_DESCRIPTION,
      canonical: "/es/services/classic-car-glass",
      noindex: ENTRY.placeholder ?? false,
      schema: [
        buildServiceSchema({
          serviceName: "Vidrio para Carros Clásicos",
          serviceDescription: SERVICE_DESCRIPTION,
          areaServed: siteConfig.cities.map((c) => `${c.name}, TX`),
        }),
        buildBreadcrumbListSchema({
          items: [
            { name: "Inicio", url: "/es", position: 1 },
            { name: "Servicios", url: "/es/services", position: 2 },
            {
              name: "Vidrio para Carros Clásicos",
              url: "/es/services/classic-car-glass",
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
              Vidrio Automotriz para Clásicos en DFW
            </p>
            <h1 className="mt-4 text-3xl font-extrabold leading-tight md:text-5xl">
              Vidrio para Carros Clásicos y Vintage en Dallas, TX
            </h1>
            <p className="mt-5 text-base text-muted-foreground md:text-lg">
              ¿Restaurando un clásico? Llame al {siteConfig.phone.display} y lo
              conectaremos con un operador de vidrio automotriz verificado en
              DFW que ayuda a conseguir vidrio especializado y molduras para
              vehículos más antiguos e instalaciones difíciles de encontrar.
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
            <QuoteForm source="service:classic-car-glass" />
          </div>
        </div>
      </section>
    </main>
  );
}
