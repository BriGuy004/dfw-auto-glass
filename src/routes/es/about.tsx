import { createFileRoute } from "@tanstack/react-router";
import { buildSeo } from "@/lib/seo";
import { siteConfig } from "@/config/site";

export const Route = createFileRoute("/es/about")({
  component: AboutPage,
  head: () =>
    buildSeo({
      title: "Acerca de",
      description:
        "Conozca a Dallas Windshield and Auto Glass Pros — servicio de vidrio automotriz en DFW que conecta a conductores con técnicos locales verificados para reparación de parabrisas, reemplazo y recalibración ADAS el mismo día.",
      canonical: "/es/about",
    }),
});

function AboutPage() {
  return (
    <main className="bg-background">
      <section className="container mx-auto max-w-3xl px-4 py-16">
        <h1 className="text-4xl font-bold tracking-tight">
          Acerca de Dallas Windshield and Auto Glass Pros
        </h1>

        <p className="mt-6 text-base leading-7">
          Dallas Windshield and Auto Glass Pros es un servicio de vidrio automotriz en el área de Dallas-Fort Worth que conecta a los conductores con técnicos locales verificados para reparación de parabrisas, reemplazo y recalibración ADAS el mismo día. Ya sea que tenga una piedra que astilló su parabrisas en la I-635, una grieta que le impide pasar la inspección vehicular, o una ventana lateral rota por un robo, le conseguimos una cotización real y un técnico en camino sin vueltas.
        </p>

        <h2 className="mt-12 text-2xl font-semibold tracking-tight">Lo que hacemos</h2>
        <p className="mt-4 text-base leading-7">
          Coordinamos servicios de vidrio automotriz en todo el metroplex de DFW, desde Plano y Frisco hasta Dallas, Garland, Mesquite y las ciudades intermedias. Nuestra red atiende:
        </p>
        <ul className="mt-4 list-disc space-y-2 pl-6 text-base leading-7">
          <li>Reemplazo de parabrisas el mismo día, frecuentemente con servicio móvil en su casa o lugar de trabajo</li>
          <li>Reparación de astillas y grietas en el parabrisas, incluyendo inyección de resina para reparaciones menores de 6 pulgadas</li>
          <li>Recalibración de cámaras ADAS después de un reemplazo de parabrisas en vehículos modelo 2018 en adelante</li>
          <li>Reemplazo de ventanas laterales, ventana trasera y vidrios de cuarto</li>
          <li>Coordinación con su aseguradora — trabajamos con todas las aseguradoras principales de Texas</li>
        </ul>

        <h2 className="mt-12 text-2xl font-semibold tracking-tight">Cómo funciona</h2>
        <p className="mt-4 text-base leading-7">
          Usted llama al{" "}
          <a
            href={`tel:${siteConfig.phone.tel}`}
            className="font-semibold text-primary hover:text-primary/80"
          >
            {siteConfig.phone.display}
          </a>{" "}
          o solicita una cotización en línea. Le conectamos con un técnico de vidrio automotriz local con licencia y seguro, quien se encarga de su servicio desde la cotización hasta la instalación. Sin intermediarios, sin presión para vender más, sin sorpresas en la cuenta. La mayoría de los trabajos se programan en menos de 24 horas; muchos el mismo día.
        </p>

        <h2 className="mt-12 text-2xl font-semibold tracking-tight">Obtenga una cotización gratis</h2>
        <p className="mt-4 text-base leading-7">
          Llame al{" "}
          <a
            href={`tel:${siteConfig.phone.tel}`}
            className="font-semibold text-primary hover:text-primary/80"
          >
            {siteConfig.phone.display}
          </a>{" "}
          o use nuestro formulario de cotización en línea. Cotización gratis, sin compromiso, sin spam.
        </p>
      </section>
    </main>
  );
}
