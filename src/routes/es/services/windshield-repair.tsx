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

const ENTRY = services.find((s) => s.slug === "windshield-repair")!;
const PHONE = siteConfig.phone.display;
const TEL = `tel:${siteConfig.phone.tel}`;
const SMS = `sms:${siteConfig.phone.tel}`;

const SERVICE_DESCRIPTION =
  "Reparación de astillas y grietas de parabrisas en todo DFW — Dallas, Plano, Frisco, Garland, Irving. Servicio móvil, el seguro a menudo ayuda según la póliza. Llame o envíe un mensaje al (214) 555-0100.";

const FAQS = [
  {
    question: "¿Cuánto tarda la reparación de una astilla de parabrisas?",
    answer:
      "La mayoría de reparaciones de astillas tardan aproximadamente 30 minutos en el sitio. El técnico limpia la astilla, inyecta resina, la cura bajo luz UV e inspecciona el resultado. Usualmente puede manejar el vehículo inmediatamente después de que se complete el trabajo.",
  },
  {
    question:
      "¿Cuándo se puede reparar una astilla y cuándo necesita reemplazo completo?",
    answer:
      "Las astillas más pequeñas que una moneda de 25 centavos y las grietas cortas — generalmente bajo aproximadamente seis pulgadas — a menudo son reparables. El daño más grande, en la línea de visión directa del conductor o que se ha extendido a múltiples grietas usualmente necesita reemplazo completo del parabrisas. Envíe una foto por mensaje y usualmente podemos decirle en cuál situación está.",
  },
  {
    question:
      "¿El seguro cubre la reparación de astillas de parabrisas?",
    answer:
      "En muchos casos sí. Las pólizas comprehensivas de auto en Texas a menudo cubren la reparación de astillas con poco o ningún costo de su bolsillo, porque la reparación es mucho más barata que el reemplazo completo. La cobertura depende de su póliza — confirme detalles con su aseguradora antes de asumir.",
  },
  {
    question: "¿Podré ver la astilla después de que se repare?",
    answer:
      "Una astilla reparada usualmente todavía es ligeramente visible de cerca, pero el daño estructural está sellado y la extensión está detenida. La meta de la reparación es evitar que un problema pequeño se convierta en un reemplazo completo, no hacer que el vidrio se vea como nuevo.",
  },
  {
    question:
      "¿Una astilla pequeña realmente puede convertirse en una grieta completa?",
    answer:
      "Sí — el calor de Texas es duro con el vidrio dañado. Una astilla puede extenderse en horas después de un cambio de temperatura, un bache en el camino o un día caliente sentado al sol. Entre más temprano la reparación, más probable es que el daño se detenga en reparación y no se convierta en un reemplazo completo.",
  },
];

const RELATED_SERVICES = [
  { slug: "windshield-replacement", name: "Reemplazo de Parabrisas" },
  { slug: "mobile-auto-glass", name: "Servicio Móvil de Vidrio Automotriz" },
  { slug: "same-day-service", name: "Servicio el Mismo Día" },
  { slug: "adas-calibration", name: "Calibración ADAS" },
];

export const Route = createFileRoute("/es/services/windshield-repair")({
  component: ServicePage,
  head: () =>
    buildSeo({
      title:
        "Reparación de Parabrisas Dallas, TX | Reparación de Astillas y Grietas",
      description: SERVICE_DESCRIPTION,
      canonical: "/es/services/windshield-repair",
      noindex: ENTRY.placeholder ?? false,
      schema: [
        buildServiceSchema({
          serviceName: "Reparación de Parabrisas",
          serviceDescription: SERVICE_DESCRIPTION,
          areaServed: siteConfig.cities.map((c) => `${c.name}, TX`),
        }),
        buildBreadcrumbListSchema({
          items: [
            { name: "Inicio", url: "/es", position: 1 },
            { name: "Servicios", url: "/es/services", position: 2 },
            {
              name: "Reparación de Parabrisas",
              url: "/es/services/windshield-repair",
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
              Reparación de Astillas y Grietas de Parabrisas en DFW
            </p>
            <h1 className="mt-4 text-4xl font-extrabold leading-tight md:text-5xl">
              Reparación de Parabrisas Dallas, TX — Reparación de Astillas y
              Grietas Cortas
            </h1>
            <p className="mt-5 text-lg text-muted-foreground">
              ¿Una piedra le pegó en el Tollway? La mayoría de astillas
              pequeñas y grietas cortas pueden repararse en aproximadamente 30
              minutos en el sitio — sin espera, sin parabrisas nuevo. Llame al{" "}
              {PHONE} y lo conectaremos con un operador de DFW verificado que
              puede ir a usted el mismo día.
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
            <QuoteForm source="service:windshield-repair" />
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-secondary/30">
        <div className="mx-auto max-w-3xl px-4 py-14">
          <h2 className="text-3xl font-bold">
            ¿Qué es la reparación de parabrisas y cuándo la necesito?
          </h2>
          <div className="mt-4 space-y-4 text-muted-foreground">
            <p>
              La reparación de parabrisas es una inyección de resina que
              rellena la sección dañada del vidrio y detiene la extensión de la
              astilla o grieta. El parabrisas existente se queda en el
              vehículo. La reparación es diferente del reemplazo — el reemplazo
              retira toda la pieza de vidrio y adhiere una nueva.
            </p>
            <p>
              La reparación usualmente es la decisión correcta cuando el daño
              es pequeño y aislado: astillas más pequeñas que una moneda de 25
              centavos, grietas cortas bajo aproximadamente seis pulgadas, y
              astillas que aún no han llegado al borde del vidrio o se han
              extendido a grietas ramificadas. El daño en la línea de visión
              directa del conductor o en cualquier lugar con múltiples puntos
              de impacto usualmente significa reemplazo en su lugar. Con el
              calor de Texas, la ventana para elegir reparación sobre reemplazo
              es más estrecha de lo que la gente espera — una astilla de
              apariencia estable en marzo puede correrse de extremo a extremo
              del vidrio para julio después de una tarde de 100 grados en un
              estacionamiento.
            </p>
            <p>
              La forma más rápida de saber en cuál categoría está es enviar una
              foto. Envíe el daño por mensaje al {PHONE} junto con el año,
              marca y modelo del vehículo, y le diremos si la reparación
              todavía es una opción.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-background">
        <div className="mx-auto max-w-3xl px-4 py-14">
          <h2 className="text-3xl font-bold">
            ¿Cómo funciona el proceso de reparación de parabrisas?
          </h2>
          <div className="mt-4 space-y-4 text-muted-foreground">
            <p>
              La reparación de una astilla es uno de los trabajos más rápidos
              en el oficio del vidrio automotriz — aproximadamente 30 minutos
              en el sitio desde la preparación hasta el vidrio limpio. La
              secuencia es directa:
            </p>
            <ol className="ml-5 list-decimal space-y-2">
              <li>
                <span className="font-semibold text-foreground">
                  Inspección y confirmación.
                </span>{" "}
                El técnico confirma que el daño es reparable — tamaño,
                ubicación y si la capa interior del vidrio está comprometida.
              </li>
              <li>
                <span className="font-semibold text-foreground">
                  Limpiar y estabilizar.
                </span>{" "}
                Se limpia el área de la astilla, se retira cualquier vidrio
                suelto y se monta un puente inyector directamente sobre el
                daño.
              </li>
              <li>
                <span className="font-semibold text-foreground">
                  Inyección de resina.
                </span>{" "}
                Una resina especializada se introduce en la astilla bajo vacío
                para desplazar el aire, luego se aplica presión para empujar la
                resina a las líneas finas de fractura.
              </li>
              <li>
                <span className="font-semibold text-foreground">Curado UV.</span>{" "}
                La resina se cura bajo luz UV para endurecerla en el área
                dañada, uniendo el vidrio fracturado estructuralmente.
              </li>
              <li>
                <span className="font-semibold text-foreground">
                  Pulido e inspección.
                </span>{" "}
                Se raspa el exceso de resina, se pule el área y se inspecciona
                el resultado. Típicamente puede manejar el vehículo
                inmediatamente después de que se complete el trabajo.
              </li>
            </ol>
            <p>
              Llame al {PHONE} para confirmar si su daño específico es un buen
              candidato antes de reservar.
            </p>
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-secondary/30">
        <div className="mx-auto max-w-3xl px-4 py-14">
          <h2 className="text-3xl font-bold">
            ¿Mi seguro de Texas cubrirá la reparación de parabrisas?
          </h2>
          <div className="mt-4 space-y-4 text-muted-foreground">
            <p>
              En muchos casos, sí — y la reparación de astillas es a menudo la
              parte más barata de una póliza de vidrio para usar. La cobertura
              comprehensiva de auto en Texas comúnmente paga la reparación de
              astillas, y muchas aseguradoras ofrecen un Endoso de Vidrio
              Automotriz separado que específicamente exime el deducible en la
              reparación (porque la reparación es mucho más barata que dejar
              que una astilla se convierta en un reemplazo completo). La
              cobertura y los endosos varían según la póliza y la aseguradora,
              así que es inteligente confirmar con su aseguradora en lugar de
              asumir.
            </p>
            <p>
              Los operadores de DFW a los que enrutamos facturan regularmente a
              State Farm, GEICO, Progressive, Allstate, USAA, Liberty Mutual,
              Farmers y Nationwide en reparación de vidrio. Si su aseguradora
              exime el deducible en reparación, su costo de bolsillo puede ser
              cero. Si su póliza es solo de responsabilidad o no quiere
              involucrar al seguro, la reparación es típicamente lo
              suficientemente económica en efectivo que la mayoría de
              conductores en Plano, Frisco y el resto de los suburbios de DFW
              simplemente pagan de su bolsillo y siguen adelante. Llame al{" "}
              {PHONE} y cotizaremos de ambas formas antes de que decida.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-background">
        <div className="mx-auto max-w-5xl px-4 py-14">
          <h2 className="text-3xl font-bold">
            ¿Dónde en DFW proveen los operadores la reparación de parabrisas?
          </h2>
          <p className="mt-4 text-muted-foreground">
            La reparación móvil de astillas y grietas está disponible en las
            diez ciudades de DFW que servimos. La mayoría de direcciones están
            dentro de la cobertura móvil estándar — llame al {PHONE} para
            confirmar su ubicación.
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
                  Reparación de Parabrisas en {c.name}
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
            Preguntas Frecuentes sobre Reparación de Parabrisas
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
            ¿Astilla en su Parabrisas? Llame al {PHONE} Ahora.
          </h2>
          <p className="mt-3 opacity-80">
            Reparación móvil de astillas y grietas cortas en todo DFW. El calor
            de Texas no espera — usted tampoco debería.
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
