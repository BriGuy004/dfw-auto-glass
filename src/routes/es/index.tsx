import { createFileRoute } from "@tanstack/react-router";
import { Phone } from "lucide-react";
import { buildSeo } from "@/lib/seo";
import { siteConfig } from "@/config/site";
import { visibleServices } from "@/data/services";
import { cities } from "@/data/cities";
import { buildFAQPageSchema } from "@/lib/schema";
import { QuoteForm } from "@/components/QuoteForm";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const PHONE = siteConfig.phone.display;
const TEL = `tel:${siteConfig.phone.tel}`;

const SERVICE_ES: Record<string, { name: string; tagline: string }> = {
  "windshield-replacement": {
    name: "Reemplazo de Parabrisas",
    tagline:
      "¿Parabrisas estrellado o roto? Reemplazamos su parabrisas con vidrio de especificación OEM y recalibración adecuada cuando su vehículo lo requiera — a menudo el mismo día que llame.",
  },
  "windshield-repair": {
    name: "Reparación de Astillas y Grietas",
    tagline:
      "¿Astilla o grieta corta? Reparamos muchos parabrisas en aproximadamente 30 minutos, y el seguro a menudo ayuda a reducir el costo de su bolsillo.",
  },
  "side-window-replacement": {
    name: "Reemplazo de Ventana Lateral",
    tagline:
      "¿Ventana lateral rota por un robo o accidente? Aspiramos el vidrio e instalamos vidrio templado nuevo, a menudo el mismo día.",
  },
  "back-window-replacement": {
    name: "Reemplazo de Ventana Trasera",
    tagline:
      "¿Vidrio trasero estrellado? Lo reemplazamos y reconectamos correctamente la rejilla del desempañador para que funcione como debe.",
  },
  "sunroof-glass-repair": {
    name: "Reparación de Quemacocos",
    tagline:
      "¿Quemacocos agrietado o con goteras? Manejamos el trabajo de vidrio especializado que muchos talleres generales evitan.",
  },
  "adas-calibration": {
    name: "Calibración ADAS",
    tagline:
      "Muchos vehículos modernos necesitan recalibración de cámara después del reemplazo del parabrisas. Lo manejamos correctamente cuando su vehículo lo requiera.",
  },
  "mobile-auto-glass": {
    name: "Servicio Móvil",
    tagline:
      "Vamos a usted — casa, oficina, cochera, estacionamiento u obra. La mayoría de ubicaciones en Metroplex de Dallas las cubrimos el mismo día.",
  },
  "same-day-service": {
    name: "Servicio el Mismo Día",
    tagline:
      "¿Daño esta mañana? A menudo podemos atenderlo esta tarde, dependiendo del vehículo y la disponibilidad del vidrio.",
  },
  "commercial-fleet-glass": {
    name: "Flota Comercial",
    tagline:
      "¿Maneja una flota? Apoyamos cuentas de facturación, trabajo programado y respuesta rápida para vehículos que no pueden quedarse detenidos.",
  },
  "classic-car-glass": {
    name: "Vidrio para Carros Clásicos",
    tagline:
      "¿Restaurando un carro vintage? Le ayudamos a conseguir vidrio especializado y molduras para vehículos más antiguos e instalaciones difíciles de encontrar.",
  },
};

const CITY_DESCRIPTIONS: Record<string, string> = {
  dallas: "Uptown, Lakewood, Oak Cliff, Norte de Dallas",
  plano: "Willow Bend, Legacy, todas las principales subdivisiones",
  garland:
    "Reparación y reemplazo móvil de parabrisas en Garland y Rowlett",
  mesquite:
    "Servicio de parabrisas el mismo día en los vecindarios de Mesquite",
  richardson: "Telecom Corridor, área de UTD",
  carrollton: "Incluye Farmers Branch y Addison",
  irving: "Las Colinas, área del Aeropuerto Metroplex de Dallas",
  lewisville: "Flower Mound, Castle Hills, The Colony",
};

const WHY_CARDS = [
  {
    title: "Servicio Móvil — Vamos a Usted",
    body: "Usted no debería tener que perder medio día para arreglar un parabrisas. Nuestra configuración móvil nos permite encontrarnos con usted en casa, en el trabajo o donde sea que su vehículo esté estacionado de forma segura. Sin sala de espera, sin un segundo viaje, sin interrupciones innecesarias.",
  },
  {
    title: "Precios Directos",
    body: "Algunos conductores prefieren usar el seguro. Otros prefieren pagar en efectivo y mantener el proceso simple. Cotizamos ambos claramente cuando es posible, explicamos qué afecta usualmente el precio y le ayudamos a elegir la opción que tenga más sentido para su situación.",
  },
  {
    title: "Recalibración Cuando Sea Necesario",
    body: "Si su vehículo usa cámaras montadas en el parabrisas para asistente de carril, soporte de frenado u otras funciones de seguridad, el reemplazo puede requerir recalibración. Lo tomamos en cuenta cuando sea necesario para que los sistemas vinculados al vidrio queden configurados correctamente.",
  },
  {
    title: "Servicio el Mismo Día en Todo Metroplex de Dallas",
    body: "Un parabrisas estrellado puede convertirse rápidamente en un problema mayor, especialmente con el calor de Texas. Cuando la programación lo permite, ofrecemos citas móviles el mismo día en todo Metroplex de Dallas y mantenemos espacio disponible para llamadas urgentes.",
  },
];

const STEPS = [
  {
    title: "Llame o Envíe una Foto",
    body: `Llame al ${PHONE}, o envíenos por mensaje una foto del daño y el año, marca y modelo de su vehículo. Usualmente respondemos dentro de 15 minutos durante horas laborales.`,
  },
  {
    title: "Obtenga una Cotización al Instante",
    body: `Cotizamos la mayoría de trabajos por teléfono después de ver el daño y los detalles de su vehículo. Sin el "le llamaremos después" — solo precios directos en efectivo y con seguro.`,
  },
  {
    title: "Vamos a Usted",
    body: "Nuestro técnico móvil se encuentra con usted en su casa, oficina o donde sea que su vehículo esté estacionado de forma segura. La mayoría de reemplazos tardan 60-90 minutos; muchas reparaciones de astillas tardan aproximadamente 30 minutos.",
  },
  {
    title: "Maneje el Mismo Día",
    body: "La mayoría de reemplazos están listos para manejar de forma segura aproximadamente 60 minutos después de la instalación. Le explicaremos el tiempo de curado, los cuidados posteriores y qué evitar por el resto del día.",
  },
];

const VEHICLES = [
  "Ford F-150",
  "Chevy Silverado",
  "RAM 1500",
  "Toyota Camry",
  "Honda Civic",
  "Honda Accord",
  "Toyota RAV4",
  "Chevy Tahoe",
  "Ford Explorer",
  "Tesla Model 3",
  "Tesla Model Y",
  "BMW",
  "Mercedes",
  "Lexus",
  "Audi",
  "Subaru",
  "Mazda",
  "Jeep",
  "Hyundai",
  "Kia",
];

const PROOF_POINTS = [
  "Servicio móvil el mismo día disponible para muchas direcciones de Metroplex de Dallas",
  "Cotizaciones por teléfono o foto para la mayoría de trabajos comunes",
  "Materiales de especificación OEM y prácticas de instalación de calidad",
  "Soporte de recalibración para vehículos que lo requieran",
  "Servicio para parabrisas, vidrio lateral, vidrio trasero, quemacocos, flota y trabajos especializados",
  "Opciones de pago en efectivo y asistido por seguro disponibles",
  "Cobertura en Dallas, Plano, Garland, Mesquite, Richardson, Carrollton, Irving y Lewisville",
  "Guía clara de cuidados posteriores antes de que usted maneje",
];

const FAQS = [
  {
    question: "¿Cuánto cuesta el reemplazo de parabrisas en Dallas?",
    answer:
      "Para muchos carros, el precio en efectivo cae entre $300 y $700. Las SUV, camionetas y vehículos especializados pueden costar más, y los vehículos con sistemas de seguridad montados en el parabrisas pueden agregar costo de recalibración dependiendo de la marca y el modelo. Cotizamos la mayoría de trabajos por teléfono después de que usted describe el vehículo y el daño, así tiene una idea clara antes de agendar.",
  },
  {
    question: "¿Necesito usar el seguro?",
    answer:
      "No. Muchos conductores de Dallas prefieren pagar en efectivo porque mantiene el proceso simple, especialmente cuando el deducible está cerca del costo de la reparación. Si usted quiere usar el seguro, podemos ayudarle a entender cómo funciona usualmente la cobertura de vidrio y cuál puede ser su deducible. La cobertura depende de su póliza, así que es inteligente confirmar los detalles con su aseguradora primero.",
  },
  {
    question: "¿Cuánto tiempo toma?",
    answer:
      "Muchas reparaciones de astillas tardan aproximadamente 30 minutos. El reemplazo de parabrisas usualmente tarda 60-90 minutos, seguido por el tiempo de manejo seguro una vez que el adhesivo se ha asentado lo suficiente para uso normal. Si su vehículo requiere recalibración, eso puede agregar tiempo. La mayoría de trabajos se completan en aproximadamente 2 horas, dependiendo del vehículo y el trabajo involucrado.",
  },
  {
    question: "¿Qué es la calibración ADAS y por qué importa?",
    answer:
      "ADAS significa Advanced Driver Assistance Systems (sistemas avanzados de asistencia al conductor) — funciones como asistente de carril, frenado automático de emergencia, control de crucero adaptivo y advertencia de salida de carril. Muchos de estos sistemas dependen de cámaras montadas o alineadas con el parabrisas. Después del reemplazo, algunos vehículos requieren recalibración para que esos sistemas sigan funcionando correctamente. Cuando su vehículo lo necesita, lo manejamos como parte del trabajo.",
  },
  {
    question: "¿Puedo manejar con un parabrisas estrellado en Texas?",
    answer:
      "Depende de la grieta. El daño que interfiere con la vista del conductor puede crear problemas de inspección y seguridad, especialmente si se extiende. Las astillas pequeñas o grietas cortas pueden ser menos urgentes legalmente, pero usualmente empeoran con el calor de Texas. En cualquier caso, es inteligente revisarlo antes de que una reparación simple se convierta en un reemplazo completo.",
  },
  {
    question: "¿Realmente vienen a donde estoy?",
    answer:
      "Sí. Somos móviles primero, y muchos trabajos pueden hacerse en su casa, oficina, estacionamiento u otra ubicación segura. Algunos trabajos especializados — como ciertas reparaciones de quemacocos o instalaciones en carros clásicos — pueden requerir un entorno más controlado.",
  },
];

export const Route = createFileRoute("/es/")({
  component: Index,
  head: () =>
    buildSeo({
      title: "Reemplazo y Reparación de Parabrisas en Dallas, TX",
      description:
        "Servicio móvil de vidrio automotriz en todo Metroplex de Dallas: Dallas, Plano, Frisco, Garland, Irving. Reemplazo de parabrisas, reparación, recalibración ADAS. Llame o envíe un mensaje al (972) 833-8883 para una consulta telefónica gratis.",
      canonical: "/es",
      schema: [buildFAQPageSchema({ faqs: FAQS })],
    }),
});

function Index() {
  return (
    <div className="bg-background text-foreground">
      {/* Hero */}
      <section className="relative overflow-hidden bg-background">
        <div className="mx-auto grid max-w-6xl items-start gap-10 px-4 py-10 md:grid-cols-[1.1fr_0.9fr] md:gap-12 md:py-14">
          <div className="flex flex-col">
            <h1 className="text-3xl font-extrabold leading-tight md:text-5xl">
              Dallas Windshield and Auto Glass Pros
            </h1>
            <h2 className="mt-3 text-xl font-semibold text-muted-foreground md:text-2xl">
              Reparación y Reemplazo de Parabrisas en Dallas, TX
            </h2>
            <p className="mt-4 text-base text-muted-foreground md:mt-5 md:text-lg">
              Servicio móvil el mismo día en todo Dallas-Fort Worth. Lo
              conectamos con operadores locales verificados de vidrio
              automotriz en Dallas que vienen a su casa, oficina o cochera.
              Consulta telefónica gratis — sin compromiso.
            </p>

            {/* MOBILE: massive phone CTA (80px) above form */}
            <a
              href={TEL}
              className="mt-6 inline-flex items-center justify-center gap-3 rounded-lg bg-primary px-6 text-primary-foreground shadow-lg hover:bg-primary/90 md:hidden"
              style={{ minHeight: "80px" }}
              aria-label={`Llame ${PHONE}`}
            >
              <Phone className="h-6 w-6" />
              <span className="text-xl font-extrabold tracking-tight">
                Llame Ahora {PHONE}
              </span>
            </a>

            {/* DESKTOP: huge phone CTA + secondary text-photo button */}
            <div className="mt-7 hidden flex-wrap items-center gap-3 md:flex">
              <a
                href={TEL}
                className="inline-flex items-center justify-center gap-3 rounded-lg bg-primary px-7 text-primary-foreground shadow-lg transition hover:bg-primary/90"
                style={{ minHeight: "64px" }}
                aria-label={`Llame ${PHONE}`}
              >
                <Phone className="h-5 w-5" />
                <span className="text-xl font-extrabold tracking-tight">
                  Llame Ahora {PHONE}
                </span>
              </a>
              <a
                href={`sms:${siteConfig.phone.tel}`}
                className="rounded-lg border border-border bg-background px-5 py-3 text-base font-semibold hover:bg-accent"
              >
                Envíe una Foto del Daño
              </a>
            </div>

            {/* MOBILE: text-photo button stacked below phone */}
            <a
              href={`sms:${siteConfig.phone.tel}`}
              className="mt-3 inline-flex items-center justify-center rounded-lg border border-border bg-background px-5 py-3 text-base font-semibold hover:bg-accent md:hidden"
            >
              Envíe una Foto del Daño
            </a>
          </div>

          {/* RIGHT: Quote form */}
          <div id="quote" className="mt-2 scroll-mt-20 md:mt-0">
            <QuoteForm source="homepage" />
          </div>
        </div>
      </section>

      {/* Hero photo */}
      <section className="bg-background pb-10 md:pb-14">
        <div className="mx-auto max-w-6xl px-4">
          <img
            src="/images/hero-technician.png"
            alt="Técnico de vidrio automotriz realizando reparación de parabrisas en Dallas"
            width={1200}
            height={400}
            loading="lazy"
            decoding="async"
            className="aspect-[3/1] w-full rounded-2xl object-cover shadow-md md:aspect-[16/5]"
          />
        </div>
      </section>

      {/* Services */}
      <section id="services" className="bg-background py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-center text-3xl font-bold">
            Servicios de Vidrio Automotriz en Dallas-Fort Worth
          </h2>
          <p className="mx-auto mt-4 max-w-3xl text-center text-muted-foreground">
            Desde una pequeña astilla por una piedra en la I-635 hasta un
            parabrisas estrellado después de una tormenta de granizo del Norte
            de Texas, manejamos los problemas de vidrio automotriz que más
            enfrentan los conductores de Dallas. Nuestro servicio móvil cubre
            Dallas, Plano, Garland, Mesquite, Richardson, Carrollton, Irving y
            Lewisville — a menudo el mismo día. Llame o envíe un mensaje para
            una cotización gratis.
          </p>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visibleServices.map((s) => {
              const es = SERVICE_ES[s.slug];
              return (
                <div
                  key={s.slug}
                  className="flex flex-col rounded-xl border border-border bg-card p-6 shadow-sm transition hover:border-brand hover:shadow-md"
                >
                  <h3 className="text-xl font-bold">{es?.name ?? s.shortName}</h3>
                  <p className="mt-3 flex-1 text-sm text-muted-foreground">
                    {es?.tagline ?? s.excerpt}
                  </p>
                  <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm font-semibold">
                    <a href={TEL} className="text-brand hover:underline">
                      Llame {PHONE}
                    </a>
                    <a
                      href={`/es/services/${s.slug}`}
                      className="text-brand hover:underline"
                    >
                      Más Información →
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Dallas Drivers Choose Us */}
      <section className="bg-secondary/30 py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-center text-3xl font-bold">
            Por Qué los Conductores de Dallas Nos Eligen
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-muted-foreground">
            Cuatro cosas nos separan de los talleres de cadena y proveedores
            que solo trabajan en taller:
          </p>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {WHY_CARDS.map((c) => (
              <div
                key={c.title}
                className="rounded-xl border border-border bg-card p-6 shadow-sm"
              >
                <h3 className="text-xl font-bold">{c.title}</h3>
                <p className="mt-3 text-muted-foreground">{c.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-background py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-center text-3xl font-bold">Cómo Funciona</h2>
          <ol className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((s, i) => (
              <li
                key={s.title}
                className="flex flex-col rounded-xl border border-border bg-card p-6 shadow-sm"
              >
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-brand font-bold text-brand-foreground">
                  {i + 1}
                </span>
                <h3 className="mt-4 text-lg font-bold">{s.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Insurance */}
      <section className="bg-secondary/30 py-16">
        <div className="mx-auto max-w-3xl px-4">
          <h2 className="text-3xl font-bold">
            Cómo Funciona Usualmente el Seguro de Vidrio Automotriz en Texas
          </h2>
          <div className="mt-6 space-y-4 text-muted-foreground">
            <p>
              Esta es una de las primeras preguntas que hacen los conductores
              de Dallas — y una de las áreas donde las respuestas claras
              importan más.
            </p>
            <p>
              En muchos casos, la cobertura comprehensiva ayuda a pagar la
              reparación o reemplazo de vidrio automotriz en Texas. La
              cobertura depende de su póliza, su deducible y el tipo de daño,
              así que siempre es inteligente confirmar los detalles con su
              aseguradora antes de asumir lo que está cubierto.
            </p>
            <p>
              Para reparaciones pequeñas de astillas, muchos conductores pagan
              poco o nada de su bolsillo cuando aplica el seguro. Para el
              reemplazo completo del parabrisas, su deducible comprehensivo a
              menudo importa más. Si su deducible está cerca o es más alto que
              el costo del reemplazo, pagar en efectivo a veces tiene más
              sentido.
            </p>
            <p>
              Por eso ofrecemos ambas opciones claramente. Podemos ayudarle a
              entender si tiene más sentido usar el seguro o tomar precios
              directos en efectivo y saltarse el proceso de reclamos por
              completo.
            </p>
            <p>
              Trabajamos regularmente con las principales aseguradoras
              incluyendo State Farm, Allstate, Geico, USAA, Progressive,
              Liberty Mutual y Nationwide. Si quiere usar el seguro, podemos
              ayudarle a entender el siguiente paso. Si prefiere pagar en
              efectivo, también podemos cotizar eso — sin presión en ningún
              sentido.
            </p>
          </div>
          <p className="mt-6 text-sm font-semibold">
            Más información:{" "}
            <a
              href="/es/learn/insurance-windshield-replacement-texas"
              className="text-brand hover:underline"
            >
              Cómo Funciona el Seguro de Parabrisas en Texas →
            </a>{" "}
            ·{" "}
            <a
              href="/es/learn/texas-windshield-laws"
              className="text-brand hover:underline"
            >
              Leyes de Parabrisas en Texas →
            </a>
          </p>
        </div>
      </section>

      {/* Serving Drivers Across Metroplex de Dallas */}
      <section id="areas" className="bg-background py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-center text-3xl font-bold">
            Sirviendo a Conductores en Todo Metroplex de Dallas
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-muted-foreground">
            Servimos a Dallas y los principales suburbios cercanos en todo el
            metro Metroplex de Dallas, con servicio el mismo día disponible para muchas
            direcciones.
          </p>
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {cities.map((c) => (
              <li key={c.slug}>
                <a
                  href={`/es/locations/${c.slug}`}
                  className="block h-full rounded-xl border border-border bg-card p-5 transition hover:border-brand hover:shadow-md"
                >
                  <p className="font-semibold">{c.name}</p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {CITY_DESCRIPTIONS[c.slug] ?? c.excerpt}
                  </p>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* All Makes & Models */}
      <section className="bg-secondary/30 py-16">
        <div className="mx-auto max-w-4xl px-4">
          <h2 className="text-3xl font-bold">Todas las Marcas y Modelos</h2>
          <p className="mt-4 text-muted-foreground">
            Servimos los vehículos que los conductores de Dallas realmente
            tienen — desde F-150 y Silverado hasta Honda, Toyota, Tesla y
            otros vehículos equipados con ADAS que pueden requerir
            recalibración cuidadosa. Camioneta, SUV, sedán, carro clásico o
            vehículo comercial — llame con el año, marca y modelo y le diremos
            qué involucra el trabajo y cómo funcionan usualmente los precios.
          </p>
          <ul className="mt-8 flex flex-wrap gap-2">
            {VEHICLES.map((v) => (
              <li
                key={v}
                className="rounded-full border border-border bg-card px-3 py-1 text-sm text-muted-foreground"
              >
                {v}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Why Drivers Call Us First */}
      <section className="bg-background py-16">
        <div className="mx-auto max-w-3xl px-4">
          <h2 className="text-3xl font-bold">
            Por Qué los Conductores Nos Llaman Primero
          </h2>
          <p className="mt-4 text-muted-foreground">
            Antes de que usted decida si usar el seguro o pagar en efectivo,
            esto es lo que la mayoría de clientes están buscando — y alrededor
            de lo que estamos construidos:
          </p>
          <ul className="mt-8 space-y-3">
            {PROOF_POINTS.map((p) => (
              <li key={p} className="flex gap-3">
                <span className="mt-2 inline-block h-1.5 w-1.5 flex-none rounded-full bg-brand" />
                <span className="text-muted-foreground">{p}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="bg-secondary/30 py-16">
        <div className="mx-auto max-w-3xl px-4">
          <h2 className="text-center text-3xl font-bold">
            Preguntas Frecuentes de Vidrio Automotriz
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

      {/* Final CTA */}
      <section
        id="contact"
        className="py-16 text-brand-foreground"
        style={{ backgroundColor: "var(--ink)" }}
      >
        <div className="mx-auto max-w-3xl px-4 text-center">
          <h2 className="text-3xl font-bold">
            ¿Listo para una Cotización Gratis?
          </h2>
          <p className="mt-3 opacity-80">
            Llame ahora para servicio móvil el mismo día en todo Metroplex de Dallas, o envíenos
            por mensaje una foto del daño para una cotización rápida durante
            horas laborales.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <a
              href={TEL}
              className="rounded-md bg-brand px-8 py-4 text-lg font-bold text-brand-foreground shadow hover:opacity-90"
            >
              Llame Ahora {PHONE}
            </a>
            <a
              href="#quote"
              className="rounded-md border border-brand-foreground/40 bg-transparent px-8 py-4 text-lg font-bold text-brand-foreground hover:bg-brand-foreground/10"
            >
              Obtenga una Cotización Gratis
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
