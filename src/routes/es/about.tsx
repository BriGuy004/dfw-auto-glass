import { createFileRoute } from "@tanstack/react-router";
import { buildSeo } from "@/lib/seo";
import { siteConfig } from "@/config/site";

export const Route = createFileRoute("/es/about")({
  component: AboutPage,
  head: () =>
    buildSeo({
      title: "Acerca de Nosotros",
      description:
        "Acerca de Dallas Windshield and Auto Glass Pros — equipo local de vidrio automotriz en DFW enfocado en servicio móvil el mismo día, calibración ADAS y precios transparentes.",
      canonical: "/es/about",
    }),
});

function AboutPage() {
  return (
    <main className="bg-background">
      <section className="container mx-auto max-w-3xl px-4 py-16">
        <h1 className="text-4xl font-bold tracking-tight">
          Acerca de {siteConfig.brandName}
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Somos un equipo de vidrio automotriz en Dallas-Fort Worth enfocado en
          servicio móvil el mismo día, calibración ADAS adecuada y precios en
          los que usted puede confiar.
        </p>
        <p className="mt-12 text-sm text-muted-foreground">
          La página completa Acerca de Nosotros estará disponible pronto.
          Mientras tanto, llame al{" "}
          <a
            className="font-semibold text-primary"
            href={`tel:${siteConfig.phone.tel}`}
          >
            {siteConfig.phone.display}
          </a>{" "}
          para una cotización gratis.
        </p>
      </section>
    </main>
  );
}
