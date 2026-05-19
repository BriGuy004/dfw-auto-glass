import { createFileRoute, Link } from "@tanstack/react-router";
import { Phone } from "lucide-react";
import { buildSeo } from "@/lib/seo";
import { siteConfig } from "@/config/site";
import { buildArticleSchema, buildBreadcrumbListSchema } from "@/lib/schema";
import { learnArticles } from "@/data/learn";

const ENTRY = learnArticles.find(
  (a) => a.slug === "insurance-windshield-replacement-texas",
)!;
const PHONE = siteConfig.phone.display;
const TEL = `tel:${siteConfig.phone.tel}`;
const SMS = `sms:${siteConfig.phone.tel}`;

const HEADLINE =
  "¿Subirá Mi Seguro la Prima por un Reclamo de Parabrisas en Texas?";
const DESCRIPTION =
  "Respuesta corta: no, un solo reclamo de vidrio en Texas no subirá sus tarifas. Desglose completo de deducibles, el endoso de vidrio completo y una guía paso a paso para conductores de DFW.";

export const Route = createFileRoute(
  "/es/learn/insurance-windshield-replacement-texas",
)({
  component: LearnPage,
  head: () =>
    buildSeo({
      title: HEADLINE,
      description: DESCRIPTION,
      canonical: "/es/learn/insurance-windshield-replacement-texas",
      noindex: ENTRY.placeholder ?? false,
      schema: [
        buildArticleSchema({
          headline: HEADLINE,
          description: DESCRIPTION,
          datePublished: "2026-05-14",
          dateModified: "2026-05-14",
        }),
        buildBreadcrumbListSchema({
          items: [
            { name: "Inicio", url: "/es", position: 1 },
            { name: "Información", url: "/es/learn", position: 2 },
            {
              name: HEADLINE,
              url: "/es/learn/insurance-windshield-replacement-texas",
              position: 3,
            },
          ],
        }),
      ],
    }),
});

function LearnPage() {
  return (
    <main className="min-h-screen bg-background">
      <article className="container mx-auto max-w-3xl px-4 py-16">
        <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
          <Link to="/es" className="hover:text-foreground">
            Inicio
          </Link>
          <span className="mx-2">/</span>
          <Link to="/es/learn" className="hover:text-foreground">
            Información
          </Link>
        </nav>

        <h1 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl">
          {HEADLINE}
        </h1>

        <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
          Respuesta corta:{" "}
          <strong className="text-foreground">
            No, un solo reclamo de parabrisas no sube sus tarifas de seguro en
            Texas.
          </strong>{" "}
          El daño de vidrio por piedras, desechos o clima se trata como un
          reclamo comprehensivo "sin culpa" — lo que significa que las
          aseguradoras generalmente no lo penalizan por él de la forma en que
          lo harían por una colisión. Pero la respuesta más larga tiene
          matices que vale la pena entender antes de presentar: deducibles,
          reparación vs. reemplazo, reclamos múltiples y algunos mitos por
          aclarar.
        </p>
        <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
          Así es como realmente funcionan los reclamos de vidrio en Texas.
        </p>

        <h2 className="mt-12 text-2xl font-bold tracking-tight md:text-3xl">
          Por qué los reclamos de vidrio no suben las tarifas (usualmente)
        </h2>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          Las compañías de seguro clasifican el daño de auto en dos categorías
          principales:
        </p>
        <ul className="mt-4 list-disc space-y-2 pl-6 text-base leading-relaxed text-muted-foreground">
          <li>
            <strong className="text-foreground">
              Reclamos de colisión
            </strong>{" "}
            — daño que usted causó (chocó con algo, lo chocaron por detrás).
            Estos pueden subir sus tarifas porque reflejan su manejo.
          </li>
          <li>
            <strong className="text-foreground">
              Reclamos comprehensivos
            </strong>{" "}
            — daño de cosas fuera de su control: granizo, robo, fuego,
            animales, desechos cayendo y vidrio.
          </li>
        </ul>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          Una piedra lanzada por un camión en la I-635 es el reclamo
          comprehensivo de libro de texto. Usted no lo causó, no podría
          haberlo prevenido, y no hay forma de "manejar mejor" para evitarlo.
          Las aseguradoras de Texas generalmente tratan los reclamos
          individuales comprehensivos de vidrio como eventos sin culpa que no
          afectan sus tarifas.
        </p>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          Vale la pena notar: esto es estándar de la industria, no ley de
          Texas. Texas no tiene un estatuto que prohíba los aumentos de
          tarifas para reclamos de vidrio — su aseguradora simplemente elige
          no penalizar por ellos bajo la mayoría de circunstancias.
        </p>

        <h2 className="mt-12 text-2xl font-bold tracking-tight md:text-3xl">
          Cuándo un reclamo de vidrio <em>puede</em> subir sus tarifas
        </h2>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          La regla de "un solo reclamo no le perjudicará" tiene límites. Tres
          situaciones que conocer:
        </p>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          <strong className="text-foreground">
            1. Múltiples reclamos en un período corto.
          </strong>{" "}
          Las compañías de seguro usan el reporte CLUE (Comprehensive Loss
          Underwriting Exchange) para rastrear su historial de reclamos en
          todas las aseguradoras. Si presenta múltiples reclamos de vidrio
          dentro de una ventana de 12-24 meses, su aseguradora puede
          señalarlo como mayor riesgo en la renovación — aun si los reclamos
          individuales fueron sin culpa.
        </p>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          <strong className="text-foreground">
            2. Pérdida de descuentos "libre de reclamos".
          </strong>{" "}
          Algunas aseguradoras dan un descuento por no presentar reclamos
          durante varios años. Presentar cualquier reclamo — incluyendo
          vidrio — puede costarle ese descuento, que funciona como un
          pequeño aumento efectivo de tarifa aun si su prima base no cambia.
        </p>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          <strong className="text-foreground">
            3. Tiempo de renovación.
          </strong>{" "}
          Algunas aseguradoras más pequeñas ajustan silenciosamente las
          tarifas después de cualquier reclamo, a veces etiquetándolo como un
          "aumento general de tarifa". Esto es más común con aseguradoras
          regionales que con las grandes nacionales.
        </p>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          Conclusión: un reclamo de astilla por piedra cada par de años es
          esencialmente gratis. Tres reclamos en un año puede que no.
        </p>

        <h2 className="mt-12 text-2xl font-bold tracking-tight md:text-3xl">
          El árbol de decisión del deducible
        </h2>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          Antes de presentar cualquier cosa, conozca su deducible. Esta es la
          cantidad que paga de su bolsillo antes de que el seguro cubra el
          resto. En Texas, los deducibles comprehensivos típicamente van de
          $250 a $1,000. La página de declaraciones de su póliza lo enumera.
        </p>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          Luego compare su deducible con la cotización de reparación:
        </p>
        <ul className="mt-4 list-disc space-y-2 pl-6 text-base leading-relaxed text-muted-foreground">
          <li>
            <strong className="text-foreground">
              Reparación de astilla (~$80-150).
            </strong>{" "}
            Casi siempre más barato que cualquier deducible. Pague de su
            bolsillo. Muchas aseguradoras eximen el deducible para
            reparaciones de astillas de todos modos, porque una reparación de
            $100 es más barata que un reemplazo de $500 que cubrirían más
            tarde.
          </li>
          <li>
            <strong className="text-foreground">
              Reemplazo estándar (~$300-500).
            </strong>{" "}
            Si su deducible es $500, pagará de su bolsillo de cualquier
            manera. Sáltese el reclamo.
          </li>
          <li>
            <strong className="text-foreground">
              Reemplazo con calibración ADAS (~$600-1,200+).
            </strong>{" "}
            Ahora el reclamo tiene sentido, especialmente con un deducible
            de $250 o $500. Las cuentas se voltean a su favor.
          </li>
        </ul>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          Cubrimos reparación vs. reemplazo en detalle en nuestra{" "}
          <Link
            to="/es/learn/windshield-repair-vs-replacement"
            className="text-brand underline-offset-4 hover:underline"
          >
            guía de reparación vs. reemplazo de parabrisas
          </Link>
          .
        </p>

        <h2 className="mt-12 text-2xl font-bold tracking-tight md:text-3xl">
          El endoso de "Vidrio Completo"
        </h2>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          Muchas aseguradoras de Texas ofrecen un agregado opcional llamado{" "}
          <strong className="text-foreground">
            cobertura de Vidrio Completo
          </strong>{" "}
          o un{" "}
          <strong className="text-foreground">Endoso de Vidrio</strong>. Este
          añadido exime su deducible específicamente para reclamos de vidrio.
        </p>
        <ul className="mt-4 list-disc space-y-2 pl-6 text-base leading-relaxed text-muted-foreground">
          <li>
            Costo típico: $2-$5 por mes agregado a su prima
          </li>
          <li>
            Resultado: $0 de su bolsillo para reparación o reemplazo de
            parabrisas
          </li>
          <li>
            Disponible de la mayoría de aseguradoras principales de Texas —
            pero casi siempre es opcional, no automático
          </li>
        </ul>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          Si vive en DFW, donde la I-30, I-35 y 635 lanzan suficientes
          piedras que el daño del parabrisas es prácticamente inevitable, el
          endoso a menudo se paga solo dentro de un año. Llame a su agente
          de seguros y pregunte específicamente: "¿Tengo cobertura de vidrio
          completo en mi póliza comprehensiva?" Si no, pregunte cuánto
          cuesta agregarlo.
        </p>

        <h2 className="mt-12 text-2xl font-bold tracking-tight md:text-3xl">
          Un mito común por aclarar
        </h2>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          Verá artículos en línea afirmando "la ley estatal de Texas requiere
          deducible cero para reclamos de parabrisas".{" "}
          <strong className="text-foreground">Esto es falso.</strong>
        </p>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          Un puñado de estados sí tienen leyes de deducible cero para vidrio
          — Florida, Kentucky, South Carolina, Connecticut, Massachusetts y
          Minnesota. Texas no está en esa lista. En Texas, su deducible
          estándar aplica a menos que haya agregado específicamente el
          endoso de Vidrio Completo a su póliza.
        </p>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          No asuma que su parabrisas es gratis. Verifique con su agente
          antes de programar el trabajo.
        </p>

        <h2 className="mt-12 text-2xl font-bold tracking-tight md:text-3xl">
          Cómo presentar un reclamo de vidrio en Texas, paso a paso
        </h2>
        <ol className="mt-4 list-decimal space-y-3 pl-6 text-base leading-relaxed text-muted-foreground">
          <li>
            <strong className="text-foreground">Documente el daño.</strong>{" "}
            Tome fotos mostrando la grieta o astilla desde múltiples
            ángulos, incluyendo una toma amplia que muestre la ubicación en
            el parabrisas.
          </li>
          <li>
            <strong className="text-foreground">
              Llame a su compañía de seguros.
            </strong>{" "}
            Use el número de reclamos en su tarjeta o la aplicación móvil.
            Pregunte: ¿Es esto un reclamo comprehensivo? ¿Cuál es mi
            deducible? ¿Tengo cobertura de vidrio completo?
          </li>
          <li>
            <strong className="text-foreground">Obtenga una cotización.</strong>{" "}
            Llámenos al {PHONE}. Lo conectaremos con un operador local de DFW
            que puede cotizar tanto reparación como reemplazo antes de que
            se comprometa con un reclamo.
          </li>
          <li>
            <strong className="text-foreground">
              Decida si presentar
            </strong>{" "}
            basado en las cuentas de cotización-vs-deducible arriba.
          </li>
          <li>
            <strong className="text-foreground">Si presenta:</strong> su
            aseguradora puede sugerir un taller preferido, pero bajo la ley
            de Texas tiene el derecho de elegir el suyo. Solo dígales qué
            operador está usando.
          </li>
          <li>
            <strong className="text-foreground">
              Programe el trabajo.
            </strong>{" "}
            El operador maneja la facturación directamente con su
            aseguradora en la mayoría de casos, y usted paga solo el
            deducible al momento del servicio.
          </li>
        </ol>

        <h2 className="mt-12 text-2xl font-bold tracking-tight md:text-3xl">
          ¿Y la cobertura solo de responsabilidad?
        </h2>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          Si lleva solo la responsabilidad mínima estatal de Texas, su
          póliza no cubre su propio parabrisas. Pagará de su bolsillo. El
          mínimo estatal es cobertura de responsabilidad, que solo cubre el
          daño que causa a otros — no su propio vehículo. Para tener
          cualquier cobertura de vidrio, necesita comprehensiva en su
          póliza.
        </p>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          Esta es una razón por la que agregar comprehensiva (a menudo
          $10-$30/mes para un vehículo más antiguo) puede valer la pena —
          especialmente en DFW donde el daño del parabrisas es tan común.
        </p>

        <h2 className="mt-12 text-2xl font-bold tracking-tight md:text-3xl">
          Qué hacer a continuación
        </h2>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          Si su parabrisas está estrellado o astillado y está tratando de
          averiguar si presentar un reclamo o pagar en efectivo, llámenos
          primero. Le daremos una cotización, le explicaremos las cuentas y
          lo conectaremos con un operador local de vidrio automotriz en
          Dallas que puede manejar el trabajo directamente con su
          aseguradora si decide presentar. Servicio móvil en Dallas, Plano,
          Garland, Irving y el resto de DFW.
        </p>

        <div className="mt-10 flex flex-wrap gap-3">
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
            className="inline-flex items-center justify-center rounded-lg border border-border bg-background px-5 py-3 text-base font-semibold hover:bg-accent"
          >
            Envíe una Foto del Daño
          </a>
        </div>
      </article>
    </main>
  );
}
