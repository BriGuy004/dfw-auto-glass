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
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const ENTRY = services.find((s) => s.slug === "same-day-service")!;
const PHONE = siteConfig.phone.display;
const TEL = `tel:${siteConfig.phone.tel}`;
const SMS = `sms:${siteConfig.phone.tel}`;

const SERVICE_DESCRIPTION =
  "Reemplazo de parabrisas, reparación y recalibración ADAS el mismo día en todo DFW. Servicio móvil a su casa o lugar de trabajo, frecuentemente en 2 a 4 horas. Llame al (972) 833-8883.";

const FAQS = [
  {
    question: "¿Qué tan rápido es \"el mismo día\"?",
    answer:
      "Para la mayoría de las llamadas matutinas, un técnico está en sitio entre 2 y 4 horas. Las llamadas vespertinas frecuentemente pasan a temprano de la mañana siguiente, pero le decimos la ventana realista por adelantado cuando llama.",
  },
  {
    question: "¿Cuánto cuesta el servicio el mismo día?",
    answer:
      "El trabajo el mismo día no tiene una tarifa de urgencia. El precio es el mismo que el trabajo programado — típicamente entre $250 y $450 USD para reemplazo de parabrisas dependiendo del vehículo y ADAS, $80 a $150 para reparación de astilla, $200 a $350 para ventana lateral. Llame para una cotización exacta.",
  },
  {
    question: "¿Pueden hacerlo mientras estoy en el trabajo?",
    answer:
      "Sí — el servicio móvil es el predeterminado, no la excepción. La mayoría de los clientes dejan sus llaves con recepción o las dejan en un lugar designado del estacionamiento. El técnico completa el trabajo y le envía un mensaje de texto cuando termine.",
  },
  {
    question: "¿Y si mi seguro va a pagar?",
    answer:
      "Coordinamos la facturación directa con la mayoría de las aseguradoras principales de Texas. Usted paga solo el deducible al momento del servicio, si aplica. La cobertura comprensiva en Texas a menudo significa $0 USD de su bolsillo para reemplazo de parabrisas.",
  },
  {
    question: "¿El trabajo está garantizado?",
    answer:
      "Sí. El técnico local con quien lo conectamos proporciona una garantía de mano de obra (típicamente de por vida mientras usted sea el dueño del vehículo) y la garantía del fabricante del vidrio. Los detalles están en la orden de trabajo antes de que se instale cualquier vidrio.",
  },
];

export const Route = createFileRoute("/es/services/same-day-service")({
  component: ServicePage,
  head: () =>
    buildSeo({
      title: "Servicio de Vidrio Automotriz el Mismo Día en Dallas-Fort Worth",
      description: SERVICE_DESCRIPTION,
      canonical: "/es/services/same-day-service",
      noindex: ENTRY.placeholder ?? false,
      schema: [
        buildServiceSchema({
          serviceName: "Servicio el Mismo Día",
          serviceDescription: SERVICE_DESCRIPTION,
          areaServed: siteConfig.cities.map((c) => `${c.name}, TX`),
        }),
        buildBreadcrumbListSchema({
          items: [
            { name: "Inicio", url: "/es", position: 1 },
            { name: "Servicios", url: "/es/services", position: 2 },
            {
              name: "Servicio el Mismo Día",
              url: "/es/services/same-day-service",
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
              Servicio el Mismo Día en DFW
            </p>
            <h1 className="mt-4 text-3xl font-extrabold leading-tight md:text-5xl">
              Servicio de Vidrio Automotriz el Mismo Día en Dallas-Fort Worth
            </h1>
            <p className="mt-5 text-base text-muted-foreground md:text-lg">
              Cuando se estrella su parabrisas camino al trabajo o le rompen una ventana lateral en el estacionamiento del aeropuerto, "podemos atenderlo la próxima semana" no es una respuesta. Le conectamos con técnicos locales que atienden la mayoría de los trabajos el mismo día que usted llama — frecuentemente en cuestión de horas, con servicio móvil que llega hasta donde usted se encuentre.
            </p>
            <p className="mt-4 text-base text-muted-foreground md:text-lg">
              Llame al{" "}
              <a href={TEL} className="font-semibold text-primary hover:text-primary/80">
                {PHONE}
              </a>{" "}
              para verificar disponibilidad el mismo día para su vehículo y ubicación.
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
                className="rounded-lg border border-border bg-background px-5 py-3 text-base font-semibold hover:bg-accent"
              >
                Envíe una Foto del Daño
              </a>
            </div>
          </div>

          <div id="quote" className="scroll-mt-20">
            <QuoteForm source="service:same-day-service" />
          </div>
        </div>
      </section>

      {/* H2 #1: Qué significa "el mismo día" */}
      <section className="border-t border-border bg-secondary/30">
        <div className="mx-auto max-w-3xl px-4 py-14">
          <h2 className="text-3xl font-bold">Qué significa "el mismo día"</h2>
          <div className="mt-4 space-y-4 text-muted-foreground">
            <p>
              Servicio el mismo día significa un técnico real en su ubicación, el vidrio instalado, el vehículo listo para conducir — todo entre el momento en que llama y el final del día hábil. Para la mayoría de las llamadas hechas antes de las 2:00 PM, esto es el estándar. Las llamadas más tarde en la tarde podrían pasar a la mañana siguiente, pero se lo decimos por adelantado en lugar de programarle ventanas vagas de "esta semana".
            </p>
            <p>Coordinamos trabajo el mismo día para:</p>
            <ul className="ml-5 list-disc space-y-2">
              <li>
                <span className="font-semibold text-foreground">Reemplazo de parabrisas</span> — el trabajo más común el mismo día. Vidrio OEM y equivalente al OEM está en existencia localmente en los talleres asociados para la mayoría de los vehículos modelo 2010 en adelante.
              </li>
              <li>
                <span className="font-semibold text-foreground">Reparación de parabrisas</span> — reparaciones de astillas y grietas cortas (menos de 6 pulgadas) toman entre 30 y 45 minutos de principio a fin. Frecuentemente se hacen mientras usted espera en casa o en el trabajo.
              </li>
              <li>
                <span className="font-semibold text-foreground">Reemplazo de ventana lateral</span> — común después de robos. Más rápido que el trabajo de parabrisas porque no requiere recalibración ADAS.
              </li>
              <li>
                <span className="font-semibold text-foreground">Reemplazo de ventana trasera</span> — tiempo de espera ligeramente más largo para conseguir el vidrio (24-48 horas para algunos vehículos), pero la instalación es el mismo día una vez que llega el vidrio.
              </li>
              <li>
                <span className="font-semibold text-foreground">Recalibración ADAS</span> — se hace en la misma visita que el reemplazo de parabrisas, no como una cita separada.
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* H2 #2: Servicio móvil en todo el metroplex de DFW */}
      <section className="bg-background">
        <div className="mx-auto max-w-3xl px-4 py-14">
          <h2 className="text-3xl font-bold">Servicio móvil en todo el metroplex de DFW</h2>
          <div className="mt-4 space-y-4 text-muted-foreground">
            <p>
              El mismo día no significa que tenga que manejar a un taller con un parabrisas estrellado. El servicio móvil viene incluido — nuestra red cubre Dallas, Plano, Frisco, Richardson, Garland, Mesquite, Irving, Carrollton, Arlington y los suburbios circundantes. El técnico llega a su casa, al estacionamiento de su trabajo, o adonde sea que esté ubicado su vehículo.
            </p>
            <p>Algunas realidades del área de servicio para establecer expectativas:</p>
            <ul className="ml-5 list-disc space-y-2">
              <li>El trabajo móvil de parabrisas requiere clima razonable. Lluvia fuerte o temperaturas por debajo de 4°C (40°F) pueden mover el trabajo a un lugar cubierto.</li>
              <li>Algunas colonias tienen restricciones de la asociación sobre servicio automotriz móvil — trabajamos alrededor de ellas.</li>
              <li>Si está en un estacionamiento de edificio alto del centro, generalmente podemos hacer que funcione; solo menciónelo cuando llame.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* H2 #3: Cómo funciona el seguro */}
      <section className="border-t border-border bg-secondary/30">
        <div className="mx-auto max-w-3xl px-4 py-14">
          <h2 className="text-3xl font-bold">Cómo funciona el seguro para trabajos el mismo día</h2>
          <div className="mt-4 space-y-4 text-muted-foreground">
            <p>
              La mayoría de las aseguradoras principales de Texas — State Farm, Allstate, Progressive, Geico, USAA, Farmers — le permiten presentar un reclamo de vidrio por teléfono o aplicación en menos de 10 minutos. El técnico local con quien lo conectamos maneja la facturación directa con su aseguradora en la mayoría de los casos. Usted firma una orden de trabajo, paga el deducible (si aplica), y el resto va a su aseguradora. La cobertura comprensiva de Texas a menudo incluye reemplazo de parabrisas con $0 USD de deducible, por lo que muchos conductores no pagan nada de su bolsillo.
            </p>
            <p>
              Llame al{" "}
              <a href={TEL} className="font-semibold text-foreground hover:text-primary">
                {PHONE}
              </a>{" "}
              y podemos repasar su situación específica de seguro antes de programar.
            </p>
          </div>
        </div>
      </section>

      {/* H2 #4: Preguntas frecuentes */}
      <section id="faq" className="bg-background">
        <div className="mx-auto max-w-3xl px-4 py-14">
          <h2 className="text-3xl font-bold">Preguntas frecuentes</h2>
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
            ¿Listo para servicio el mismo día?
          </h2>
          <p className="mt-3 opacity-80">
            Llame al {PHONE} para una cotización inmediata y tiempo estimado de llegada, o complete el formulario y le enviaremos un mensaje de texto en 15 minutos.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <a
              href={TEL}
              className="rounded-md bg-brand px-8 py-4 text-lg font-bold text-brand-foreground shadow hover:opacity-90"
            >
              Llame {PHONE}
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
