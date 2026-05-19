import { createFileRoute, Link } from "@tanstack/react-router";
import { Phone } from "lucide-react";
import { buildSeo } from "@/lib/seo";
import { siteConfig } from "@/config/site";
import { buildArticleSchema, buildBreadcrumbListSchema } from "@/lib/schema";
import { learnArticles } from "@/data/learn";

const ENTRY = learnArticles.find(
  (a) => a.slug === "how-long-windshield-replacement-takes",
)!;
const PHONE = siteConfig.phone.display;
const TEL = `tel:${siteConfig.phone.tel}`;
const SMS = `sms:${siteConfig.phone.tel}`;

const HEADLINE = "¿Cuánto Tiempo Tarda un Reemplazo de Parabrisas?";
const DESCRIPTION =
  "Reemplazo estándar de parabrisas: ~60 min de instalación más 1 hora de tiempo de manejo seguro. Cronograma completo incluyendo recalibración ADAS y opciones el mismo día en Dallas.";

export const Route = createFileRoute(
  "/es/learn/how-long-windshield-replacement-takes",
)({
  component: LearnPage,
  head: () =>
    buildSeo({
      title: HEADLINE,
      description: DESCRIPTION,
      canonical: "/es/learn/how-long-windshield-replacement-takes",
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
              url: "/es/learn/how-long-windshield-replacement-takes",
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
          Dos preguntas importan más antes de reservar: ¿cuánto tomará la
          cita, y cuándo puedo manejar de nuevo? Estas son las respuestas
          directas para la mayoría de conductores de Dallas, con las
          salvedades que importan.
        </p>
        <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
          <strong className="text-foreground">Versión rápida:</strong>{" "}
          Aproximadamente 60 minutos para la instalación misma, más otra
          hora de tiempo de manejo seguro. Reserve dos horas en total. Si su
          vehículo necesita recalibración ADAS, agregue 30-60 minutos encima
          de eso.
        </p>

        <h2 className="mt-12 text-2xl font-bold tracking-tight md:text-3xl">
          Qué cubren realmente los 60 minutos de instalación
        </h2>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          La hora de tiempo de instalación se desglosa aproximadamente como:
        </p>
        <ul className="mt-4 list-disc space-y-2 pl-6 text-base leading-relaxed text-muted-foreground">
          <li>
            <strong className="text-foreground">
              Quitar el parabrisas viejo
            </strong>{" "}
            (~15 min) — cortar a través de la adherencia de uretano existente
            y levantar el vidrio limpiamente sin dañar el marco.
          </li>
          <li>
            <strong className="text-foreground">
              Preparación del marco
            </strong>{" "}
            (~10 min) — limpiar la canaleta (el canal metálico al que se
            adhiere el vidrio), imprimar y aplicar uretano fresco.
          </li>
          <li>
            <strong className="text-foreground">
              Colocar el vidrio nuevo
            </strong>{" "}
            (~15 min) — posicionar el parabrisas, presionarlo en el cordón de
            uretano, asegurarlo con ventosas o cinta de retención mientras
            se asienta.
          </li>
          <li>
            <strong className="text-foreground">
              Revisión post-instalación
            </strong>{" "}
            (~10 min) — verificar el sello, limpiar el vidrio, quitar la
            película protectora, inspección de recorrido.
          </li>
        </ul>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          La mayoría de vehículos de pasajeros estándar caben limpiamente
          dentro de la ventana de 60 minutos. Algunas cosas pueden
          extenderlo:
        </p>
        <ul className="mt-4 list-disc space-y-2 pl-6 text-base leading-relaxed text-muted-foreground">
          <li>
            <strong className="text-foreground">
              Canaleta dañada.
            </strong>{" "}
            Si el marco tiene óxido, daño previo o desechos dejados de un
            taller anterior, el operador tiene que prepararla correctamente.
            Saltarse ese paso causa goteras. Agregue 15-20 minutos.
          </li>
          <li>
            <strong className="text-foreground">Vehículo complejo.</strong>{" "}
            Algunas camionetas, SUV grandes y vehículos de lujo tienen
            molduras, sensores o adornos que toman más tiempo para quitar y
            reinstalar. Agregue 15-30 minutos.
          </li>
          <li>
            <strong className="text-foreground">Recalibración ADAS.</strong>{" "}
            Cubierto abajo — esta es la grande.
          </li>
        </ul>

        <h2 className="mt-12 text-2xl font-bold tracking-tight md:text-3xl">
          La recalibración ADAS agrega de 30 a 60 minutos
        </h2>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          Si su vehículo es aproximadamente 2018 o más nuevo, hay buena
          probabilidad de que tenga una cámara frontal montada en el
          parabrisas que opera el asistente de mantenimiento de carril, el
          frenado automático de emergencia y el control de crucero adaptivo.
          Cuando sale el parabrisas, esa cámara tiene que ser recalibrada
          para apuntar correctamente a través del vidrio nuevo.
        </p>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          Dos tipos de calibración:
        </p>
        <ul className="mt-4 list-disc space-y-2 pl-6 text-base leading-relaxed text-muted-foreground">
          <li>
            <strong className="text-foreground">Estática.</strong> Realizada
            bajo techo con objetivos colocados a distancias precisas. Toma
            30-45 minutos.
          </li>
          <li>
            <strong className="text-foreground">Dinámica.</strong> Realizada
            manejando el vehículo a velocidades específicas mientras el
            sistema reaprende. Toma 30-60 minutos incluyendo tiempo de
            manejo.
          </li>
        </ul>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          Algunos vehículos necesitan ambas. Algunos vehículos de alta gama
          requieren equipo exclusivo del concesionario. El operador le dirá
          por adelantado qué tipo necesita su vehículo y cuánto tiempo
          agrega. Saltarse la calibración es el atajo individual más grande
          que un taller barato tomará — más en nuestra{" "}
          <Link
            to="/es/learn/adas-calibration-explained"
            className="text-brand underline-offset-4 hover:underline"
          >
            guía de calibración ADAS
          </Link>
          .
        </p>

        <h2 className="mt-12 text-2xl font-bold tracking-tight md:text-3xl">
          ¿Cuándo puede realmente manejar? La regla de 1 hora
        </h2>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          El tiempo mínimo de manejo seguro es típicamente de aproximadamente{" "}
          <strong className="text-foreground">una hora</strong> después de la
          instalación. Ese es el punto en el que el adhesivo de uretano se
          ha curado lo suficiente para sostener el parabrisas a la fuerza
          requerida para el despliegue del airbag y el rendimiento de
          choque.
        </p>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          Los uretanos modernos de curado rápido pueden alcanzar el manejo
          seguro en tan solo 30 minutos en buenas condiciones. Los productos
          más antiguos o económicos pueden necesitar varias horas. El
          operador le dará el número específico basado en el producto que
          usaron y las condiciones en la instalación. No adivine — espere
          hasta que le den el visto bueno.
        </p>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          <strong className="text-foreground">
            Durante las primeras 24 horas, sí:
          </strong>
        </p>
        <ul className="mt-4 list-disc space-y-2 pl-6 text-base leading-relaxed text-muted-foreground">
          <li>Maneje normalmente una vez que el operador le dé el visto bueno</li>
          <li>
            Deje una ventana ligeramente abierta para igualar la presión al
            cerrar puertas
          </li>
          <li>
            Estacione afuera o en un lugar techado, pero sáltese los lavados
            automáticos de carros
          </li>
        </ul>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          <strong className="text-foreground">
            Durante las primeras 24 horas, no:
          </strong>
        </p>
        <ul className="mt-4 list-disc space-y-2 pl-6 text-base leading-relaxed text-muted-foreground">
          <li>Cierre puertas con fuerza en la primera hora</li>
          <li>
            Pase el vehículo por un lavado automático o de presión
          </li>
          <li>
            Pegue nada al vidrio nuevo (etiqueta de peaje, soporte de
            dashcam, etc.)
          </li>
          <li>Lave a presión cerca de la juntura del parabrisas</li>
          <li>
            Quite la cinta de retención antes de tiempo si el operador
            aplicó alguna
          </li>
        </ul>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          Después de 48 horas, trate el parabrisas como el resto del
          vehículo.
        </p>

        <h2 className="mt-12 text-2xl font-bold tracking-tight md:text-3xl">
          El clima de Texas realmente ayuda
        </h2>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          El uretano se cura más rápido en condiciones cálidas y más lento
          en frío. En DFW, esto funciona a su favor la mayor parte del año.
          Las temperaturas de instalación de verano a menudo acortan los
          tiempos de manejo seguro en lugar de extenderlos. El único clima
          que retrasa significativamente el curado es una racha de frío bajo
          aproximadamente 40°F, lo cual es raro aquí.
        </p>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          La lluvia leve o cielos nublados usualmente no impiden una
          instalación móvil — los operadores trabajan bajo un toldo o en un
          área techada. Las tormentas fuertes o lluvia activa sobre el
          parabrisas mismo pueden forzar una reprogramación. El operador
          revisará el pronóstico antes de salir y se comunicará si algo
          necesita cambiar.
        </p>

        <h2 className="mt-12 text-2xl font-bold tracking-tight md:text-3xl">
          La reparación de astillas y grietas es mucho más rápida
        </h2>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          Si su daño califica para reparación en lugar de reemplazo
          completo, el cronograma es dramáticamente más corto:
        </p>
        <ul className="mt-4 list-disc space-y-2 pl-6 text-base leading-relaxed text-muted-foreground">
          <li>
            <strong className="text-foreground">
              Tiempo total de la cita:
            </strong>{" "}
            aproximadamente 30 minutos
          </li>
          <li>
            <strong className="text-foreground">
              Tiempo de manejo:
            </strong>{" "}
            inmediato
          </li>
        </ul>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          La reparación usa inyección de resina en lugar de adhesión, así
          que no hay ventana de curado antes de manejar. El operador le
          dirá al momento de la cotización si su daño califica — vea nuestra{" "}
          <Link
            to="/es/learn/windshield-repair-vs-replacement"
            className="text-brand underline-offset-4 hover:underline"
          >
            guía de reparación vs. reemplazo de parabrisas
          </Link>
          . Si califica, casi siempre es el camino más rápido y barato.
        </p>

        <h2 className="mt-12 text-2xl font-bold tracking-tight md:text-3xl">
          Servicio el mismo día en todo DFW
        </h2>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          Las citas el mismo día a menudo están disponibles tanto para
          reparación como para reemplazo, especialmente para vehículos de
          pasajeros estándar. Entre más temprano en el día llame, mejor la
          posibilidad de obtener un espacio la misma mañana. Los operadores
          móviles en todo el metro van a usted — sin manejar a un taller,
          sin esperar.
        </p>

        <h2 className="mt-12 text-2xl font-bold tracking-tight md:text-3xl">
          Referencia rápida
        </h2>
        <div className="mt-4 -mx-4 overflow-x-auto px-4 md:mx-0 md:px-0">
          <table className="w-full min-w-[480px] border-collapse text-left text-base text-muted-foreground">
            <thead>
              <tr className="border-b border-border">
                <th className="py-3 pr-4 font-semibold text-foreground">
                  Situación
                </th>
                <th className="py-3 pl-4 font-semibold text-foreground">
                  Tiempo total a planear
                </th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-border">
                <td className="py-3 pr-4 align-top">
                  Reparación de astilla o grieta solamente
                </td>
                <td className="py-3 pl-4 align-top">
                  ~30 min, maneje inmediatamente
                </td>
              </tr>
              <tr className="border-b border-border">
                <td className="py-3 pr-4 align-top">
                  Reemplazo estándar, sin ADAS
                </td>
                <td className="py-3 pl-4 align-top">
                  ~2 horas (60 min instalación + 1 hr manejo seguro)
                </td>
              </tr>
              <tr className="border-b border-border">
                <td className="py-3 pr-4 align-top">
                  Reemplazo con recalibración ADAS
                </td>
                <td className="py-3 pl-4 align-top">~2.5-3 horas total</td>
              </tr>
              <tr>
                <td className="py-3 pr-4 align-top">Cita el mismo día</td>
                <td className="py-3 pl-4 align-top">
                  Llame en la mañana para revisar disponibilidad
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-6 text-base leading-relaxed text-muted-foreground">
          El enfoque más simple: reserve dos horas. La mayoría de clientes
          están de vuelta en el camino dentro de esa ventana.
        </p>

        <h2 className="mt-12 text-2xl font-bold tracking-tight md:text-3xl">
          Reserve una cita el mismo día
        </h2>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          Si necesita un parabrisas reparado o reemplazado en Dallas, Plano,
          Garland, Irving o en cualquier parte de DFW, llámenos. Lo
          conectaremos con un operador local de vidrio automotriz, le
          daremos una estimación de tiempo realista por adelantado y
          confirmaremos la disponibilidad móvil para su área.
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
