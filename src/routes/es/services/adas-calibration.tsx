import { createFileRoute } from "@tanstack/react-router";
import { Phone } from "lucide-react";
import { buildSeo } from "@/lib/seo";
import { siteConfig } from "@/config/site";
import { QuoteForm } from "@/components/QuoteForm";
import {
  buildServiceSchema,
  buildBreadcrumbListSchema,
  buildFAQPageSchema,
} from "@/lib/schema";
import { services } from "@/data/services";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const ENTRY = services.find((s) => s.slug === "adas-calibration")!;
const PHONE = siteConfig.phone.display;
const TEL = `tel:${siteConfig.phone.tel}`;
const SMS = `sms:${siteConfig.phone.tel}`;

const SERVICE_DESCRIPTION =
  "Recalibración ADAS después del reemplazo de parabrisas en todo DFW — Dallas, Plano, Frisco, Garland, Irving. Asistente de carril, frenado automático, control de crucero adaptivo. Llame o envíe un mensaje al (972) 833-8883.";

const FAQS = [
  {
    question: "¿Qué es la calibración ADAS?",
    answer:
      "ADAS — Advanced Driver Assistance Systems (sistemas avanzados de asistencia al conductor) — cubre funciones como mantenimiento de carril, frenado automático de emergencia, control de crucero adaptivo y advertencia de salida de carril. Estas funciones dependen de cámaras y sensores alineados con el parabrisas. Cuando se reemplaza el parabrisas, esas cámaras a menudo necesitan recalibración para que los sistemas de seguridad apunten a la referencia correcta.",
  },
  {
    question:
      "¿Cada vehículo necesita calibración ADAS después de un reemplazo de parabrisas?",
    answer:
      "No. Los vehículos más antiguos sin estos sistemas no necesitan calibración en absoluto. Muchos vehículos más nuevos sí la necesitan — pero cómo, dónde y cuánto tarda depende del año, marca, modelo y características específicas. Cuando su vehículo lo requiere, la calibración se maneja como parte del trabajo.",
  },
  {
    question:
      "¿Cuál es la diferencia entre calibración estática y dinámica?",
    answer:
      "La calibración estática usa objetivos colocados a distancias específicas en un espacio controlado — usualmente en un taller. La calibración dinámica usa una herramienta de escaneo mientras se maneja el vehículo en un camino que cumple los requisitos del fabricante. Algunos vehículos necesitan ambas. El procedimiento del vehículo determina cuál aplica.",
  },
  {
    question: "¿Qué pasa si me salto la calibración ADAS?",
    answer:
      "Saltarse la calibración requerida puede significar que el asistente de carril se desvía, el frenado automático se activa a la distancia incorrecta, o el control de crucero adaptivo lee mal el tráfico — los sistemas de seguridad todavía operan, pero no contra la referencia para la que fueron diseñados. Cuando su vehículo requiere calibración, no es opcional en el sentido de ser seguro saltársela.",
  },
  {
    question: "¿El seguro cubre la calibración ADAS?",
    answer:
      "La mayoría de pólizas comprehensivas que cubren el reemplazo de parabrisas también cubren la calibración como parte del mismo reclamo. La cobertura depende de su póliza y aseguradora — es inteligente confirmar antes de asumir.",
  },
];

const RELATED_SERVICES = [
  { slug: "windshield-replacement", name: "Reemplazo de Parabrisas" },
  { slug: "windshield-repair", name: "Reparación de Parabrisas" },
  { slug: "mobile-auto-glass", name: "Servicio Móvil de Vidrio Automotriz" },
  { slug: "same-day-service", name: "Servicio el Mismo Día" },
];

export const Route = createFileRoute("/es/services/adas-calibration")({
  component: ServicePage,
  head: () =>
    buildSeo({
      title: "Calibración ADAS Dallas, TX | Calibración de Vidrio Automotriz",
      description: SERVICE_DESCRIPTION,
      canonical: "/es/services/adas-calibration",
      noindex: ENTRY.placeholder ?? false,
      schema: [
        buildServiceSchema({
          serviceName: "Calibración ADAS",
          serviceDescription: SERVICE_DESCRIPTION,
          areaServed: siteConfig.cities.map((c) => `${c.name}, TX`),
        }),
        buildBreadcrumbListSchema({
          items: [
            { name: "Inicio", url: "/es", position: 1 },
            { name: "Servicios", url: "/es/services", position: 2 },
            {
              name: "Calibración ADAS",
              url: "/es/services/adas-calibration",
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
              Recalibración ADAS en DFW
            </p>
            <h1 className="mt-4 text-4xl font-extrabold leading-tight md:text-5xl">
              Calibración ADAS Dallas, TX — Después del Reemplazo de Parabrisas
            </h1>
            <p className="mt-5 text-lg text-muted-foreground">
              La mayoría de vehículos 2018 o más nuevos con asistente de
              carril, frenado automático de emergencia o control de crucero
              adaptivo necesitan recalibración de cámara después de que se
              reemplaza el parabrisas. Llame al {PHONE} y le diremos si su
              vehículo específico lo requiere — y lo manejamos como parte del
              trabajo cuando es así.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={TEL}
                className="inline-flex items-center justify-center gap-3 rounded-lg bg-primary px-6 text-primary-foreground shadow-lg hover:bg-primary/90"
                style={{ minHeight: "64px" }}
                aria-label={`Llame ${PHONE}`}
              >
                <Phone className="h-5 w-5" />
                <span className="text-xl font-extrabold tracking-tight">
                  Llame Ahora {PHONE}
                </span>
              </a>
              <a
                href={SMS}
                className="rounded-md border border-border bg-background px-6 py-3 text-lg font-semibold hover:bg-accent"
              >
                Envíe el Año y Modelo del Vehículo
              </a>
            </div>
          </div>
          <div id="quote" className="scroll-mt-20">
            <QuoteForm source="service:adas-calibration" />
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-secondary/30">
        <div className="mx-auto max-w-3xl px-4 py-14">
          <h2 className="text-3xl font-bold">
            ¿Qué es la calibración ADAS y cuándo la necesito?
          </h2>
          <div className="mt-4 space-y-4 text-muted-foreground">
            <p>
              ADAS — Advanced Driver Assistance Systems — es el paraguas para
              las funciones de seguridad que dependen de cámaras y sensores
              apuntados a través del parabrisas: mantenimiento de carril,
              advertencia de salida de carril, frenado automático de
              emergencia, control de crucero adaptivo y advertencia de
              colisión frontal. Las cámaras están físicamente alineadas con un
              punto de referencia en el parabrisas. Cuando se reemplaza el
              parabrisas, esa referencia se mueve, y las cámaras necesitan
              recalibrarse al vidrio nuevo.
            </p>
            <p>
              Generalmente necesita calibración si su vehículo tiene
              cualquiera de esas funciones y se ha reemplazado el parabrisas.
              Tesla Model 3 y Model Y, Lexus RX y ES, Honda Civic y Accord,
              Toyota RAV4 y Camry, Subaru Outback, y la mayoría de vehículos
              europeos de gama alta caen todos en el grupo de vehículos que
              requieren recalibración. El procedimiento específico — estático,
              dinámico o ambos — depende del año, marca, modelo y nivel de
              equipamiento. Los vehículos más antiguos sin funciones ADAS no
              necesitan calibración en absoluto.
            </p>
            <p>
              Si no está seguro de dónde cae su vehículo, llame al {PHONE} con
              el año, marca, modelo y nivel de equipamiento, y podemos decirle
              si la calibración es parte del trabajo.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-background">
        <div className="mx-auto max-w-3xl px-4 py-14">
          <h2 className="text-3xl font-bold">
            ¿Cómo funciona el proceso de calibración ADAS?
          </h2>
          <div className="mt-4 space-y-4 text-muted-foreground">
            <p>
              Hay dos procedimientos de calibración, y un vehículo puede
              necesitar uno o ambos:
            </p>
            <ol className="ml-5 list-decimal space-y-2">
              <li>
                <span className="font-semibold text-foreground">
                  Calibración estática.
                </span>{" "}
                Realizada en un espacio controlado — típicamente un taller con
                piso nivelado, iluminación controlada y suficiente espacio
                para colocar objetivos a las distancias que el procedimiento
                del vehículo requiere. Los objetivos se posicionan frente al
                vehículo, una herramienta de escaneo inicia la calibración, y
                la cámara se alinea a los objetivos de referencia.
              </li>
              <li>
                <span className="font-semibold text-foreground">
                  Calibración dinámica.
                </span>{" "}
                Realizada manejando el vehículo en un camino que cumple los
                requisitos del fabricante — marcas de carril claras, rango de
                velocidad específico y una distancia mínima. La herramienta
                de escaneo ejecuta el procedimiento mientras el vehículo está
                en movimiento.
              </li>
              <li>
                <span className="font-semibold text-foreground">
                  Verificación.
                </span>{" "}
                Después de que se completa la calibración, se borran los
                códigos de diagnóstico y se verifica el sistema. El técnico
                confirma que los sistemas de seguridad están leyendo
                correctamente antes de que el vehículo se le regrese.
              </li>
            </ol>
            <p>
              La calibración agrega tiempo a la cita de reemplazo del
              parabrisas — a menudo de 30 a 90 minutos dependiendo del
              vehículo y el procedimiento. Llame al {PHONE} para confirmar lo
              que su vehículo específico necesita.
            </p>
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-secondary/30">
        <div className="mx-auto max-w-3xl px-4 py-14">
          <h2 className="text-3xl font-bold">
            ¿Mi seguro de Texas cubrirá la calibración ADAS?
          </h2>
          <div className="mt-4 space-y-4 text-muted-foreground">
            <p>
              En la mayoría de casos, sí — cuando una póliza comprehensiva de
              Texas cubre el reemplazo del parabrisas, la calibración
              típicamente es parte del mismo reclamo. Las aseguradoras
              generalmente tratan la calibración como un paso de finalización
              requerido del trabajo de reemplazo en lugar de un servicio
              separado. La cobertura y cómo se factura depende de su póliza y
              aseguradora, así que es inteligente confirmar especificaciones
              con su aseguradora.
            </p>
            <p>
              Los operadores de DFW a los que enrutamos facturan regularmente
              a State Farm, GEICO, Progressive, Allstate, USAA, Liberty
              Mutual, Farmers y Nationwide tanto por el reemplazo como por la
              calibración. Las opciones de pago en efectivo también están
              disponibles — ambas se cotizan por adelantado cuando llama al{" "}
              {PHONE}.
            </p>
            <p>
              Una cosa que vale la pena saber: cuando una aseguradora cubre la
              calibración, pedir vidrio OEM es una conversación particularmente
              razonable. Las cámaras ADAS están diseñadas contra la
              especificación del vidrio original, y la variación aftermarket
              puede afectar qué tan limpiamente se completa la calibración.
              Explicaremos las ventajas y desventajas para su vehículo.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-background">
        <div className="mx-auto max-w-5xl px-4 py-14">
          <h2 className="text-3xl font-bold">
            ¿Dónde en DFW proveen los operadores la calibración ADAS?
          </h2>
          <p className="mt-4 text-muted-foreground">
            La calibración ADAS está disponible como parte del trabajo de
            reemplazo del parabrisas en las diez ciudades de DFW que servimos.
            La calibración estática a veces necesita un espacio controlado en
            lugar de su cochera — le diremos cuál aplica cuando llame al{" "}
            {PHONE}.
          </p>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 md:grid-cols-3">
            {siteConfig.cities.map((c) => (
              <li
                key={c.slug}
                className="rounded-lg border border-border bg-card p-4"
              >
                <a
                  className="font-semibold hover:text-brand hover:underline"
                  href={`/es/locations/${c.slug}`}
                >
                  Calibración ADAS en {c.name}
                </a>
              </li>
            ))}
          </ul>

          <div className="mt-10">
            <h3 className="text-lg font-semibold">Servicios relacionados</h3>
            <ul className="mt-3 flex flex-wrap gap-3">
              {RELATED_SERVICES.map((s) => (
                <li key={s.slug}>
                  <a
                    className="rounded-md border border-border bg-card px-4 py-2 text-sm font-medium hover:text-brand hover:underline"
                    href={`/es/services/${s.slug}`}
                  >
                    {s.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="faq" className="border-t border-border bg-secondary/30">
        <div className="mx-auto max-w-3xl px-4 py-14">
          <h2 className="text-3xl font-bold">
            Preguntas Frecuentes sobre Calibración ADAS
          </h2>
          <Accordion type="single" collapsible className="mt-8">
            {FAQS.map((f, i) => (
              <AccordionItem key={f.question} value={`item-${i}`}>
                <AccordionTrigger className="text-left font-semibold">
                  {f.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {f.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <section
        className="py-14 text-brand-foreground"
        style={{ backgroundColor: "var(--ink)" }}
      >
        <div className="mx-auto max-w-3xl px-4 text-center">
          <h2 className="text-2xl font-bold md:text-3xl">
            ¿Reemplazando un Parabrisas en un Vehículo con ADAS? Llame al{" "}
            {PHONE}.
          </h2>
          <p className="mt-3 opacity-80">
            Le diremos si su vehículo necesita calibración y la manejaremos
            como parte del trabajo cuando sea así.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <a
              href={TEL}
              className="rounded-md bg-brand px-8 py-4 text-lg font-bold text-brand-foreground shadow hover:opacity-90"
            >
              Llame Ahora {PHONE}
            </a>
            <a
              href={SMS}
              className="rounded-md border border-brand-foreground/40 bg-transparent px-8 py-4 text-lg font-bold text-brand-foreground hover:bg-brand-foreground/10"
            >
              Envíe el Año y Modelo
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
