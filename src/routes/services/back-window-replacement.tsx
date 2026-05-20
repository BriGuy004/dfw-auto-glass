import { Phone } from "lucide-react";
import { createFileRoute } from "@tanstack/react-router";
import { buildSeo } from "@/lib/seo";
import { siteConfig } from "@/config/site";
import {
  buildServiceSchema,
  buildBreadcrumbListSchema,
  buildFAQPageSchema,
} from "@/lib/schema";
import { services } from "@/data/services";
import { QuoteForm } from "@/components/QuoteForm";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const ENTRY = services.find((s) => s.slug === "back-window-replacement")!;
const PHONE = siteConfig.phone.display;
const TEL = `tel:${siteConfig.phone.tel}`;
const SMS = `sms:${siteConfig.phone.tel}`;

const SERVICE_DESCRIPTION =
  "Rear window replacement across DFW. Defroster, antenna, and backup camera connections reconnected. Mobile service to your home or workplace. Call (972) 833-8883.";

const FAQS = [
  {
    question: "How much does rear window replacement cost in Dallas?",
    answer:
      "Typically $250-500 for most vehicles, depending on whether the glass has defroster, antenna, or factory tint integrations. Premium and luxury vehicles can run higher. Call for an exact quote.",
  },
  {
    question: "How long does the replacement take?",
    answer:
      "The install itself is 60-90 minutes. Add 1-2 hours of urethane cure time before you can drive normally. Most customers are back in the car within 2-3 hours total.",
  },
  {
    question: "Can I drive with the rear window broken?",
    answer:
      "You can technically drive short distances, but it's not recommended. Your interior is exposed to weather and theft, road debris can enter the cabin at highway speed, and the vehicle's structural integrity is compromised. Most insurance companies treat damage that worsens after the original break as your responsibility if you delay repair.",
  },
  {
    question: "Will the new glass match my existing tint?",
    answer:
      "Yes if your tint is factory. If you have aftermarket tint, the replacement glass will be untinted by default — you'll need to retint separately, usually $100-200 for just the rear glass.",
  },
  {
    question: "Is the work guaranteed?",
    answer:
      "Yes. The technician you're matched with provides workmanship warranty (typically lifetime as long as you own the vehicle) and the glass manufacturer's warranty. Details are on the work order before installation.",
  },
];

export const Route = createFileRoute("/services/back-window-replacement")({
  component: ServicePage,
  head: () =>
    buildSeo({
      title: "Rear Window Replacement in Dallas-Fort Worth",
      description: SERVICE_DESCRIPTION,
      canonical: "/services/back-window-replacement",
      noindex: ENTRY.placeholder ?? false,
      schema: [
        buildServiceSchema({
          serviceName: "Rear Window Replacement",
          serviceDescription: SERVICE_DESCRIPTION,
          areaServed: siteConfig.cities.map((c) => `${c.name}, TX`),
        }),
        buildBreadcrumbListSchema({
          items: [
            { name: "Home", url: "/", position: 1 },
            { name: "Services", url: "/services", position: 2 },
            { name: "Rear Window Replacement", url: "/services/back-window-replacement", position: 3 },
          ],
        }),
        buildFAQPageSchema({ faqs: FAQS }),
      ],
    }),
});

function ServicePage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      {/* Hero */}
      <section className="bg-background">
        <div className="mx-auto grid max-w-6xl items-start gap-10 px-4 py-10 md:grid-cols-[1.1fr_0.9fr] md:gap-12 md:py-14">
          <div className="flex flex-col">
            <p className="text-xs font-semibold uppercase tracking-widest text-brand md:text-sm">
              DFW Rear Window Replacement
            </p>
            <h1 className="mt-4 text-3xl font-extrabold leading-tight md:text-5xl">
              Rear Window Replacement in Dallas-Fort Worth
            </h1>
            <p className="mt-5 text-base text-muted-foreground md:text-lg">
              A shattered rear window is more urgent than most drivers realize. Your back glass isn't just visibility — it's a structural part of your vehicle's safety cage, it carries the defroster grid, and on many cars it houses the radio antenna or backup camera connection. Driving with it broken (or worse, covered in plastic) leaves your interior exposed and your car unsafe. We connect you with local technicians who handle rear window replacement across the DFW metroplex, usually within 24-48 hours of your call.
            </p>
            <p className="mt-4 text-base text-muted-foreground md:text-lg">
              Call{" "}
              <a href={TEL} className="font-semibold text-primary hover:text-primary/80">
                {PHONE}
              </a>{" "}
              for a quote and timeline on your specific vehicle.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={TEL}
                className="inline-flex items-center justify-center gap-3 rounded-lg bg-primary px-6 text-primary-foreground shadow-lg hover:bg-primary/90"
                style={{ minHeight: "64px" }}
                aria-label={`Call ${PHONE}`}
              >
                <Phone className="h-5 w-5" />
                <span className="text-xl font-extrabold tracking-tight">
                  Call {PHONE}
                </span>
              </a>
              <a
                href={SMS}
                className="rounded-lg border border-border bg-background px-5 py-3 text-base font-semibold hover:bg-accent"
              >
                Text a Photo of the Damage
              </a>
            </div>
          </div>

          <div id="quote" className="scroll-mt-20">
            <QuoteForm source="service:back-window-replacement" />
          </div>
        </div>
      </section>

      {/* H2 #1: What rear window replacement involves */}
      <section className="border-t border-border bg-secondary/30">
        <div className="mx-auto max-w-3xl px-4 py-14">
          <h2 className="text-3xl font-bold">What rear window replacement involves</h2>
          <div className="mt-4 space-y-4 text-muted-foreground">
            <p>
              A rear window replacement is mechanically more involved than a side window swap. The glass is curved, often heated (defroster), sometimes tinted from the factory, and bonded into the body with urethane adhesive that needs cure time. A typical job:
            </p>
            <ol className="ml-5 list-decimal space-y-2">
              <li>
                <span className="font-semibold text-foreground">Assessment</span> — confirm the exact glass needed (year, make, model, trim, options like rain sensors or antennas).
              </li>
              <li>
                <span className="font-semibold text-foreground">Glass sourcing</span> — many rear windows are stocked locally, but some vehicles need 24-48 hours for the right part to ship in.
              </li>
              <li>
                <span className="font-semibold text-foreground">Removal</span> — old glass and broken pieces vacuumed out, body channel cleaned of debris.
              </li>
              <li>
                <span className="font-semibold text-foreground">Installation</span> — fresh urethane bead, glass set, defroster grid wired if applicable.
              </li>
              <li>
                <span className="font-semibold text-foreground">Cure time</span> — the urethane needs 1-2 hours of safe drive-away time before the car is ready for normal use. Highway driving and car washes wait 24 hours.
              </li>
            </ol>
          </div>
        </div>
      </section>

      {/* H2 #2: Common causes */}
      <section className="bg-background">
        <div className="mx-auto max-w-3xl px-4 py-14">
          <h2 className="text-3xl font-bold">Common causes we see in DFW</h2>
          <div className="mt-4 space-y-4 text-muted-foreground">
            <ul className="ml-5 list-disc space-y-2">
              <li>
                <span className="font-semibold text-foreground">Break-ins</span> — leaving valuables visible in a parked car, especially in entertainment districts and shopping center lots
              </li>
              <li>
                <span className="font-semibold text-foreground">Road debris</span> — gravel trucks and construction zones on I-35E, I-635, and the LBJ Freeway are repeat offenders
              </li>
              <li>
                <span className="font-semibold text-foreground">Hail</span> — Texas hailstorms regularly destroy rear glass along with windshields
              </li>
              <li>
                <span className="font-semibold text-foreground">Deer strikes</span> — common on rural stretches outside the metroplex, particularly in fall
              </li>
              <li>
                <span className="font-semibold text-foreground">Defective glass</span> — rare, but factory defects do happen and are usually covered by manufacturer warranty
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* H2 #3: Defroster, antenna, camera connections */}
      <section className="border-t border-border bg-secondary/30">
        <div className="mx-auto max-w-3xl px-4 py-14">
          <h2 className="text-3xl font-bold">Defroster, antenna, and camera connections</h2>
          <div className="mt-4 space-y-4 text-muted-foreground">
            <p>Modern rear windows often integrate electronics. Replacement glass typically includes:</p>
            <ul className="ml-5 list-disc space-y-2">
              <li>
                <span className="font-semibold text-foreground">Defroster grid</span> — the horizontal lines you see baked into the glass. New glass comes pre-wired; technician connects to your existing harness.
              </li>
              <li>
                <span className="font-semibold text-foreground">Antenna</span> — some vehicles route AM/FM antennas through the rear glass. Replacement glass includes the antenna circuit.
              </li>
              <li>
                <span className="font-semibold text-foreground">Backup camera connection</span> — newer vehicles route camera wiring near the rear glass. Technician verifies the camera works before completing the job.
              </li>
              <li>
                <span className="font-semibold text-foreground">Tint</span> — factory-tinted glass is replaced with factory-equivalent tint. Aftermarket tint can be reapplied separately (usually $100-200 for the rear glass).
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* H2 #4: Mobile service + Insurance (combined) */}
      <section className="bg-background">
        <div className="mx-auto max-w-3xl px-4 py-14">
          <h2 className="text-3xl font-bold">Mobile service and insurance</h2>
          <div className="mt-4 space-y-4 text-muted-foreground">
            <p>
              Same as our windshield work, rear window replacement is typically mobile — the technician comes to your home or workplace. Indoor or covered work is preferred for curing the urethane, but standard outdoor work is fine in dry weather above 40°F.
            </p>
            <p>
              Texas comprehensive auto insurance usually covers glass damage from non-collision sources (break-ins, road debris, weather) with $0 or a low deductible. Major carriers — State Farm, Allstate, Progressive, USAA, Farmers, Geico — let you file by phone or app, and the local technician handles direct billing in most cases. If the damage is from a collision, it usually falls under your collision coverage and may have a higher deductible.
            </p>
            <p>
              Call{" "}
              <a href={TEL} className="font-semibold text-foreground hover:text-primary">
                {PHONE}
              </a>{" "}
              before scheduling so we can confirm what your policy covers.
            </p>
          </div>
        </div>
      </section>

      {/* H2 #5: FAQ */}
      <section id="faq" className="border-t border-border bg-secondary/30">
        <div className="mx-auto max-w-3xl px-4 py-14">
          <h2 className="text-3xl font-bold">Frequently asked questions</h2>
          <Accordion type="single" collapsible className="mt-8">
            {FAQS.map((f, i) => (
              <AccordionItem key={f.question} value={`item-${i}`}>
                <AccordionTrigger className="text-left font-semibold">
                  {f.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {f.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Final CTA */}
      <section
        className="py-14 text-brand-foreground"
        style={{ backgroundColor: "var(--ink)" }}
      >
        <div className="mx-auto max-w-3xl px-4 text-center">
          <h2 className="text-2xl font-bold md:text-3xl">
            Schedule rear window replacement
          </h2>
          <p className="mt-3 opacity-80">
            Call {PHONE} for a quote, or fill out the form for a callback within 15 minutes.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <a
              href={TEL}
              className="rounded-md bg-brand px-8 py-4 text-lg font-bold text-brand-foreground shadow hover:opacity-90"
            >
              Call {PHONE}
            </a>
            <a
              href={SMS}
              className="rounded-md border border-brand-foreground/40 bg-transparent px-8 py-4 text-lg font-bold text-brand-foreground hover:bg-brand-foreground/10"
            >
              Text a Photo
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
