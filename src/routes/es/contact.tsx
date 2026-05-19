import { createFileRoute } from "@tanstack/react-router";
import { Phone } from "lucide-react";
import { buildSeo } from "@/lib/seo";
import { siteConfig } from "@/config/site";
import { buildBreadcrumbListSchema } from "@/lib/schema";
import { QuoteForm } from "@/components/QuoteForm";

export const Route = createFileRoute("/es/contact")({
  component: ContactPage,
  head: () =>
    buildSeo({
      title: "Contacte a Dallas Windshield and Auto Glass Pros",
      description:
        "Contacte a Dallas Windshield and Auto Glass Pros para una cotización gratis de vidrio automotriz — reemplazo y reparación de parabrisas el mismo día con servicio móvil en todo el metro DFW.",
      canonical: "/es/contact",
      schema: [
        buildBreadcrumbListSchema({
          items: [
            { name: "Inicio", url: "/es", position: 1 },
            { name: "Contáctenos", url: "/es/contact", position: 2 },
          ],
        }),
      ],
    }),
});

function ContactPage() {
  return (
    <main className="bg-background">
      <section className="container mx-auto max-w-5xl px-4 py-12 md:py-16">
        <div className="grid items-start gap-10 md:grid-cols-[1.1fr_0.9fr] md:gap-12">
          <div className="flex flex-col">
            <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-brand md:text-sm">
              Contáctenos
            </p>
            <h1 className="text-3xl font-extrabold leading-tight md:text-5xl">
              Contacte a Dallas Windshield and Auto Glass Pros
            </h1>
            <p className="mt-5 text-base text-muted-foreground md:text-lg">
              La forma más rápida de comunicarse con nosotros es por teléfono.
              Dígannos el año, marca y modelo de su carro y envíe una foto del
              daño, y un operador local verificado de vidrio automotriz en
              Dallas le enviará un mensaje con una cotización gratis.
            </p>

            <a
              href={`tel:${siteConfig.phone.tel}`}
              className="mt-7 inline-flex items-center justify-center gap-3 rounded-lg bg-primary px-6 text-primary-foreground shadow-lg hover:bg-primary/90"
              style={{ minHeight: "64px" }}
              aria-label={`Llame ${siteConfig.phone.display}`}
            >
              <Phone className="h-5 w-5" />
              <span className="text-xl font-extrabold tracking-tight">
                Llame Ahora {siteConfig.phone.display}
              </span>
            </a>

            <p className="mt-6 text-sm text-muted-foreground">
              Servicio móvil en todo el metro DFW — Dallas, Plano, Garland,
              Mesquite, Richardson, Carrollton, Irving, Lewisville, Frisco y
              McKinney.
            </p>
          </div>

          <div id="quote" className="scroll-mt-20">
            <QuoteForm source="contact" />
          </div>
        </div>
      </section>
    </main>
  );
}
