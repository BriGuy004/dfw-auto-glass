import { createFileRoute } from "@tanstack/react-router";
import { buildSeo } from "@/lib/seo";

export const Route = createFileRoute("/es/terms")({
  component: TermsPage,
  head: () =>
    buildSeo({
      title: "Términos de Servicio",
      description: "Términos de servicio de Dallas Windshield and Auto Glass Pros.",
      canonical: "/es/terms",
      noindex: true,
    }),
});

function TermsPage() {
  return (
    <main className="bg-background">
      <section className="container mx-auto max-w-3xl px-4 py-16">
        <h1 className="text-4xl font-bold tracking-tight">Términos de Servicio</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Texto completo próximamente — contáctenos para más detalles.
        </p>
      </section>
    </main>
  );
}
