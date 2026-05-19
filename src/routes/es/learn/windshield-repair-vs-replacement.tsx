import { createFileRoute, Link } from "@tanstack/react-router";
import { Phone } from "lucide-react";
import { buildSeo } from "@/lib/seo";
import { siteConfig } from "@/config/site";
import { buildArticleSchema, buildBreadcrumbListSchema } from "@/lib/schema";
import { learnArticles } from "@/data/learn";

const ENTRY = learnArticles.find(
  (a) => a.slug === "windshield-repair-vs-replacement",
)!;
const PHONE = siteConfig.phone.display;
const TEL = `tel:${siteConfig.phone.tel}`;
const SMS = `sms:${siteConfig.phone.tel}`;

const HEADLINE =
  "Reparación vs. Reemplazo de Parabrisas: Cuándo Elegir Cada Uno";
const DESCRIPTION =
  "¿Reparar o reemplazar su parabrisas? Tres reglas simples — tamaño, ubicación y extensión — le dicen cuál. Guía en español sencillo para conductores de Dallas.";

export const Route = createFileRoute(
  "/es/learn/windshield-repair-vs-replacement",
)({
  component: LearnPage,
  head: () =>
    buildSeo({
      title: HEADLINE,
      description: DESCRIPTION,
      canonical: "/es/learn/windshield-repair-vs-replacement",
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
              url: "/es/learn/windshield-repair-vs-replacement",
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
          ¿Parabrisas estrellado o astillado en Dallas? La primera decisión es
          si el daño puede repararse o si todo el parabrisas tiene que salir.
          Tres reglas simples le dicen cuál — y la respuesta importa, porque
          una reparación típicamente cuesta alrededor de $80-$150 mientras que
          un reemplazo completo puede costar $300-$900 o más dependiendo del
          vehículo.
        </p>
        <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
          Así es cómo leer su daño antes de llamar a alguien.
        </p>

        <h2 className="mt-12 text-2xl font-bold tracking-tight md:text-3xl">
          Las tres reglas
        </h2>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          <strong className="text-foreground">Regla 1 — Tamaño.</strong> Una
          astilla más pequeña que una moneda de 25 centavos, o una grieta más
          corta que un billete de un dólar, usualmente es candidata para
          reparación. Más grande que eso, y casi seguramente está viendo un
          reemplazo.
        </p>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          <strong className="text-foreground">Regla 2 — Ubicación.</strong> Si
          el daño se sitúa a menos de dos pulgadas de cualquier borde del
          parabrisas, el reemplazo es la opción más segura. Las grietas en el
          borde comprometen la adherencia entre el vidrio y el marco, que es
          estructural. Y si la astilla o grieta está directamente en la línea
          de visión del conductor, la mayoría de operadores recomendarán
          reemplazo aun si el daño es pequeño — porque la reparación deja una
          marca tenue, y no quiere una distracción permanente en su vista
          frontal.
        </p>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          <strong className="text-foreground">Regla 3 — Extensión.</strong> ¿La
          grieta ha estado creciendo? ¿Apareció la semana pasada y duplicó su
          longitud durante el fin de semana? Una vez que una grieta se está
          extendiendo activamente, la resina no la sostendrá. Reemplace.
        </p>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          Si las tres reglas dicen pequeño, central y estable — repare. Si
          cualquier una dice grande, borde o extendiéndose — reemplace.
        </p>

        <h2 className="mt-12 text-2xl font-bold tracking-tight md:text-3xl">
          Cómo funciona realmente la reparación de parabrisas
        </h2>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          La reparación es rápida y barata. Un técnico inyecta resina
          transparente en la astilla o grieta bajo presión, luego la cura con
          luz UV. La resina se adhiere al vidrio, restaura la mayor parte de
          la fuerza original y detiene la extensión del daño. El tiempo total
          de la cita usualmente es de 20-30 minutos, y los operadores móviles
          en DFW pueden hacerlo en su cochera.
        </p>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          Lo que la reparación no hace es hacer invisible el daño. Todavía
          verá una marca tenue donde se sienta la resina, especialmente de
          cerca bajo el sol brillante. Por eso el daño en la línea de visión
          usualmente se reemplaza aun cuando de otra forma calificaría para
          reparación.
        </p>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          En muchos casos, las pólizas comprehensivas de Texas cubren la
          reparación de parabrisas con cero deducible — pero las
          especificaciones dependen de su póliza. Cubrimos eso en detalle en{" "}
          <Link
            to="/es/learn/insurance-windshield-replacement-texas"
            className="text-brand underline-offset-4 hover:underline"
          >
            ¿Subirá Mi Seguro la Prima por un Reclamo de Parabrisas en Texas?
          </Link>
        </p>

        <h2 className="mt-12 text-2xl font-bold tracking-tight md:text-3xl">
          Cuándo el reemplazo es la única opción segura
        </h2>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          El reemplazo es necesario cuando:
        </p>
        <ul className="mt-4 list-disc space-y-2 pl-6 text-base leading-relaxed text-muted-foreground">
          <li>
            La grieta es más larga que un billete de un dólar (aproximadamente
            seis pulgadas)
          </li>
          <li>El daño llega al borde del vidrio</li>
          <li>
            Hay múltiples astillas o grietas agrupadas en un área pequeña
          </li>
          <li>
            El daño es en un patrón de "ojo de buey" o "estrella" más grande
            que una moneda de 25 centavos
          </li>
          <li>
            El daño se sitúa directamente en la línea de visión del conductor
          </li>
          <li>
            La capa interior del vidrio laminado está rota, no solo la exterior
          </li>
        </ul>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          Un parabrisas moderno no es solo una ventana — es un componente
          estructural. Soporta la fuerza del techo en una volcadura, ancla el
          despliegue del airbag del lado del pasajero, y en la mayoría de
          vehículos construidos después de 2018 lleva la cámara frontal que
          opera el asistente de carril, el frenado automático de emergencia y
          el control de crucero adaptivo.
        </p>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          Si su carro tiene cualquiera de esas funciones, el reemplazo también
          significa calibración ADAS — un proceso separado para reajustar la
          cámara después de que el vidrio nuevo está colocado. Saltarse la
          calibración es el atajo más común que un taller barato tomará, y
          puede dejar sus sistemas de seguridad apuntando al lugar incorrecto.
          Más sobre eso en{" "}
          <Link
            to="/es/learn/adas-calibration-explained"
            className="text-brand underline-offset-4 hover:underline"
          >
            Calibración ADAS: Por Qué Importa Después del Reemplazo del
            Parabrisas
          </Link>
          .
        </p>

        <h2 className="mt-12 text-2xl font-bold tracking-tight md:text-3xl">
          Por qué esperar es caro en Texas
        </h2>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          Una astilla ignorada en febrero es una grieta de 12 pulgadas para
          julio. El calor de Dallas-Fort Worth es duro con el vidrio dañado
          por tres razones:
        </p>
        <ul className="mt-4 list-disc space-y-2 pl-6 text-base leading-relaxed text-muted-foreground">
          <li>
            <strong className="text-foreground">
              Cambios diarios de temperatura.
            </strong>{" "}
            El aire acondicionado a 65° mientras afuera llega a 100°+ crea
            estrés térmico en el borde de cada astilla.
          </li>
          <li>
            <strong className="text-foreground">
              Desechos en la autopista.
            </strong>{" "}
            La I-30, I-35 y 635 lanzan piedras constantemente. Daño fresco
            sobre una astilla existente es un reemplazo garantizado.
          </li>
          <li>
            <strong className="text-foreground">Temporada de granizo.</strong>{" "}
            De marzo a junio, DFW recibe granizo regular. Un parabrisas
            astillado que se encuentra con una tormenta de granizo usualmente
            es un parabrisas perdido.
          </li>
        </ul>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          Las cuentas son simples: una reparación manejada en la primera
          semana son alrededor de cien dólares. Esa misma astilla ignorada
          hasta que se extiende son varios cientos más.
        </p>

        <h2 className="mt-12 text-2xl font-bold tracking-tight md:text-3xl">
          Qué hacer a continuación
        </h2>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          Si está en Dallas, Plano, Garland, Irving o cualquier parte de DFW y
          no está seguro si su daño puede repararse o tiene que reemplazarse,
          llámenos. Lo conectaremos con un operador local de vidrio automotriz
          en Dallas que puede revisarlo, darle una respuesta directa y cotizar
          ambas opciones si ambas son viables. Servicio móvil en todo el metro
          — van a usted, en casa, trabajo o donde sea que esté estacionado.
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
