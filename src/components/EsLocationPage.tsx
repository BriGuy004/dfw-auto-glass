import { Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { QuoteForm } from "@/components/QuoteForm";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const PHONE = siteConfig.phone.display;
const TEL = `tel:${siteConfig.phone.tel}`;
const SMS = `sms:${siteConfig.phone.tel}`;

const SERVICES_IN_CITY = [
  {
    slug: "windshield-replacement",
    name: "Reemplazo de Parabrisas",
    body: "Reemplazo completo de parabrisas para carros, camionetas, SUV y vehículos especializados. La mayoría de instalaciones toman de 60 a 90 minutos más el tiempo de manejo seguro.",
  },
  {
    slug: "windshield-repair",
    name: "Reparación de Parabrisas",
    body: "Reparación de astillas y grietas cortas, a menudo completada en aproximadamente 30 minutos en el sitio. Detiene la extensión del daño con el calor de Texas.",
  },
  {
    slug: "mobile-auto-glass",
    name: "Servicio Móvil de Vidrio Automotriz",
    body: "Servicio en su casa, oficina, estacionamiento de apartamentos u obra. El móvil es la opción por defecto para la mayoría de trabajos, no un costo adicional.",
  },
  {
    slug: "side-window-replacement",
    name: "Reemplazo de Ventana Lateral",
    body: "Reemplazo de vidrio templado de puerta y vidrio de cuarto después de robos o accidentes, con aspirado completo de la cavidad de la puerta.",
  },
  {
    slug: "back-window-replacement",
    name: "Reemplazo de Ventana Trasera",
    body: "Reemplazo de vidrio trasero con reconexión adecuada de la rejilla del desempañador y manejo de antena integrada.",
  },
  {
    slug: "sunroof-glass-repair",
    name: "Reparación de Quemacocos",
    body: "Trabajo de vidrio de quemacocos y techo corredizo, incluyendo diagnóstico de drenaje y sello que muchos talleres generales evitan.",
  },
  {
    slug: "adas-calibration",
    name: "Calibración ADAS",
    body: "Recalibración estática y dinámica para asistente de carril, frenado automático y control de crucero adaptivo — cuando su vehículo lo requiera.",
  },
  {
    slug: "same-day-service",
    name: "Servicio el Mismo Día",
    body: "Despacho de emergencia para vehículos comunes cuando llama temprano en el día. El vidrio especializado puede necesitar pedirse.",
  },
  {
    slug: "commercial-fleet-glass",
    name: "Vidrio para Flota Comercial",
    body: "Trabajo de vidrio programado y de emergencia para flotas de entrega, servicio, contratistas y corporativas. Cuentas de facturación disponibles.",
  },
  {
    slug: "classic-car-glass",
    name: "Vidrio para Carros Clásicos",
    body: "Búsqueda de vidrio vintage, instalación de empaques y procedimientos de canaleta para vehículos pre-1980.",
  },
];

export interface EsLocationProps {
  city: { slug: string; name: string };
  neighborhoods: string[];
  highways: string[];
  zips: string[];
  intro1: string; // Translated H2#1 first paragraph
  intro2: string; // Translated H2#1 second paragraph (hail/heat)
  faqs: { question: string; answer: string }[];
}

export function EsLocationPage({
  city,
  neighborhoods,
  highways,
  zips,
  intro1,
  intro2,
  faqs,
}: EsLocationProps) {
  return (
    <main className="min-h-screen bg-background text-foreground">
      {/* Hero */}
      <section className="bg-background">
        <div className="mx-auto grid max-w-6xl items-start gap-10 px-4 py-10 md:grid-cols-[1.1fr_0.9fr] md:gap-12 md:py-14">
          <div className="flex flex-col">
            <p className="text-xs font-semibold uppercase tracking-widest text-brand md:text-sm">
              Sirviendo {city.name}, TX y DFW
            </p>
            <h1 className="mt-4 text-4xl font-extrabold leading-tight md:text-5xl">
              Vidrio Automotriz {city.name}, TX — Reparación y Reemplazo de
              Parabrisas el Mismo Día
            </h1>
            <p className="mt-5 text-lg text-muted-foreground">
              ¿Parabrisas estrellado o roto en {city.name}? Llame al {PHONE} y
              lo conectaremos con un operador local verificado de vidrio
              automotriz en {city.name}. Servicio móvil en su casa, oficina o
              cochera — la mayoría de trabajos manejados el mismo día, en
              efectivo o con seguro.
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
            <QuoteForm source={`city:${city.slug}`} />
          </div>
        </div>
      </section>

      {/* H2 #1: Where we serve */}
      <section className="border-t border-border bg-secondary/30">
        <div className="mx-auto max-w-5xl px-4 py-14">
          <h2 className="text-3xl font-bold">
            ¿Dónde en {city.name} servimos?
          </h2>
          <p className="mt-4 text-muted-foreground">{intro1}</p>
          <p className="mt-4 text-muted-foreground">{intro2}</p>

          <div className="mt-8 grid gap-8 md:grid-cols-3">
            <div>
              <h3 className="text-lg font-semibold">
                Vecindarios de {city.name}
              </h3>
              <ul className="mt-3 space-y-1 text-muted-foreground">
                {neighborhoods.map((n) => (
                  <li key={n}>{n}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold">Autopistas y corredores</h3>
              <ul className="mt-3 space-y-1 text-muted-foreground">
                {highways.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold">
                Códigos postales de {city.name}
              </h3>
              <ul className="mt-3 space-y-1 text-muted-foreground">
                {zips.map((z) => (
                  <li key={z}>{z}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* H2 #2: Services */}
      <section className="bg-background">
        <div className="mx-auto max-w-5xl px-4 py-14">
          <h2 className="text-3xl font-bold">
            ¿Qué servicios de vidrio automotriz proveen los operadores en{" "}
            {city.name}?
          </h2>
          <p className="mt-4 text-muted-foreground">
            Desde una pequeña astilla por una piedra en la carretera hasta un
            parabrisas estrellado después de una tormenta de granizo del Norte
            de Texas, los operadores de {city.name} con los que conectamos a
            los conductores manejan todo el rango de trabajo de vidrio
            automotriz. Llame al {PHONE} para una consulta telefónica, o envíe
            por mensaje una foto del daño y el año, marca y modelo del
            vehículo.
          </p>
          <ul className="mt-8 grid gap-4 md:grid-cols-2">
            {SERVICES_IN_CITY.map((s) => (
              <li
                key={s.slug}
                className="rounded-xl border border-border bg-card p-5"
              >
                <h3 className="text-lg font-bold">
                  <a
                    className="hover:text-brand hover:underline"
                    href={`/es/services/${s.slug}`}
                  >
                    {s.name}
                  </a>
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">{s.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* H2 #3: Insurance */}
      <section className="border-t border-border bg-secondary/30">
        <div className="mx-auto max-w-3xl px-4 py-14">
          <h2 className="text-3xl font-bold">
            ¿El seguro de Texas cubrirá el daño del parabrisas?
          </h2>
          <div className="mt-4 space-y-4 text-muted-foreground">
            <p>
              En muchos casos, sí. Las pólizas comprehensivas de auto en
              Texas a menudo cubren la reparación o reemplazo del parabrisas, y
              muchas aseguradoras ofrecen un Endoso de Vidrio Automotriz
              separado que exime el deducible en la reparación de astillas. La
              cobertura depende de su póliza y aseguradora, así que es
              inteligente confirmar antes de asumir.
            </p>
            <p>
              Los operadores de {city.name} a los que enrutamos facturan
              regularmente a State Farm, GEICO, Progressive, Allstate, USAA,
              Liberty Mutual, Farmers y Nationwide. Si prefiere pagar en
              efectivo y saltarse el proceso de reclamos por completo — lo
              que algunos conductores de {city.name} prefieren cuando el
              deducible está cerca del costo de reemplazo — ambas opciones se
              cotizan por adelantado. Llame al {PHONE} y explicaremos lo que
              probablemente tenga más sentido para su situación.
            </p>
            <p>
              Los conductores de Texas también generalmente tienen la opción
              de solicitar vidrio OEM en la mayoría de vehículos cuando una
              aseguradora está pagando el trabajo. Las aseguradoras a veces
              eligen vidrio aftermarket por razones de costo, pero la elección
              usualmente es suya — una consideración particular para vehículos
              equipados con ADAS, donde la calibración de la cámara y las
              especificaciones del vidrio original están estrechamente
              vinculadas. Cuando llame, las ventajas y desventajas entre
              vidrio OEM y equivalente OEM para su vehículo específico son
              parte de la conversación.
            </p>
          </div>
        </div>
      </section>

      {/* H2 #4: FAQ */}
      <section id="faq" className="bg-background">
        <div className="mx-auto max-w-3xl px-4 py-14">
          <h2 className="text-3xl font-bold">
            Preguntas Frecuentes de Vidrio Automotriz en {city.name}
          </h2>
          <Accordion type="single" collapsible className="mt-8">
            {faqs.map((f, i) => (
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

      {/* Final CTA */}
      <section
        className="py-14 text-brand-foreground"
        style={{ backgroundColor: "var(--ink)" }}
      >
        <div className="mx-auto max-w-3xl px-4 text-center">
          <h2 className="text-2xl font-bold md:text-3xl">
            ¿Parabrisas Estrellado en {city.name}? Llame Ahora.
          </h2>
          <p className="mt-3 opacity-80">
            Servicio móvil el mismo día en los vecindarios de {city.name}.
            Opciones en efectivo o con seguro cotizadas por adelantado.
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

// Standard set of city FAQs in Spanish — most cities re-use these with only
// the city name swapped in. Pass a custom array to EsLocationPage if a city
// needs different answers.
export function standardCityFaqs(cityName: string) {
  return [
    {
      question: `¿Qué tan rápido puede salir alguien en ${cityName}?`,
      answer: `El servicio móvil el mismo día está disponible para muchas direcciones en ${cityName}, dependiendo del vehículo, la disponibilidad del vidrio y la hora que llame. Las llamadas antes de media mañana tienen la mayor flexibilidad para programación el mismo día. Llame al (214) 555-0100 y le diremos cómo se ve su trabajo específico.`,
    },
    {
      question: "¿Mi seguro lo cubrirá?",
      answer: `En muchos casos, sí. Las pólizas comprehensivas de auto en Texas a menudo cubren la reparación o reemplazo del parabrisas, y muchas aseguradoras ofrecen un Endoso de Vidrio Automotriz separado que exime el deducible en la reparación de astillas. La cobertura depende de su póliza y aseguradora, así que es inteligente confirmar antes de asumir. Los operadores a los que enrutamos facturan regularmente a State Farm, GEICO, Progressive, Allstate, USAA, Liberty Mutual, Farmers y Nationwide.`,
    },
    {
      question:
        "¿Cuánto tarda el reemplazo móvil de parabrisas?",
      answer:
        "La mayoría de reemplazos toman de 60 a 90 minutos en el sitio, seguidos por el tiempo de manejo seguro una vez que el adhesivo se asienta. Si su vehículo requiere recalibración ADAS, espere tiempo adicional. La mayoría de trabajos se completan en aproximadamente dos horas, dependiendo del vehículo y el trabajo involucrado.",
    },
    {
      question: `¿Hacen servicio el mismo día en ${cityName}?`,
      answer: `Para vehículos comunes y vidrio común, sí — el servicio móvil el mismo día es la opción por defecto en lugar de un costo adicional. Los vehículos especializados, carros más antiguos y modelos más nuevos con mucho ADAS a veces necesitan que se pidan partes, lo que puede agregar un día. Llame al (214) 555-0100 y le diremos si su vehículo es un candidato para el mismo día.`,
    },
    {
      question: `¿Los operadores de vidrio automotriz en ${cityName} están con licencia y asegurados?`,
      answer: `Los operadores de vidrio automotriz en ${cityName} con los que conectamos a los conductores tienen el seguro y las credenciales estándar esperadas para el trabajo de vidrio automotriz en Texas. Dallas Windshield and Auto Glass Pros es un servicio de enrutamiento de prospectos; la instalación en sí la realiza el operador local con el que lo conectamos. Los detalles del operador se confirman antes del despacho.`,
    },
    {
      question:
        "¿Qué pasa si manejo un Tesla, Lexus u otro vehículo con ADAS?",
      answer:
        "La mayoría de vehículos 2018 o más nuevos con cámaras montadas en el parabrisas para asistente de carril, frenado automático de emergencia o control de crucero adaptivo necesitan recalibración después de un reemplazo del parabrisas. Tesla Model 3 y Model Y, Lexus RX y ES, Honda Civic y Accord, Toyota RAV4 y Camry, y la mayoría de vehículos europeos de gama alta caen en esta categoría. Cuando su vehículo lo requiere, la calibración se maneja como parte del trabajo.",
    },
  ];
}
