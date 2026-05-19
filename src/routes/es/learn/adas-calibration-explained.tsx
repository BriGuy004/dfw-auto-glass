import { createFileRoute, Link } from "@tanstack/react-router";
import { Phone } from "lucide-react";
import { buildSeo } from "@/lib/seo";
import { siteConfig } from "@/config/site";
import { buildArticleSchema, buildBreadcrumbListSchema } from "@/lib/schema";
import { learnArticles } from "@/data/learn";

const ENTRY = learnArticles.find(
  (a) => a.slug === "adas-calibration-explained",
)!;
const PHONE = siteConfig.phone.display;
const TEL = `tel:${siteConfig.phone.tel}`;
const SMS = `sms:${siteConfig.phone.tel}`;

const HEADLINE =
  "Calibración ADAS: Por Qué Importa Después del Reemplazo del Parabrisas";
const DESCRIPTION =
  "Saltarse la calibración ADAS después de un reemplazo de parabrisas es el error #1 de los talleres baratos. Qué es, cómo funciona y cómo asegurarse de que se haga correctamente en DFW.";

export const Route = createFileRoute("/es/learn/adas-calibration-explained")({
  component: LearnPage,
  head: () =>
    buildSeo({
      title: HEADLINE,
      description: DESCRIPTION,
      canonical: "/es/learn/adas-calibration-explained",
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
              url: "/es/learn/adas-calibration-explained",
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
          Si su carro fue construido alrededor de 2018 o después, el
          parabrisas ya no es solo un pedazo de vidrio — es un punto de
          montaje para la cámara que opera sus sistemas de seguridad.
          Reemplace el vidrio, y esa cámara tiene que ser reajustada.
          Saltarse ese paso es el atajo #1 que toman los talleres baratos, y
          puede dejar las funciones de seguridad de su carro apuntando al
          lugar incorrecto del camino.
        </p>
        <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
          Esto es qué es realmente la calibración ADAS, por qué importa, y
          cómo asegurarse de que se haga correctamente.
        </p>

        <h2 className="mt-12 text-2xl font-bold tracking-tight md:text-3xl">
          Qué es ADAS — y por qué importa el parabrisas
        </h2>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          ADAS significa{" "}
          <strong className="text-foreground">
            Advanced Driver Assistance Systems
          </strong>{" "}
          (Sistemas Avanzados de Asistencia al Conductor). Es el término
          paraguas para todas las funciones activas de seguridad en los
          carros modernos:
        </p>
        <ul className="mt-4 list-disc space-y-2 pl-6 text-base leading-relaxed text-muted-foreground">
          <li>
            Advertencia de salida de carril y asistente de mantenimiento de
            carril
          </li>
          <li>Advertencia de colisión frontal</li>
          <li>Frenado automático de emergencia (AEB)</li>
          <li>Control de crucero adaptivo</li>
          <li>Reconocimiento de señales de tráfico</li>
          <li>Atenuación automática de luces altas</li>
          <li>
            Algunos sistemas de punto ciego y traseros (aunque muchos de
            estos usan radar en los parachoques, no la cámara del parabrisas)
          </li>
        </ul>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          La gran mayoría de estas funciones dependen de una sola cámara
          frontal montada dentro de su parabrisas, justo detrás del espejo
          retrovisor. Esa cámara "ve" el camino exactamente donde está
          apuntada — y está apuntada por el fabricante a una tolerancia de
          fracciones de un grado.
        </p>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          Cuando el parabrisas sale y uno nuevo entra, aun una instalación
          perfecta cambia ligeramente la dirección de la cámara. El vidrio
          es de un grosor diferente en algunos puntos, el soporte puede
          sentarse ligeramente diferente, el ángulo a través de la curva
          del vidrio nuevo refracta la luz un poco diferente. La cámara no
          sabe que se movió. Solo sigue leyendo el camino — pero ahora desde
          una posición que está una fracción de grado fuera de donde el
          fabricante la colocó.
        </p>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          La calibración es el proceso de enseñarle a la cámara su nueva
          posición para que lea el camino correctamente.
        </p>

        <h2 className="mt-12 text-2xl font-bold tracking-tight md:text-3xl">
          Los dos tipos de calibración
        </h2>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          Los vehículos modernos usan uno o ambos de estos métodos:
        </p>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          <strong className="text-foreground">Calibración estática.</strong>{" "}
          Realizada bajo techo. El operador estaciona el vehículo en una
          bahía nivelada, coloca objetivos especificados por el fabricante a
          distancias y ángulos exactos medidos frente al carro, y ejecuta un
          procedimiento de diagnóstico que le dice a la cámara qué debería
          ver a cada distancia. Toma 30-45 minutos. Requiere piso nivelado,
          condiciones de iluminación específicas y los objetivos correctos
          — por eso no todos los operadores lo hacen.
        </p>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          <strong className="text-foreground">Calibración dinámica.</strong>{" "}
          Realizada en el camino. El operador maneja el vehículo a
          velocidades específicas, en tipos de camino específicos, mientras
          está conectado a una herramienta de escaneo. La cámara reaprende
          su posición rastreando puntos de referencia del mundo real (líneas
          de carril, señales de tráfico, vehículos adelante). Toma 30-60
          minutos incluyendo el tiempo de manejo.
        </p>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          Muchos vehículos necesitan{" "}
          <strong className="text-foreground">ambas</strong> — primero
          estática, luego dinámica para confirmar. Algunos vehículos de alta
          gama requieren equipo exclusivo del concesionario. El operador
          debería poder decirle por adelantado qué procedimiento requiere
          su vehículo específico.
        </p>

        <h2 className="mt-12 text-2xl font-bold tracking-tight md:text-3xl">
          Qué vehículos necesitan calibración
        </h2>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          Una regla razonable: si su carro tiene asistente de mantenimiento
          de carril, control de crucero adaptivo o frenado automático de
          emergencia, necesita calibración después del reemplazo del
          parabrisas.
        </p>
        <ul className="mt-4 list-disc space-y-2 pl-6 text-base leading-relaxed text-muted-foreground">
          <li>
            <strong className="text-foreground">
              Aproximadamente 2018 y más nuevos:
            </strong>{" "}
            asuma ADAS, asuma calibración necesaria.
          </li>
          <li>
            <strong className="text-foreground">
              Aproximadamente 2014-2018:
            </strong>{" "}
            algunos vehículos sí, otros no. Revise la hoja de
            especificaciones de su año y nivel de equipamiento exacto.
          </li>
          <li>
            <strong className="text-foreground">Antes de 2014:</strong> raro
            necesitar calibración, pero aún posible en vehículos de lujo.
          </li>
        </ul>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          Si no está seguro, el operador puede verificar contra su VIN
          antes de cotizar el trabajo.
        </p>

        <h2 className="mt-12 text-2xl font-bold tracking-tight md:text-3xl">
          Qué pasa si se salta la calibración
        </h2>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          Tres riesgos reales:
        </p>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          <strong className="text-foreground">
            1. Lecturas inexactas y alertas falsas.
          </strong>{" "}
          Una cámara mal calibrada no falla con ruido — falla sutilmente. El
          carro puede pensar que un vehículo está en su carril cuando no lo
          está, activando advertencias falsas de salida de carril. O puede
          fallar en detectar obstáculos reales completamente, porque lo que
          se ve como el camino para la cámara está realmente unos pies fuera.
        </p>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          <strong className="text-foreground">
            2. Rendimiento de seguridad reducido.
          </strong>{" "}
          El frenado automático de emergencia está calibrado para activarse
          a distancias específicas. Si la cámara está apuntada ligeramente
          fuera, puede frenar muy tarde — o peor, frenar en el momento
          incorrecto cuando no hay nada ahí. El control de crucero adaptivo
          puede seguir a la distancia incorrecta. El asistente de
          mantenimiento de carril puede dirigir hacia la línea incorrecta.
        </p>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          <strong className="text-foreground">
            3. Exposición a la garantía y responsabilidad.
          </strong>{" "}
          La mayoría de fabricantes requieren calibración post-reemplazo en
          el manual de servicio. Si surge un problema relacionado con ADAS
          después y no calibró, el fabricante puede negar la cobertura de
          garantía en ese componente específico. En un accidente, la
          pregunta de si sus sistemas de seguridad estaban correctamente
          calibrados puede surgir. Su garantía general del vehículo no se
          anula típicamente, pero la cobertura ADAS puede sí.
        </p>

        <h2 className="mt-12 text-2xl font-bold tracking-tight md:text-3xl">
          Señales de alerta: cómo los talleres baratos se saltan esto
        </h2>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          Algunas cosas que vigilar al obtener cotizaciones:
        </p>
        <ul className="mt-4 list-disc space-y-2 pl-6 text-base leading-relaxed text-muted-foreground">
          <li>
            <strong className="text-foreground">
              Cotización muy por debajo de las otras.
            </strong>{" "}
            Un reemplazo real con calibración en un vehículo 2020 debería
            costar $400-$900+ dependiendo del carro. Cotizaciones muy por
            debajo de ese rango a menudo significan que el taller se está
            saltando la calibración completamente.
          </li>
          <li>
            <strong className="text-foreground">
              "Su carro no necesita calibración"
            </strong>{" "}
            — afirmado sin revisar su VIN. Siempre una señal de alerta.
          </li>
          <li>
            <strong className="text-foreground">
              "Lo manejaremos después"
            </strong>{" "}
            o{" "}
            <strong className="text-foreground">
              "déjelo en el concesionario después."
            </strong>{" "}
            La calibración debería pasar al momento del reemplazo, no como
            un viaje separado que tenga que arreglar.
          </li>
          <li>
            <strong className="text-foreground">
              Sin mención del procedimiento estático o dinámico.
            </strong>{" "}
            Un taller que no puede explicar cómo hará la calibración
            probablemente no la está haciendo.
          </li>
        </ul>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          Los operadores con los que lo conectamos en DFW realizan la
          calibración internamente como parte del trabajo de reemplazo, y
          le dirán por adelantado qué procedimiento necesita su vehículo.
        </p>

        <h2 className="mt-12 text-2xl font-bold tracking-tight md:text-3xl">
          Costo y cobertura del seguro
        </h2>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          La calibración típicamente cuesta{" "}
          <strong className="text-foreground">$150-$600</strong> encima del
          reemplazo en sí, dependiendo del vehículo y el tipo de
          procedimiento. Algunos vehículos de lujo cuestan más.
        </p>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          La buena noticia: si está presentando un reclamo de seguro por el
          reemplazo, la calibración casi siempre está cubierta como parte
          del mismo reclamo. Las compañías de seguro la reconocen como un
          paso requerido, no un agregado opcional. Pague su deducible y el
          resto se maneja. Más sobre reclamos de vidrio en Texas en{" "}
          <Link
            to="/es/learn/insurance-windshield-replacement-texas"
            className="text-brand underline-offset-4 hover:underline"
          >
            ¿Subirá Mi Seguro la Prima por un Reclamo de Parabrisas en
            Texas?
          </Link>
        </p>

        <h2 className="mt-12 text-2xl font-bold tracking-tight md:text-3xl">
          Qué preguntar antes de reservar
        </h2>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          Tres preguntas para hacerle a cualquier operador de vidrio
          automotriz que esté cotizando un reemplazo en un vehículo moderno:
        </p>
        <ol className="mt-4 list-decimal space-y-3 pl-6 text-base leading-relaxed text-muted-foreground">
          <li>
            <strong className="text-foreground">
              ¿Mi vehículo necesita calibración ADAS?
            </strong>{" "}
            La respuesta debería ser específica a su VIN, no una suposición.
          </li>
          <li>
            <strong className="text-foreground">
              ¿Realizarán la calibración como parte del trabajo, o me
              enviarán a otro lado?
            </strong>
          </li>
          <li>
            <strong className="text-foreground">
              ¿La calibración está incluida en su cotización, o es extra?
            </strong>
          </li>
        </ol>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          Si recibe respuestas vagas a cualquiera de estas, obtenga otra
          cotización.
        </p>

        <h2 className="mt-12 text-2xl font-bold tracking-tight md:text-3xl">
          Qué hacer a continuación
        </h2>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          Si necesita un parabrisas reemplazado en un vehículo moderno en
          DFW, llámenos. Lo conectaremos con un operador local que maneja la
          calibración ADAS internamente como parte del reemplazo, cotiza
          tanto el vidrio como la calibración por adelantado, y trabaja con
          su compañía de seguros directamente si está presentando un
          reclamo.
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
