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

const ENTRY = services.find((s) => s.slug === "side-window-replacement")!;
const PHONE = siteConfig.phone.display;
const TEL = `tel:${siteConfig.phone.tel}`;
const SMS = `sms:${siteConfig.phone.tel}`;

const SERVICE_DESCRIPTION =
  "Reemplazo de ventana lateral y vidrio de puerta en todo DFW — Dallas, Plano, Frisco, Garland, Irving. Servicio móvil, aspirado de vidrio, a menudo el mismo día. Llame o envíe un mensaje al (214) 555-0100.";

const FAQS = [
  {
    question:
      "Me rompieron la ventana lateral en un robo. ¿Cuál es el primer paso?",
    answer:
      "Presente un reporte policial si aún no lo ha hecho, luego llámenos o envíenos por mensaje una foto de la ventana afectada y el año, marca y modelo del vehículo. La mayoría de reemplazos de ventana lateral pueden programarse el mismo día o al día siguiente. El técnico trae una aspiradora de taller para limpiar el vidrio de la cavidad de la puerta y el interior.",
  },
  {
    question: "¿Limpiarán todo el vidrio roto?",
    answer:
      "Sí. El vidrio templado lateral se rompe en pedazos pequeños que caen dentro de la puerta y los rieles del asiento. El proceso de reemplazo incluye aspirar la cavidad de la puerta y el interior. Algunos pedazos de vidrio pueden quedar enterrados en la alfombra — una aspirada minuciosa después de la entrega recoge los últimos restos.",
  },
  {
    question: "¿El vidrio lateral es igual al vidrio del parabrisas?",
    answer:
      "No. Las ventanas laterales son vidrio templado — diseñado para romperse en pedazos pequeños y menos filosos al impacto. Los parabrisas son laminados — diseñados para mantenerse en una pieza. Los materiales, las fuentes y la instalación son diferentes, por eso uno se rompe de manera diferente al otro.",
  },
  {
    question: "¿Se puede reemplazar una ventana lateral el mismo día?",
    answer:
      "Para vehículos comunes, a menudo sí — los precios y la disponibilidad dependen del año, marca y modelo. El vidrio lateral especializado o vintage a veces necesita pedirse. Envíe una foto del daño y del vehículo y le diremos cómo se ve el mismo día para su caso específico.",
  },
  {
    question:
      "¿Mis ventanas eléctricas seguirán funcionando después del reemplazo?",
    answer:
      "Sí, cuando el regulador y el motor no fueron dañados en el robo. Si el impacto dañó el regulador o el mecanismo de la ventana, esa es una reparación separada. El técnico inspecciona el mecanismo durante la visita y le dice lo que ve antes de completar el reemplazo.",
  },
];

const RELATED_SERVICES = [
  { slug: "windshield-replacement", name: "Reemplazo de Parabrisas" },
  { slug: "back-window-replacement", name: "Reemplazo de Ventana Trasera" },
  { slug: "mobile-auto-glass", name: "Servicio Móvil de Vidrio Automotriz" },
  { slug: "same-day-service", name: "Servicio el Mismo Día" },
];

export const Route = createFileRoute("/es/services/side-window-replacement")({
  component: ServicePage,
  head: () =>
    buildSeo({
      title:
        "Reemplazo de Ventana Lateral Dallas, TX | Vidrio de Puerta",
      description: SERVICE_DESCRIPTION,
      canonical: "/es/services/side-window-replacement",
      noindex: ENTRY.placeholder ?? false,
      schema: [
        buildServiceSchema({
          serviceName: "Reemplazo de Ventana Lateral",
          serviceDescription: SERVICE_DESCRIPTION,
          areaServed: siteConfig.cities.map((c) => `${c.name}, TX`),
        }),
        buildBreadcrumbListSchema({
          items: [
            { name: "Inicio", url: "/es", position: 1 },
            { name: "Servicios", url: "/es/services", position: 2 },
            {
              name: "Reemplazo de Ventana Lateral",
              url: "/es/services/side-window-replacement",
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
              Reemplazo de Ventana Lateral y Vidrio de Puerta en DFW
            </p>
            <h1 className="mt-4 text-4xl font-extrabold leading-tight md:text-5xl">
              Reemplazo de Ventana Lateral Dallas, TX — Puerta y Vidrio de
              Cuarto
            </h1>
            <p className="mt-5 text-lg text-muted-foreground">
              ¿Vidrio de puerta roto después de un robo o accidente? Llame al{" "}
              {PHONE} y lo conectaremos con un operador verificado de DFW que
              puede ir a usted, reemplazar el vidrio templado y aspirar la
              cavidad de la puerta y el interior — a menudo el mismo día en
              las diez ciudades que servimos.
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
            <QuoteForm source="service:side-window-replacement" />
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-secondary/30">
        <div className="mx-auto max-w-3xl px-4 py-14">
          <h2 className="text-3xl font-bold">
            ¿Qué es el reemplazo de ventana lateral y cuándo lo necesito?
          </h2>
          <div className="mt-4 space-y-4 text-muted-foreground">
            <p>
              El reemplazo de ventana lateral cubre cualquiera de los paneles
              de vidrio templado en los lados de un vehículo: el vidrio de
              puerta delantera y trasera, el vidrio de cuarto más pequeño
              detrás de las puertas traseras, y las ventanas fijas en algunas
              camionetas y vehículos más antiguos. El vidrio templado es
              diferente del vidrio laminado usado en parabrisas — cuando se
              rompe, se hace pedazos pequeños y menos filosos en lugar de
              mantenerse unido. Eso es por diseño, pero también significa que
              la cavidad de la puerta y el interior se llenan de vidrio que
              necesita limpiarse antes de que entre el panel nuevo.
            </p>
            <p>
              La razón más común por la que los conductores de DFW necesitan
              reemplazo de ventana lateral es un robo — los estacionamientos
              de complejos de apartamentos, centros comerciales y senderos ven
              un flujo constante de incidentes de robo rápido, particularmente
              en el núcleo urbano de Dallas y a lo largo de los corredores
              comerciales del Bush Turnpike. El daño por colisión de un
              impacto lateral es la otra razón común. En cualquier caso, una
              ventana lateral rota no es segura para manejar — la puerta ya no
              cierra el clima afuera, y lo que queda del vidrio puede
              terminar de romperse con un pequeño golpe.
            </p>
            <p>
              Llame al {PHONE} o envíe por mensaje una foto de la ventana rota
              con el año, marca y modelo del vehículo, y le diremos cómo se ve
              la cita.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-background">
        <div className="mx-auto max-w-3xl px-4 py-14">
          <h2 className="text-3xl font-bold">
            ¿Cómo funciona el proceso de reemplazo de ventana lateral?
          </h2>
          <div className="mt-4 space-y-4 text-muted-foreground">
            <p>
              El reemplazo de ventana lateral funciona más rápido que un
              trabajo de parabrisas en la mayoría de casos, pero la limpieza
              es donde puede sumarse el tiempo:
            </p>
            <ol className="ml-5 list-decimal space-y-2">
              <li>
                <span className="font-semibold text-foreground">
                  Confirmar el vidrio correcto y conseguirlo.
                </span>{" "}
                El vidrio de puerta es específico del vehículo — delantero del
                conductor, delantero del pasajero, trasero del conductor,
                trasero del pasajero, y vidrio de cuarto son usualmente todas
                piezas diferentes. El polarizado vs. transparente también
                importa.
              </li>
              <li>
                <span className="font-semibold text-foreground">
                  Quitar el panel de la puerta.
                </span>{" "}
                El panel interior sale para que el técnico pueda acceder al
                regulador y al interior de la cavidad de la puerta. En una
                rotura limpia, este también es el momento en que se
                inspecciona el regulador.
              </li>
              <li>
                <span className="font-semibold text-foreground">
                  Aspirar el vidrio roto.
                </span>{" "}
                Una aspiradora de taller limpia la cavidad de la puerta, el
                riel de la ventana, los rieles del asiento y el piso. El
                vidrio templado se esparce más de lo que la gente espera.
              </li>
              <li>
                <span className="font-semibold text-foreground">
                  Instalar el vidrio nuevo.
                </span>{" "}
                El panel nuevo se coloca en el regulador, el panel de la
                puerta regresa a su lugar y la ventana se sube y baja para
                confirmar operación suave.
              </li>
              <li>
                <span className="font-semibold text-foreground">
                  Aspirado final e inspección.
                </span>{" "}
                Un aspirado final recoge cualquier cosa que se haya soltado
                durante la instalación. Los sellos de la ventana se revisan
                para contacto adecuado.
              </li>
            </ol>
            <p>
              Llame al {PHONE} para una explicación telefónica de cómo se ve
              la cita para su vehículo específico.
            </p>
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-secondary/30">
        <div className="mx-auto max-w-3xl px-4 py-14">
          <h2 className="text-3xl font-bold">
            ¿Mi seguro de Texas cubrirá el reemplazo de ventana lateral?
          </h2>
          <div className="mt-4 space-y-4 text-muted-foreground">
            <p>
              En muchos casos, sí — la cobertura comprehensiva en una póliza
              de Texas comúnmente paga el daño de ventana lateral por robos,
              vandalismo e incidentes adyacentes a colisión. El Endoso de
              Vidrio Automotriz que exime el deducible en reparación de
              astillas a veces aplica también al vidrio lateral, dependiendo
              de la aseguradora y cómo está escrita la póliza. La cobertura
              varía, así que vale la pena confirmar con su aseguradora en
              lugar de asumir.
            </p>
            <p>
              Para reclamos de robo específicamente, usualmente se requiere un
              reporte policial antes de que la aseguradora pague. Los
              operadores de DFW a los que enrutamos facturan regularmente a
              State Farm, GEICO, Progressive, Allstate, USAA, Liberty Mutual,
              Farmers y Nationwide en trabajos de ventana lateral. Si el
              deducible excede el costo de reemplazo — lo que es común en
              pólizas de responsabilidad más comprehensiva en Texas — pagar
              en efectivo a menudo es la opción más limpia. Ambos se cotizan
              cuando llama al {PHONE}.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-background">
        <div className="mx-auto max-w-5xl px-4 py-14">
          <h2 className="text-3xl font-bold">
            ¿Dónde en DFW proveen los operadores el reemplazo de ventana
            lateral?
          </h2>
          <p className="mt-4 text-muted-foreground">
            El reemplazo móvil de ventana lateral está disponible en las diez
            ciudades de DFW que servimos. Los estacionamientos de
            apartamentos, decks de oficina y cocheras residenciales son
            configuraciones estándar — llame al {PHONE} para confirmar su
            dirección.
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
                  Reemplazo de Ventana Lateral en {c.name}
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
            Preguntas Frecuentes sobre Reemplazo de Ventana Lateral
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
            ¿Ventana Lateral Rota? Llame al {PHONE} Ahora.
          </h2>
          <p className="mt-3 opacity-80">
            Reemplazo móvil de vidrio lateral el mismo día en todo DFW.
            Aspirado de la cavidad de la puerta incluido.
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
