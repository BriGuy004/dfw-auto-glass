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

const ENTRY = services.find((s) => s.slug === "mobile-auto-glass")!;
const PHONE = siteConfig.phone.display;
const TEL = `tel:${siteConfig.phone.tel}`;
const SMS = `sms:${siteConfig.phone.tel}`;

const SERVICE_DESCRIPTION =
  "Servicio móvil de vidrio automotriz en su casa, oficina o cochera en Dallas, Plano, Frisco, Garland, Irving. El mismo día en muchos casos. Llame o envíe un mensaje al (214) 555-0100.";

const FAQS = [
  {
    question: "¿Dónde pueden realizar el servicio móvil de vidrio automotriz?",
    answer:
      "Su casa, oficina, estacionamiento de apartamentos, obra u otro lugar seguro para estacionar el vehículo. El lugar necesita estar razonablemente nivelado con suficiente espacio para trabajar alrededor del vidrio afectado. Confirmamos que la ubicación funcione cuando reserva.",
  },
  {
    question: "¿El servicio móvil es más caro que ir a un taller?",
    answer:
      "El servicio móvil es la opción por defecto para la mayoría del trabajo que enrutamos, no un costo adicional. Los precios se cotizan por adelantado por teléfono después de que vemos el vehículo y el daño. El trabajo especializado — como ciertas reparaciones de quemacocos o instalaciones en carros clásicos — a veces requiere un entorno más controlado.",
  },
  {
    question: "¿Qué pasa si llueve el día de mi cita?",
    answer:
      "Los adhesivos y resinas no se curan bien con lluvia fuerte o frío extremo, así que podríamos necesitar reprogramar si el clima no coopera. Preferimos reprogramar a hacer el trabajo mal. Si tiene estacionamiento techado — un garaje, una cochera, un deck de oficina — eso a menudo mantiene la cita.",
  },
  {
    question: "¿Necesitan electricidad o agua en la ubicación?",
    answer:
      "No para la mayoría de trabajos. La configuración móvil lleva su propia electricidad y suministros. Las cosas principales que necesitamos son un lugar seguro para estacionar, unos pocos pies de espacio de trabajo alrededor del vidrio afectado y suelo razonablemente nivelado.",
  },
  {
    question: "¿Con cuánta anticipación necesito reservar?",
    answer:
      "El servicio móvil el mismo día está disponible para muchas direcciones de DFW, dependiendo del vehículo, la disponibilidad del vidrio y el horario. El vidrio especializado — vehículos más antiguos, ciertos modelos equipados con ADAS — a veces necesita pedirse, lo que puede agregar un día o dos. Llame o envíe un mensaje y le diremos cómo se ve su trabajo específico.",
  },
];

const RELATED_SERVICES = [
  { slug: "windshield-replacement", name: "Reemplazo de Parabrisas" },
  { slug: "windshield-repair", name: "Reparación de Parabrisas" },
  { slug: "same-day-service", name: "Servicio el Mismo Día" },
  { slug: "side-window-replacement", name: "Reemplazo de Ventana Lateral" },
];

export const Route = createFileRoute("/es/services/mobile-auto-glass")({
  component: ServicePage,
  head: () =>
    buildSeo({
      title:
        "Servicio Móvil de Vidrio Automotriz Dallas, TX | Servicio a Domicilio",
      description: SERVICE_DESCRIPTION,
      canonical: "/es/services/mobile-auto-glass",
      noindex: ENTRY.placeholder ?? false,
      schema: [
        buildServiceSchema({
          serviceName: "Servicio Móvil de Vidrio Automotriz",
          serviceDescription: SERVICE_DESCRIPTION,
          areaServed: siteConfig.cities.map((c) => `${c.name}, TX`),
        }),
        buildBreadcrumbListSchema({
          items: [
            { name: "Inicio", url: "/es", position: 1 },
            { name: "Servicios", url: "/es/services", position: 2 },
            {
              name: "Servicio Móvil de Vidrio Automotriz",
              url: "/es/services/mobile-auto-glass",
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
              Servicio Móvil de Vidrio Automotriz en DFW
            </p>
            <h1 className="mt-4 text-4xl font-extrabold leading-tight md:text-5xl">
              Servicio Móvil de Vidrio Automotriz Dallas, TX — Servicio a
              Domicilio y a la Oficina
            </h1>
            <p className="mt-5 text-lg text-muted-foreground">
              ¿Parabrisas estrellado y sin tiempo para sentarse en un taller?
              El servicio móvil es como se hace ahora la mayoría del trabajo
              de vidrio automotriz en DFW. Llame al {PHONE} y un operador
              verificado va a su casa, oficina o donde sea que el vehículo
              esté estacionado — la mayoría de trabajos manejados el mismo día
              en las diez ciudades que servimos.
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
                Envíe una Foto del Daño
              </a>
            </div>
          </div>
          <div id="quote" className="scroll-mt-20">
            <QuoteForm source="service:mobile-auto-glass" />
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-secondary/30">
        <div className="mx-auto max-w-3xl px-4 py-14">
          <h2 className="text-3xl font-bold">
            ¿Qué es el vidrio automotriz móvil y cuándo lo necesito?
          </h2>
          <div className="mt-4 space-y-4 text-muted-foreground">
            <p>
              Vidrio automotriz móvil significa que el técnico lleva las
              herramientas, los materiales y el vidrio nuevo a su vehículo en
              lugar de que usted maneje el vehículo a un taller. Para los
              conductores de DFW, eso usualmente significa una cita en su
              casa, su estacionamiento de oficina, un garaje de apartamentos
              techado o donde sea que el carro ya esté.
            </p>
            <p>
              Probablemente quiera el servicio móvil cuando: el daño hace que
              manejar sea inseguro o incómodo, no puede pagar las horas que
              tomaría dejar un carro y recogerlo, su único tiempo disponible
              es durante un bloque de trabajo, o vive en un apartamento sin
              una forma conveniente de dejar un vehículo por medio día. El
              móvil también es la opción más simple después de un robo o
              después de daño por clima, cuando el vehículo no debería ser
              manejado a través de la ciudad con el vidrio comprometido.
            </p>
            <p>
              Llame al {PHONE} y le diremos si su trabajo específico es un
              buen ajuste para móvil o si un entorno controlado funcionaría
              mejor.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-background">
        <div className="mx-auto max-w-3xl px-4 py-14">
          <h2 className="text-3xl font-bold">
            ¿Cómo funciona el servicio móvil de vidrio automotriz?
          </h2>
          <div className="mt-4 space-y-4 text-muted-foreground">
            <p>
              El flujo de trabajo móvil está construido para ser autosuficiente
              — el técnico lleva electricidad, suministros y el vidrio
              correcto para el trabajo:
            </p>
            <ol className="ml-5 list-decimal space-y-2">
              <li>
                <span className="font-semibold text-foreground">
                  Recepción por teléfono o mensaje.
                </span>{" "}
                Año, marca, modelo del vehículo, el tipo de daño y la
                dirección. Una foto por mensaje acelera considerablemente la
                cotización.
              </li>
              <li>
                <span className="font-semibold text-foreground">
                  Vidrio y partes confirmadas.
                </span>{" "}
                El vidrio correcto — OEM o equivalente OEM dependiendo del
                vehículo y su preferencia — se consigue antes de que se
                cierre la cita.
              </li>
              <li>
                <span className="font-semibold text-foreground">
                  Configuración móvil en su ubicación.
                </span>{" "}
                El técnico llega, confirma que el espacio de trabajo es
                adecuado, cubre el vehículo y configura las herramientas
                necesarias para el trabajo.
              </li>
              <li>
                <span className="font-semibold text-foreground">
                  Instalación en el sitio.
                </span>{" "}
                La reparación o reemplazo se completa ahí mismo. Para
                reemplazos, el uretano automotriz adhiere el vidrio nuevo a
                la canaleta.
              </li>
              <li>
                <span className="font-semibold text-foreground">
                  Manejo seguro y cualquier calibración requerida.
                </span>{" "}
                La mayoría de uretanos modernos alcanzan el manejo seguro en
                aproximadamente una hora. Si su vehículo requiere
                recalibración ADAS, eso se maneja antes de que se vaya.
              </li>
            </ol>
            <p>
              Llame al {PHONE} para confirmar cómo se ve la cita para su
              vehículo y ubicación específicos.
            </p>
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-secondary/30">
        <div className="mx-auto max-w-3xl px-4 py-14">
          <h2 className="text-3xl font-bold">
            ¿Mi seguro de Texas cubrirá el vidrio automotriz móvil?
          </h2>
          <div className="mt-4 space-y-4 text-muted-foreground">
            <p>
              El servicio móvil generalmente no cambia lo que cubre su seguro
              — la cobertura se adhiere al trabajo en sí, no a dónde sucede
              el trabajo. En muchos casos, las pólizas comprehensivas de auto
              en Texas cubren la reparación o reemplazo de parabrisas, y
              muchas aseguradoras ofrecen un Endoso de Vidrio Automotriz que
              exime el deducible en reparación de astillas. Las coberturas y
              deducibles varían según la póliza y la aseguradora, así que
              vale la pena confirmar con su aseguradora antes de asumir.
            </p>
            <p>
              Los operadores de DFW a los que enrutamos facturan regularmente
              a State Farm, GEICO, Progressive, Allstate, USAA, Liberty
              Mutual, Farmers y Nationwide en trabajos móviles. El pago en
              efectivo también es directo — ambas opciones se cotizan por
              adelantado cuando llama al {PHONE} para que pueda comparar sin
              comprometerse.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-background">
        <div className="mx-auto max-w-5xl px-4 py-14">
          <h2 className="text-3xl font-bold">
            ¿Dónde en DFW proveen los operadores el vidrio automotriz móvil?
          </h2>
          <p className="mt-4 text-muted-foreground">
            El servicio móvil de vidrio automotriz corre en las diez ciudades
            de DFW que cubrimos. La mayoría de direcciones caen dentro de la
            cobertura móvil estándar — llame al {PHONE} para confirmar la
            suya.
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
                  Vidrio Automotriz Móvil en {c.name}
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
            Preguntas Frecuentes sobre Vidrio Automotriz Móvil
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
            ¿Quiere Servicio Móvil? Llame al {PHONE} Ahora.
          </h2>
          <p className="mt-3 opacity-80">
            Vidrio automotriz móvil el mismo día en su casa, oficina o cochera
            en todo DFW.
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
              Envíe una Foto
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
