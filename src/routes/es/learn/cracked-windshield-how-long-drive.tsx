import { createFileRoute, Link } from "@tanstack/react-router";
import { Phone } from "lucide-react";
import { buildSeo } from "@/lib/seo";
import { siteConfig } from "@/config/site";
import { buildArticleSchema, buildBreadcrumbListSchema } from "@/lib/schema";
import { learnArticles } from "@/data/learn";

const ENTRY = learnArticles.find(
  (a) => a.slug === "cracked-windshield-how-long-drive",
)!;
const PHONE = siteConfig.phone.display;
const TEL = `tel:${siteConfig.phone.tel}`;
const SMS = `sms:${siteConfig.phone.tel}`;

const HEADLINE =
  "¿Cuánto Tiempo Puede Manejar con un Parabrisas Estrellado en Texas?";
const DESCRIPTION =
  "¿Cuánto tiempo puede manejar con un parabrisas estrellado en Texas? Legalmente — hasta que bloquee su vista. En la práctica — el calor de DFW convierte grietas pequeñas en reemplazos completos rápidamente.";

export const Route = createFileRoute(
  "/es/learn/cracked-windshield-how-long-drive",
)({
  component: LearnPage,
  head: () =>
    buildSeo({
      title: HEADLINE,
      description: DESCRIPTION,
      canonical: "/es/learn/cracked-windshield-how-long-drive",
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
              url: "/es/learn/cracked-windshield-how-long-drive",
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
          ¿Cuánto tiempo puede manejar con un parabrisas estrellado en Texas?
          Legalmente, no hay un número específico de días, pulgadas o semanas
          escrito en el estatuto — lo que importa es si la grieta obstruye la
          vista del conductor. En la práctica, con el calor de DFW, una
          astilla pequeña que ignore en abril a menudo es una grieta de ancho
          completo para julio.
        </p>
        <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
          <strong className="text-foreground">Respuesta corta:</strong> si el
          daño es pequeño y se sitúa fuera de su línea de visión, puede
          manejar con él — pero no por mucho tiempo. Una vez que una grieta
          llega al área de barrido del limpiaparabrisas, está cargando tanto
          riesgo de multa como un problema real de seguridad.
        </p>

        <h2 className="mt-12 text-2xl font-bold tracking-tight md:text-3xl">
          Lo que la ley de Texas realmente dice
        </h2>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          El estatuto que rige es el{" "}
          <strong className="text-foreground">
            Código de Transporte de Texas §547.613
          </strong>{" "}
          ("Restricciones sobre Ventanas"). No enumera una longitud máxima de
          grieta y no nombra el "parabrisas estrellado" como una infracción
          independiente. Lo que sí prohíbe es operar un vehículo con
          cualquier cosa que obstruya o reduzca la vista clara del conductor
          a través del parabrisas, ventanas laterales o ventana trasera.
        </p>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          Los oficiales aplican ese mismo estándar de obstrucción de vista al
          daño. Una grieta que se extiende por su línea de visión frontal se
          trata como una calcomanía en el mismo lugar. Una astilla pequeña
          baja en el lado del pasajero casi nunca se cita. No hay regla de
          "no grietas más largas que 10 pulgadas" en Texas — eso es un mito
          reciclado de códigos de otros estados.
        </p>

        <h2 className="mt-12 text-2xl font-bold tracking-tight md:text-3xl">
          Cuándo un oficial de Texas realmente le pondrá multa
        </h2>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          Tres cosas deciden si su daño se convierte en una multa:
        </p>
        <ul className="mt-4 list-disc space-y-2 pl-6 text-base leading-relaxed text-muted-foreground">
          <li>
            <strong className="text-foreground">Ubicación de la grieta.</strong>{" "}
            El daño en el área de barrido del limpiaparabrisas — la parte del
            vidrio limpiada por sus limpiaparabrisas, que es aproximadamente
            la línea de visión de trabajo del conductor — es la zona de alto
            riesgo. Lejos del lado del pasajero, bajo cerca del tablero o
            alto cerca del techo rara vez se cita.
          </li>
          <li>
            <strong className="text-foreground">Severidad.</strong> Una astilla
            pequeña en estrella se trata de manera diferente que una grieta
            completa a través de ambas capas de vidrio laminado. Las grietas
            que se intersecan, las roturas en telaraña y el daño que
            visiblemente está empeorando reciben atención.
          </li>
          <li>
            <strong className="text-foreground">
              Dónde está manejando.
            </strong>{" "}
            La Patrulla de Carreteras de Texas en la I-30, I-35 y 635 tiene
            más probabilidad de detectar y citar grietas independientemente
            que una patrulla de ciudad de Dallas o Plano, que tiende a
            señalar el daño del parabrisas solo como un agregado durante una
            parada hecha por otra razón.
          </li>
        </ul>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          Una violación de §547.613 es un delito menor Clase C. Las multas
          típicamente corren entre $100-$250 dependiendo del condado y la
          corte, con un tope estatutario de $500. En muchos casos la corte
          desestimará el cargo si usted presenta prueba de reparación dentro
          del plazo establecido en la citación — el camino estándar de Texas
          de "multa para arreglar" para violaciones de equipo no relacionadas
          con movimiento.
        </p>

        <h2 className="mt-12 text-2xl font-bold tracking-tight md:text-3xl">
          Lo que cambió en 2025 — y lo que no
        </h2>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          Bajo la <strong className="text-foreground">HB 3297</strong>, Texas
          eliminó las inspecciones de seguridad anuales para vehículos no
          comerciales el 1 de enero de 2025. Usted ya no reprueba una
          inspección por un parabrisas estrellado, porque ya no hay
          inspección no comercial.
        </p>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          Lo que no cambió:
        </p>
        <ul className="mt-4 list-disc space-y-2 pl-6 text-base leading-relaxed text-muted-foreground">
          <li>
            La §547.613 sigue en los libros. Todavía puede ser parado y
            citado por daño que obstruya la vista.
          </li>
          <li>
            Una tarifa de reemplazo del programa de inspección de $7.50
            todavía se agrega en el registro de todos modos.
          </li>
          <li>
            Las pruebas de emisiones todavía son obligatorias en los condados
            de emisiones de DFW — Dallas, Tarrant, Collin, Denton, Ellis,
            Johnson, Kaufman, Parker y Rockwall. Las pruebas de emisiones no
            revisan el parabrisas.
          </li>
          <li>
            Los vehículos comerciales todavía requieren inspecciones de
            seguridad anuales en todo el estado, con las reglas federales más
            estrictas de daño a continuación.
          </li>
        </ul>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          Para el panorama completo de lo que Texas prohíbe y no prohíbe,
          vea{" "}
          <Link
            to="/es/learn/texas-windshield-laws"
            className="text-brand underline-offset-4 hover:underline"
          >
            Leyes de Parabrisas en Texas: Lo que los Conductores Necesitan
            Saber
          </Link>
          .
        </p>

        <h2 className="mt-12 text-2xl font-bold tracking-tight md:text-3xl">
          En la práctica — cuánto tiempo le permitirá la grieta manejar con
          ella
        </h2>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          El reloj legal y el reloj físico son diferentes. Aun si ningún
          oficial lo cita, el daño en sí está en un cronómetro. El Norte de
          Texas es inusualmente duro con el vidrio estrellado por tres
          razones:
        </p>
        <ul className="mt-4 list-disc space-y-2 pl-6 text-base leading-relaxed text-muted-foreground">
          <li>
            <strong className="text-foreground">
              Cambios térmicos diarios.
            </strong>{" "}
            El aire acondicionado de cabina a 65°F mientras el tablero se
            sienta bajo el sol de 100°+ crea expansión y contracción constante
            en el borde de cada astilla. Cada ciclo propaga la grieta un poco
            más.
          </li>
          <li>
            <strong className="text-foreground">
              Desechos en la autopista.
            </strong>{" "}
            La I-30, I-35 y 635 lanzan suficiente piedra suelta que un
            impacto fresco sobre una astilla existente está esencialmente
            garantizado en pocos meses de viajes diarios. Un nuevo golpe en
            vidrio dañado usualmente significa reemplazo.
          </li>
          <li>
            <strong className="text-foreground">Temporada de granizo.</strong>{" "}
            La temporada de granizo en el Norte de Texas corre aproximadamente
            de marzo a junio. Un parabrisas astillado que se encuentra con
            una tormenta de granizo casi siempre es un parabrisas perdido en
            lugar de uno reparable.
          </li>
        </ul>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          Una astilla que habría calificado para una reparación con resina de
          $80-$150 en la primera semana frecuentemente se convierte en un
          reemplazo completo de $300-$900 para cuando se extiende más allá
          del área de barrido del limpiaparabrisas. La mayoría de operadores
          le dirán directamente que la reparación temprana es el camino
          barato — vea{" "}
          <Link
            to="/es/learn/windshield-repair-vs-replacement"
            className="text-brand underline-offset-4 hover:underline"
          >
            Reparación vs. Reemplazo de Parabrisas: Cuándo Elegir Cada Uno
          </Link>{" "}
          para las reglas de tamaño, ubicación y extensión que deciden para
          cuál califica su daño.
        </p>

        <h2 className="mt-12 text-2xl font-bold tracking-tight md:text-3xl">
          Conductores comerciales — la regla federal más estricta
        </h2>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          Si su vehículo es comercial, la respuesta es más corta y la regla
          es federal.{" "}
          <strong className="text-foreground">FMCSA §393.60</strong> (49 CFR
          393.60) limita cualquier astilla o grieta única a menos de ¾ de
          pulgada de diámetro dentro del área de visión crítica del
          conductor, y prohíbe cualquier grieta que se interseque. Las áreas
          dañadas deben estar al menos a tres pulgadas de distancia entre sí.
        </p>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          Eso importa en DFW porque los corredores de la I-30, I-35 y 635
          llevan tráfico comercial denso. Las camionetas y vehículos de flota
          enrutados a través del Norte de Texas pueden ser señalados en una
          inspección DOT en carretera por daño que no activaría nada en un
          carro personal.
        </p>

        <h2 className="mt-12 text-2xl font-bold tracking-tight md:text-3xl">
          Una guía de decisión simple
        </h2>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          Si está tratando de decidir si seguir manejando con él, trabaje a
          través de estos en orden:
        </p>
        <ol className="mt-4 list-decimal space-y-3 pl-6 text-base leading-relaxed text-muted-foreground">
          <li>
            <strong className="text-foreground">
              ¿Está en su línea de visión?
            </strong>{" "}
            Si sí, programe el trabajo esta semana. Tanto el riesgo de multa
            como el riesgo de seguridad son reales.
          </li>
          <li>
            <strong className="text-foreground">¿Se está extendiendo?</strong>{" "}
            Si puede ver crecimiento de semana a semana, la reparación con
            resina ya no es una opción. Programe una cotización de reemplazo.
          </li>
          <li>
            <strong className="text-foreground">
              ¿Está a menos de dos pulgadas del borde?
            </strong>{" "}
            El daño en el borde compromete la adherencia estructural entre el
            vidrio y el marco. Reemplácelo.
          </li>
          <li>
            <strong className="text-foreground">
              ¿Es más pequeño que una moneda de 25 centavos, central y
              estable?
            </strong>{" "}
            Una reparación esta semana es típicamente de $80-$150 y toma
            aproximadamente 30 minutos. Esperar hasta que el granizo de
            verano y los desechos de autopista terminen con él es el camino
            caro.
          </li>
        </ol>

        <h2 className="mt-12 text-2xl font-bold tracking-tight md:text-3xl">
          Qué hacer a continuación
        </h2>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          Si no está seguro si su daño es candidato de reparación o
          reemplazo, llámenos. Lo conectaremos con un operador local
          verificado de vidrio automotriz en DFW que puede revisarlo — envíe
          una foto por mensaje, o programe una visita móvil en Dallas, Plano,
          Garland, Irving o en cualquier parte del metro. El operador con el
          que lo conectemos le dará una respuesta directa sobre reparación
          vs. reemplazo y cotizará ambas opciones si ambas aplican.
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
