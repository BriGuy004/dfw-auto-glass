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

const ENTRY = services.find((s) => s.slug === "windshield-replacement")!;
const PHONE = siteConfig.phone.display;
const TEL = `tel:${siteConfig.phone.tel}`;
const SMS = `sms:${siteConfig.phone.tel}`;

const SERVICE_DESCRIPTION =
  "Reemplazo de parabrisas en todo DFW — Dallas, Plano, Frisco, Garland, Irving. Servicio móvil, recalibración ADAS cuando su vehículo lo requiera. Llame o envíe un mensaje al (214) 555-0100.";

const FAQS = [
  {
    question: "¿Necesito usar el seguro para el reemplazo de parabrisas?",
    answer:
      "No. Muchos conductores de DFW prefieren pagar en efectivo porque el deducible comprehensivo a menudo está cerca del costo de reemplazo. Si prefiere usar el seguro, podemos explicarle cómo funciona usualmente la cobertura de vidrio en Texas. La cobertura depende de su póliza, así que es inteligente confirmar los detalles con su aseguradora antes de asumir.",
  },
  {
    question: "¿Cuánto tarda el reemplazo de parabrisas?",
    answer:
      "La mayoría de reemplazos tardan de 60 a 90 minutos en el sitio, seguidos por el tiempo de manejo seguro una vez que el adhesivo se asienta lo suficiente para uso normal. Si su vehículo requiere recalibración ADAS, espere tiempo adicional. La mayoría de trabajos se completan en aproximadamente dos horas, dependiendo del vehículo y el trabajo involucrado.",
  },
  {
    question: "¿Mi vehículo necesitará recalibración ADAS?",
    answer:
      "Muchos vehículos con cámaras montadas en el parabrisas para asistente de carril, frenado automático o control de crucero adaptivo necesitan recalibración después de que se reemplaza el parabrisas. Si el suyo lo necesita depende del año, marca, modelo y cómo están configurados los sistemas. Cuando su vehículo lo requiera, la recalibración se maneja como parte del trabajo.",
  },
  {
    question: "¿Usan vidrio OEM o aftermarket?",
    answer:
      "Tanto el vidrio OEM como el equivalente OEM son opciones en muchos vehículos. La elección correcta depende del vehículo, las funciones ADAS involucradas y lo que usted prefiera. Le explicaremos las diferencias cuando llame para que pueda elegir lo que mejor se adapte al vehículo y la situación.",
  },
  {
    question: "¿Pueden reemplazar el parabrisas en mi casa u oficina?",
    answer:
      "Sí. El reemplazo móvil de parabrisas es la opción por defecto para la mayoría de trabajos. Un técnico se encuentra con usted en su casa, su oficina u otro lugar seguro para estacionar, se prepara alrededor del vehículo y completa el trabajo allí. Un pequeño número de trabajos funciona mejor en un entorno más controlado — le diremos por adelantado si el suyo es uno de esos.",
  },
  {
    question: "¿Qué pasa si mi parabrisas está estrellado de lado a lado?",
    answer:
      "Una grieta de extremo a extremo usualmente significa reemplazo en lugar de reparación. Entre más larga la grieta, más se extiende con el calor de Texas — particularmente durante el verano — así que vale la pena manejarla más pronto que tarde. Envíe una foto del daño por mensaje y usualmente podemos decirle si la reparación todavía es una opción.",
  },
];

const RELATED_SERVICES = [
  { slug: "windshield-repair", name: "Reparación de Parabrisas" },
  { slug: "mobile-auto-glass", name: "Servicio Móvil de Vidrio Automotriz" },
  { slug: "adas-calibration", name: "Calibración ADAS" },
  { slug: "same-day-service", name: "Servicio el Mismo Día" },
];

export const Route = createFileRoute("/es/services/windshield-replacement")({
  component: ServicePage,
  head: () =>
    buildSeo({
      title:
        "Reemplazo de Parabrisas Dallas, TX | Servicio Móvil el Mismo Día",
      description: SERVICE_DESCRIPTION,
      canonical: "/es/services/windshield-replacement",
      noindex: ENTRY.placeholder ?? false,
      schema: [
        buildServiceSchema({
          serviceName: "Reemplazo de Parabrisas",
          serviceDescription: SERVICE_DESCRIPTION,
          areaServed: siteConfig.cities.map((c) => `${c.name}, TX`),
        }),
        buildBreadcrumbListSchema({
          items: [
            { name: "Inicio", url: "/es", position: 1 },
            { name: "Servicios", url: "/es/services", position: 2 },
            {
              name: "Reemplazo de Parabrisas",
              url: "/es/services/windshield-replacement",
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
      {/* Hero */}
      <section className="bg-background">
        <div className="mx-auto grid max-w-6xl items-start gap-10 px-4 py-10 md:grid-cols-[1.1fr_0.9fr] md:gap-12 md:py-14">
          <div className="flex flex-col">
            <p className="text-xs font-semibold uppercase tracking-widest text-brand md:text-sm">
              Reemplazo de Parabrisas en DFW
            </p>
            <h1 className="mt-4 text-4xl font-extrabold leading-tight md:text-5xl">
              Reemplazo de Parabrisas Dallas, TX — Servicio Móvil el Mismo Día
            </h1>
            <p className="mt-5 text-lg text-muted-foreground">
              ¿Parabrisas estrellado o roto? Llame al {PHONE} y lo conectaremos
              con un operador de vidrio automotriz verificado en DFW.
              Instalación móvil en su casa, oficina o cochera en las diez
              ciudades que servimos — la mayoría de reemplazos se manejan el
              mismo día, en efectivo o con seguro.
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
            <QuoteForm source="service:windshield-replacement" />
          </div>
        </div>
      </section>

      {/* H2 #1 */}
      <section className="border-t border-border bg-secondary/30">
        <div className="mx-auto max-w-3xl px-4 py-14">
          <h2 className="text-3xl font-bold">
            ¿Qué es el reemplazo de parabrisas y cuándo lo necesito?
          </h2>
          <div className="mt-4 space-y-4 text-muted-foreground">
            <p>
              El reemplazo de parabrisas es exactamente lo que suena: el vidrio
              laminado frontal existente se retira del vehículo, la canaleta de
              acoplamiento (el marco metálico al que se adhiere el vidrio) se
              limpia y prepara, y se instala una nueva pieza de vidrio laminado
              con adhesivo de uretano de grado automotriz. Es diferente de la
              reparación de astilla o grieta corta, que rellena el área dañada
              con resina y mantiene el vidrio original en su lugar.
            </p>
            <p>
              Generalmente necesita reemplazo en lugar de reparación cuando el
              daño es más que una astilla pequeña o grieta corta. Las señales
              comunes: una grieta más larga que aproximadamente seis pulgadas,
              daño en la línea de visión directa del conductor, múltiples
              astillas agrupadas, daño que ha llegado al borde del vidrio, o
              astillas donde la capa interior está comprometida. El calor de
              Texas agrava todas estas — una astilla pequeña en marzo a menudo
              se convierte en una grieta de extremo a extremo para julio. Si no
              está seguro en qué categoría cae su daño, envíe una foto por
              mensaje y le diremos si el reemplazo es la opción.
            </p>
            <p>
              Llame al {PHONE} para una consulta telefónica, o envíe por mensaje
              una foto del daño con el año, marca y modelo del vehículo.
            </p>
          </div>
        </div>
      </section>

      {/* H2 #2 */}
      <section className="bg-background">
        <div className="mx-auto max-w-3xl px-4 py-14">
          <h2 className="text-3xl font-bold">
            ¿Cómo funciona el proceso de reemplazo de parabrisas?
          </h2>
          <div className="mt-4 space-y-4 text-muted-foreground">
            <p>
              La mayoría de reemplazos toman de 60 a 90 minutos de trabajo de
              instalación, seguidos por el tiempo de manejo seguro una vez que
              el adhesivo se ha curado lo suficiente para uso normal. Si su
              vehículo tiene funciones ADAS que requieren recalibración después
              de que se reemplaza el vidrio, espere tiempo adicional. La
              secuencia completa usualmente se ve así:
            </p>
            <ol className="ml-5 list-decimal space-y-2">
              <li>
                <span className="font-semibold text-foreground">
                  Confirmar el vidrio correcto.
                </span>{" "}
                El año, marca, modelo, nivel de equipamiento y cualquier sensor
                ADAS del vehículo se verifican antes de pedir el vidrio para
                que la pieza correcta y el patrón de frit correcto se ajusten a
                su vehículo.
              </li>
              <li>
                <span className="font-semibold text-foreground">
                  Preparación de protección.
                </span>{" "}
                El cofre, el tablero y la pintura circundante se cubren. Los
                brazos del limpiaparabrisas, cubiertas del cowl y cualquier
                moldura que se asiente sobre el vidrio se retiran para exponer
                el borde adherido.
              </li>
              <li>
                <span className="font-semibold text-foreground">
                  Retirar el vidrio viejo.
                </span>{" "}
                Se corta la adherencia de uretano alrededor del perímetro y se
                levanta el vidrio. Luego se inspecciona la canaleta para
                detectar óxido o daño que necesite tratamiento antes de que
                entre el vidrio nuevo.
              </li>
              <li>
                <span className="font-semibold text-foreground">
                  Adherir el vidrio nuevo.
                </span>{" "}
                Se aplica un nuevo cordón de uretano automotriz, el parabrisas
                nuevo se coloca en su lugar con la alineación correcta, y se
                reinstalan las molduras y limpiaparabrisas.
              </li>
              <li>
                <span className="font-semibold text-foreground">
                  Manejo seguro y (si es necesario) recalibración ADAS.
                </span>{" "}
                El adhesivo necesita tiempo para curarse al punto de manejo
                seguro — típicamente alrededor de una hora para la mayoría de
                uretanos modernos usados en DFW. Si su vehículo requiere
                recalibración ADAS, eso se maneja antes de que se vaya o se
                programa para el mismo día.
              </li>
            </ol>
            <p>
              Llame al {PHONE} y podemos explicarle cómo se ve el trabajo para
              su vehículo específico antes de reservar.
            </p>
          </div>
        </div>
      </section>

      {/* H2 #3 Insurance */}
      <section className="border-t border-border bg-secondary/30">
        <div className="mx-auto max-w-3xl px-4 py-14">
          <h2 className="text-3xl font-bold">
            ¿Mi seguro de Texas cubrirá el reemplazo de parabrisas?
          </h2>
          <div className="mt-4 space-y-4 text-muted-foreground">
            <p>
              En muchos casos, sí. La cobertura comprehensiva de auto en Texas
              a menudo paga el reemplazo de parabrisas después de un deducible,
              y algunas aseguradoras ofrecen un Endoso de Vidrio Automotriz
              separado que reduce o elimina el deducible específicamente para
              vidrio. Las cantidades de cobertura y deducible varían según la
              póliza y aseguradora, así que es inteligente confirmar
              especificaciones con su aseguradora en lugar de asumir.
            </p>
            <p>
              Los operadores de DFW a los que enrutamos facturan regularmente a
              State Farm, GEICO, Progressive, Allstate, USAA, Liberty Mutual,
              Farmers y Nationwide. Si su deducible está cerca del costo de
              reemplazo — lo que es común en pólizas de responsabilidad más
              comprehensiva en Texas — pagar en efectivo y saltarse el reclamo
              a menudo es la opción más limpia, tanto por velocidad como por
              mantener el reclamo fuera de su récord. Cuando llame al {PHONE},
              cotizaremos ambas opciones para que pueda comparar.
            </p>
            <p>
              Los conductores de Texas también generalmente tienen la opción de
              solicitar vidrio OEM en la mayoría de vehículos cuando una
              aseguradora está pagando el trabajo. Las aseguradoras a veces
              eligen vidrio aftermarket por razones de costo, pero la elección
              usualmente es suya — una consideración particular para vehículos
              equipados con ADAS, donde la calibración de la cámara y las
              especificaciones del vidrio original están estrechamente
              vinculadas.
            </p>
          </div>
        </div>
      </section>

      {/* H2 #4 Where in DFW */}
      <section className="bg-background">
        <div className="mx-auto max-w-5xl px-4 py-14">
          <h2 className="text-3xl font-bold">
            ¿Dónde en DFW proveen los operadores el reemplazo de parabrisas?
          </h2>
          <p className="mt-4 text-muted-foreground">
            El reemplazo móvil de parabrisas está disponible en las diez
            ciudades de DFW que servimos. La mayoría de direcciones caen
            dentro de la cobertura móvil estándar — llame al {PHONE} para
            confirmar su ubicación específica y el tiempo.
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
                  Reemplazo de Parabrisas en {c.name}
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

      {/* H2 #5 FAQ */}
      <section id="faq" className="border-t border-border bg-secondary/30">
        <div className="mx-auto max-w-3xl px-4 py-14">
          <h2 className="text-3xl font-bold">
            Preguntas Frecuentes sobre Reemplazo de Parabrisas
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
        className="py-14 text-brand-foreground"
        style={{ backgroundColor: "var(--ink)" }}
      >
        <div className="mx-auto max-w-3xl px-4 text-center">
          <h2 className="text-2xl font-bold md:text-3xl">
            ¿Parabrisas Estrellado? Llame al {PHONE} Ahora.
          </h2>
          <p className="mt-3 opacity-80">
            Reemplazo móvil de parabrisas el mismo día en todo el metro DFW.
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
