import { createFileRoute } from "@tanstack/react-router";
import { buildSeo } from "@/lib/seo";

export const Route = createFileRoute("/es/privacy")({
  component: PrivacyPage,
  head: () =>
    buildSeo({
      title: "Política de Privacidad",
      description: "Política de privacidad de Dallas Windshield and Auto Glass Pros.",
      canonical: "/es/privacy",
      noindex: true,
    }),
});

function PrivacyPage() {
  return (
    <main className="bg-background">
      <section className="container mx-auto max-w-3xl px-4 py-16">
        <h1 className="text-4xl font-bold tracking-tight">Política de Privacidad</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Texto completo próximamente — contáctenos para más detalles.
        </p>
      </section>
    </main>
  );
}
