import { createFileRoute, Link } from "@tanstack/react-router";
import { Phone } from "lucide-react";
import { buildSeo } from "@/lib/seo";
import { siteConfig } from "@/config/site";
import { buildArticleSchema, buildBreadcrumbListSchema } from "@/lib/schema";
import { learnArticles } from "@/data/learn";

const ENTRY = learnArticles.find((a) => a.slug === "texas-windshield-laws")!;
const PHONE = siteConfig.phone.display;
const TEL = `tel:${siteConfig.phone.tel}`;
const SMS = `sms:${siteConfig.phone.tel}`;

const HEADLINE =
  "Leyes de Parabrisas en Texas: Lo que los Conductores Necesitan Saber";
const DESCRIPTION =
  "Lo que la ley de Texas realmente dice sobre parabrisas estrellados, polarizado de ventanas y los cambios de inspección de 2025. Guía en español sencillo para conductores de Dallas.";

export const Route = createFileRoute("/es/learn/texas-windshield-laws")({
  component: LearnPage,
  head: () =>
    buildSeo({
      title: HEADLINE,
      description: DESCRIPTION,
      canonical: "/es/learn/texas-windshield-laws",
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
              url: "/es/learn/texas-windshield-laws",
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
          Si está manejando por Dallas con un parabrisas estrellado, la
          pregunta que realmente quiere que le respondan es: ¿pueden pararme
          por esto? Respuesta corta — sí, pero solo bajo condiciones
          específicas. La ley de parabrisas de Texas es más corta y menos
          específica de lo que la gente asume. Esto es lo que realmente dice.
        </p>

        <h2 className="mt-12 text-2xl font-bold tracking-tight md:text-3xl">
          Lo que la ley realmente dice
        </h2>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          El estatuto principal es el{" "}
          <strong className="text-foreground">
            Código de Transporte de Texas §547.613
          </strong>{" "}
          ("Restricciones sobre Ventanas"). No menciona específicamente
          grietas o astillas. Lo que sí dice es que es un delito menor operar
          un vehículo con cualquier cosa "colocada en o adherida a" el
          parabrisas, ventana lateral o ventana trasera que obstruya o
          reduzca la vista clara del conductor.
        </p>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          En la práctica, los oficiales aplican ese mismo estándar al daño.
          Una grieta que bloquea su vista se trata como una calcomanía que
          bloquea su vista. Si el daño no obstruye su vista, el estatuto no
          establece una longitud o tamaño específico que automáticamente
          genere una multa — a pesar de lo que algunas publicaciones de blog
          más antiguas le dirán. No hay límites estatutarios como "no grietas
          mayores de 10 pulgadas" en la ley de Texas. Eso es un mito.
        </p>

        <h2 className="mt-12 text-2xl font-bold tracking-tight md:text-3xl">
          Cuándo una grieta realmente le genera una multa
        </h2>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          Tres factores deciden si su parabrisas estrellado es un problema a
          los ojos de un oficial de Texas:
        </p>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          <strong className="text-foreground">1. Ubicación.</strong> Una
          grieta en la línea de visión directa del conductor es el mayor
          riesgo. El "área de barrido del limpiaparabrisas" — la parte del
          vidrio limpiada por sus limpiaparabrisas — es la zona práctica de
          peligro. Una grieta lejos del lado del pasajero, o baja y fuera de
          vista, casi nunca recibe multa. Una grieta que se extiende por la
          vista del conductor sí.
        </p>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          <strong className="text-foreground">2. Severidad.</strong> Una
          astilla superficial se trata muy diferente que una grieta completa
          partida a través de ambas capas de vidrio laminado. Las roturas en
          telaraña, grietas que se intersecan y daño que está visiblemente
          debilitando el vidrio reciben atención.
        </p>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          <strong className="text-foreground">
            3. Discreción del oficial.
          </strong>{" "}
          Porque el estatuto es abierto, la aplicación varía. Las patrullas
          de ciudad de Dallas típicamente solo mencionan el daño del
          parabrisas durante paradas hechas por otras razones. La Patrulla
          de Carreteras de Texas en la I-30, 635 o 75 tiene más probabilidad
          de citar grietas que detectan independientemente.
        </p>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          Una primera ofensa usualmente es un delito menor Clase C con
          multas que típicamente corren alrededor de $100-$200 dependiendo
          del condado. Rara vez es la razón independiente para una parada —
          más a menudo una multa apilada sobre otra infracción.
        </p>

        <h2 className="mt-12 text-2xl font-bold tracking-tight md:text-3xl">
          Reglas de polarizado de ventanas — incluyendo el parabrisas
        </h2>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          La ley de polarizado de ventanas de Texas confunde a mucha gente
          porque la regla para el parabrisas es diferente de la regla para
          las ventanas laterales.
        </p>
        <ul className="mt-4 list-disc space-y-2 pl-6 text-base leading-relaxed text-muted-foreground">
          <li>
            <strong className="text-foreground">Parabrisas:</strong> El
            polarizado no reflectante se permite solo arriba de la línea AS-1
            — la pequeña marca horizontal cerca de la parte superior de su
            parabrisas — o dentro de las cinco pulgadas superiores, lo que
            sea más cercano a la parte superior. El polarizado debajo de esa
            línea es ilegal.
          </li>
          <li>
            <strong className="text-foreground">
              Ventanas laterales delanteras:
            </strong>{" "}
            Deben permitir al menos 25% de transmisión de luz (VLT). Más
            oscuro es una violación.
          </li>
          <li>
            <strong className="text-foreground">
              Ventanas laterales traseras y ventana trasera:
            </strong>{" "}
            No hay requisito de transmisión de luz, siempre y cuando el
            vehículo tenga espejos exteriores funcionando en ambos lados.
          </li>
          <li>
            <strong className="text-foreground">Reflectividad:</strong> El
            polarizado de espejo o metálico con más de 25% de reflectividad
            es ilegal en cualquier parte del vehículo.
          </li>
        </ul>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          Existen exenciones médicas. Para calificar, necesita una
          declaración firmada de un médico u optometrista licenciado
          documentando una condición médica que requiera exposición reducida
          a la luz. Mantenga esa documentación en el vehículo.
        </p>

        <h2 className="mt-12 text-2xl font-bold tracking-tight md:text-3xl">
          Lo que cambió en 2025 — y lo que no
        </h2>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          El cambio más grande con el que la mayoría de personas no se ha
          puesto al día:{" "}
          <strong className="text-foreground">
            Texas eliminó las inspecciones anuales de seguridad vehicular
            para vehículos no comerciales el 1 de enero de 2025
          </strong>
          , bajo la HB 3297. Ya no tiene que pasar una inspección estatal
          para registrar su carro.
        </p>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          Lo que eso significa para los parabrisas: un parabrisas estrellado
          ya no causará que su vehículo "repruebe la inspección" porque no
          hay inspección. Los artículos más antiguos que todavía advierten
          sobre eso están desactualizados.
        </p>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          Lo que no cambió:
        </p>
        <ul className="mt-4 list-disc space-y-2 pl-6 text-base leading-relaxed text-muted-foreground">
          <li>
            La §547.613 todavía aplica. Todavía puede ser parado y citado
            por daño que obstruya la vista.
          </li>
          <li>
            Una tarifa de reemplazo del programa de inspección de $7.50 se
            agrega a su registro de todos modos.
          </li>
          <li>
            Las pruebas de emisiones todavía son requeridas en los condados
            de DFW — Dallas, Tarrant, Collin, Denton, Ellis, Johnson,
            Kaufman, Parker y Rockwall. Las pruebas de emisiones no revisan
            su parabrisas.
          </li>
          <li>
            Los vehículos comerciales todavía requieren inspecciones anuales
            de seguridad en todo el estado.
          </li>
        </ul>

        <h2 className="mt-12 text-2xl font-bold tracking-tight md:text-3xl">
          Conductores comerciales — reglas más estrictas
        </h2>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          Si maneja un vehículo comercial, las reglas federales de FMCSA
          §393.60 son más estrictas que la ley estatal de Texas. Una grieta
          que se interseca con otra grieta, o cualquier área dañada más
          grande que ¾ de pulgada (aproximadamente del tamaño de una moneda
          de diez centavos), está fuera de cumplimiento. Las astillas deben
          estar al menos a tres pulgadas de distancia entre sí.
        </p>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          Esto importa en DFW porque los corredores de la I-30, I-35 y 635
          llevan tráfico comercial pesado. Los camiones y vehículos de flota
          pueden ser señalados por DOT en una inspección en carretera por
          daño del parabrisas que no importaría en un carro personal.
        </p>

        <h2 className="mt-12 text-2xl font-bold tracking-tight md:text-3xl">
          Qué hacer si su parabrisas está dañado
        </h2>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          Si el daño es pequeño y fuera de su línea de visión, tiene tiempo
          — pero las grietas se extienden rápido con el calor de Texas (más
          sobre eso en nuestra{" "}
          <Link
            to="/es/learn/windshield-repair-vs-replacement"
            className="text-brand underline-offset-4 hover:underline"
          >
            guía de reparación vs. reemplazo de parabrisas
          </Link>
          ). Si el daño está en su vista directa, está cargando riesgo real
          cada vez que maneja: seguridad física, riesgo de multa, y
          rendimiento reducido del airbag y la estructura en una colisión.
        </p>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          En muchos casos, las pólizas comprehensivas de Texas cubren la
          reparación de parabrisas con cero deducible — pero las
          especificaciones dependen de su póliza. Detalles en{" "}
          <Link
            to="/es/learn/insurance-windshield-replacement-texas"
            className="text-brand underline-offset-4 hover:underline"
          >
            ¿Subirá Mi Seguro la Prima por un Reclamo de Parabrisas en
            Texas?
          </Link>
        </p>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          Si no está seguro de dónde cae su daño en la línea legal,
          llámenos. Lo conectaremos con un operador local de vidrio
          automotriz en Dallas que puede revisarlo, darle una respuesta
          directa sobre reparación vs. reemplazo, y cotizar ambas opciones
          si ambas son viables. Servicio móvil en Dallas, Plano, Garland,
          Irving y el resto de DFW — van a usted.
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
