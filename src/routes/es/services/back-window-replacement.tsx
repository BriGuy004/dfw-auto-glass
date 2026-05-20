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

const ENTRY = services.find((s) => s.slug === "back-window-replacement")!;
const PHONE = siteConfig.phone.display;
const TEL = `tel:${siteConfig.phone.tel}`;
const SMS = `sms:${siteConfig.phone.tel}`;

const SERVICE_DESCRIPTION =
  "Reemplazo de ventana trasera en todo DFW. Reconexión de desempañador, antena y cámara de reversa. Servicio móvil a su casa o lugar de trabajo. Llame al (972) 833-8883.";

const FAQS = [
  {
    question: "¿Cuánto cuesta el reemplazo de ventana trasera en Dallas?",
    answer:
      "Típicamente $250 a $500 USD para la mayoría de los vehículos, dependiendo de si el vidrio tiene desempañador, antena, o polarizado de fábrica integrado. Los vehículos premium y de lujo pueden costar más. Llame para una cotización exacta.",
  },
  {
    question: "¿Cuánto tiempo toma el reemplazo?",
    answer:
      "La instalación toma de 60 a 90 minutos. Agregue de 1 a 2 horas de tiempo de curado del uretano antes de que pueda manejar normalmente. La mayoría de los clientes están de regreso en el vehículo en 2 a 3 horas total.",
  },
  {
    question: "¿Puedo manejar con la ventana trasera rota?",
    answer:
      "Técnicamente puede manejar distancias cortas, pero no se recomienda. Su interior está expuesto al clima y a robos, escombros de la carretera pueden entrar a la cabina a velocidad de carretera, y la integridad estructural del vehículo está comprometida. La mayoría de las aseguradoras consideran su responsabilidad cualquier daño que empeore después de la rotura original si usted demora la reparación.",
  },
  {
    question: "¿El nuevo vidrio coincidirá con mi polarizado existente?",
    answer:
      "Sí, si su polarizado es de fábrica. Si tiene polarizado aftermarket, el vidrio de reemplazo vendrá sin polarizar por defecto — necesitará repolarizar por separado, generalmente $100 a $200 USD solo para el vidrio trasero.",
  },
  {
    question: "¿El trabajo está garantizado?",
    answer:
      "Sí. El técnico con quien lo conectamos proporciona una garantía de mano de obra (típicamente de por vida mientras usted sea el dueño del vehículo) y la garantía del fabricante del vidrio. Los detalles están en la orden de trabajo antes de la instalación.",
  },
];

export const Route = createFileRoute("/es/services/back-window-replacement")({
  component: ServicePage,
  head: () =>
    buildSeo({
      title: "Reemplazo de Ventana Trasera en Dallas-Fort Worth",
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
      {/* Hero */}
      <section className="bg-background">
        <div className="mx-auto grid max-w-6xl items-start gap-10 px-4 py-10 md:grid-cols-[1.1fr_0.9fr] md:gap-12 md:py-14">
          <div className="flex flex-col">
            <p className="text-xs font-semibold uppercase tracking-widest text-brand md:text-sm">
              Reemplazo de Ventana Trasera en DFW
            </p>
            <h1 className="mt-4 text-3xl font-extrabold leading-tight md:text-5xl">
              Reemplazo de Ventana Trasera en Dallas-Fort Worth
            </h1>
            <p className="mt-5 text-base text-muted-foreground md:text-lg">
              Una ventana trasera estrellada es más urgente de lo que la mayoría de los conductores se imagina. Su vidrio trasero no es solo visibilidad — es parte estructural de la jaula de seguridad de su vehículo, lleva la rejilla del desempañador, y en muchos automóviles aloja la antena del radio o la conexión de la cámara de reversa. Manejar con ella rota (o peor, cubierta con plástico) deja su interior expuesto y su vehículo inseguro. Le conectamos con técnicos locales que atienden el reemplazo de ventana trasera en todo el metroplex de DFW, generalmente dentro de 24 a 48 horas después de su llamada.
            </p>
            <p className="mt-4 text-base text-muted-foreground md:text-lg">
              Llame al{" "}
              <a href={TEL} className="font-semibold text-primary hover:text-primary/80">
                {PHONE}
              </a>{" "}
              para una cotización y tiempo de espera de su vehículo específico.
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
            <QuoteForm source="service:back-window-replacement" />
          </div>
        </div>
      </section>

      {/* H2 #1: Qué implica el reemplazo de ventana trasera */}
      <section className="border-t border-border bg-secondary/30">
        <div className="mx-auto max-w-3xl px-4 py-14">
          <h2 className="text-3xl font-bold">Qué implica el reemplazo de ventana trasera</h2>
          <div className="mt-4 space-y-4 text-muted-foreground">
            <p>
              El reemplazo de ventana trasera es más complejo mecánicamente que el cambio de una ventana lateral. El vidrio es curvo, frecuentemente con desempañador, a veces polarizado de fábrica, y va sellado a la carrocería con adhesivo de uretano que requiere tiempo de curado. Un trabajo típico:
            </p>
            <ol className="ml-5 list-decimal space-y-2">
              <li>
                <span className="font-semibold text-foreground">Evaluación</span> — confirmar el vidrio exacto necesario (año, marca, modelo, versión, opciones como sensores de lluvia o antenas).
              </li>
              <li>
                <span className="font-semibold text-foreground">Conseguir el vidrio</span> — muchas ventanas traseras están en existencia localmente, pero algunos vehículos requieren 24 a 48 horas para que llegue la pieza correcta del proveedor.
              </li>
              <li>
                <span className="font-semibold text-foreground">Remoción</span> — vidrio viejo y piezas rotas aspiradas, canal de la carrocería limpiado de escombros.
              </li>
              <li>
                <span className="font-semibold text-foreground">Instalación</span> — cordón fresco de uretano, vidrio colocado, rejilla del desempañador conectada si aplica.
              </li>
              <li>
                <span className="font-semibold text-foreground">Tiempo de curado</span> — el uretano requiere de 1 a 2 horas de tiempo seguro de salida antes de que el vehículo esté listo para uso normal. Manejo en carretera y lavados de auto esperan 24 horas.
              </li>
            </ol>
          </div>
        </div>
      </section>

      {/* H2 #2: Causas comunes */}
      <section className="bg-background">
        <div className="mx-auto max-w-3xl px-4 py-14">
          <h2 className="text-3xl font-bold">Causas comunes que vemos en DFW</h2>
          <div className="mt-4 space-y-4 text-muted-foreground">
            <ul className="ml-5 list-disc space-y-2">
              <li>
                <span className="font-semibold text-foreground">Robos</span> — dejar objetos de valor visibles en un vehículo estacionado, especialmente en distritos de entretenimiento y estacionamientos de centros comerciales
              </li>
              <li>
                <span className="font-semibold text-foreground">Escombros en la carretera</span> — camiones de grava y zonas de construcción en la I-35E, I-635, y la autopista LBJ son reincidentes
              </li>
              <li>
                <span className="font-semibold text-foreground">Granizo</span> — las granizadas de Texas regularmente destruyen ventanas traseras junto con parabrisas
              </li>
              <li>
                <span className="font-semibold text-foreground">Choques con venados</span> — comunes en tramos rurales fuera del metroplex, particularmente en otoño
              </li>
              <li>
                <span className="font-semibold text-foreground">Vidrio defectuoso</span> — raro, pero los defectos de fábrica ocurren y generalmente están cubiertos por la garantía del fabricante
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* H2 #3: Desempañador, antena y conexiones de cámara */}
      <section className="border-t border-border bg-secondary/30">
        <div className="mx-auto max-w-3xl px-4 py-14">
          <h2 className="text-3xl font-bold">Desempañador, antena y conexiones de cámara</h2>
          <div className="mt-4 space-y-4 text-muted-foreground">
            <p>Las ventanas traseras modernas frecuentemente integran electrónicos. El vidrio de reemplazo típicamente incluye:</p>
            <ul className="ml-5 list-disc space-y-2">
              <li>
                <span className="font-semibold text-foreground">Rejilla del desempañador</span> — las líneas horizontales que ve grabadas en el vidrio. El vidrio nuevo viene pre-cableado; el técnico conecta a su arnés existente.
              </li>
              <li>
                <span className="font-semibold text-foreground">Antena</span> — algunos vehículos enrutan antenas de AM/FM a través del vidrio trasero. El vidrio de reemplazo incluye el circuito de la antena.
              </li>
              <li>
                <span className="font-semibold text-foreground">Conexión de cámara de reversa</span> — los vehículos más nuevos enrutan el cableado de la cámara cerca del vidrio trasero. El técnico verifica que la cámara funcione antes de completar el trabajo.
              </li>
              <li>
                <span className="font-semibold text-foreground">Polarizado</span> — el vidrio polarizado de fábrica se reemplaza con polarizado equivalente de fábrica. El polarizado aftermarket puede reaplicarse por separado (generalmente $100-200 USD para el vidrio trasero).
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* H2 #4: Servicio móvil + Seguro */}
      <section className="bg-background">
        <div className="mx-auto max-w-3xl px-4 py-14">
          <h2 className="text-3xl font-bold">Servicio móvil y seguro</h2>
          <div className="mt-4 space-y-4 text-muted-foreground">
            <p>
              Igual que nuestro trabajo de parabrisas, el reemplazo de ventana trasera generalmente es móvil — el técnico llega a su casa o lugar de trabajo. Se prefiere trabajo en interior o cubierto para curar el uretano, pero el trabajo estándar en exterior está bien con clima seco arriba de 4°C (40°F).
            </p>
            <p>
              El seguro automotriz comprensivo de Texas generalmente cubre daños de vidrio por causas no relacionadas con colisión (robos, escombros en la carretera, clima) con $0 USD o un deducible bajo. Las aseguradoras principales — State Farm, Allstate, Progressive, USAA, Farmers, Geico — le permiten presentar el reclamo por teléfono o aplicación, y el técnico local maneja la facturación directa en la mayoría de los casos. Si el daño es por una colisión, generalmente cae bajo su cobertura de colisión y puede tener un deducible más alto.
            </p>
            <p>
              Llame al{" "}
              <a href={TEL} className="font-semibold text-foreground hover:text-primary">
                {PHONE}
              </a>{" "}
              antes de programar para que podamos confirmar qué cubre su póliza.
            </p>
          </div>
        </div>
      </section>

      {/* H2 #5: FAQ */}
      <section id="faq" className="border-t border-border bg-secondary/30">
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
            Programe el reemplazo de ventana trasera
          </h2>
          <p className="mt-3 opacity-80">
            Llame al {PHONE} para una cotización, o complete el formulario para que le devolvamos la llamada en 15 minutos.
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
