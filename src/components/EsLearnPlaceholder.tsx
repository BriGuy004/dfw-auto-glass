import { siteConfig } from "@/config/site";

interface EsLearnPlaceholderProps {
  headline: string;
  subhead: string;
}

export function EsLearnPlaceholder({
  headline,
  subhead,
}: EsLearnPlaceholderProps) {
  return (
    <main className="min-h-screen bg-background">
      <section className="container mx-auto max-w-3xl px-4 py-16">
        <h1 className="text-4xl font-bold tracking-tight">{headline}</h1>
        <p className="mt-4 text-lg text-muted-foreground">{subhead}</p>
        <div className="mt-8">
          <a
            href={`tel:${siteConfig.phone.tel}`}
            className="inline-flex items-center justify-center rounded-md bg-primary px-6 py-3 text-base font-semibold text-primary-foreground shadow hover:bg-primary/90"
          >
            Llame Ahora {siteConfig.phone.display}
          </a>
        </div>
        <p className="mt-12 text-sm text-muted-foreground">
          Contenido completo de esta página próximamente. Llame ahora para una
          cotización gratis inmediata.
        </p>
      </section>
    </main>
  );
}
