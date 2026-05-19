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

const ENTRY = services.find((s) => s.slug === "same-day-service")!;
const PHONE = siteConfig.phone.display;
const TEL = `tel:${siteConfig.phone.tel}`;
const SMS = `sms:${siteConfig.phone.tel}`;

const SERVICE_DESCRIPTION =
  "Same-day windshield replacement, repair, and ADAS recalibration across DFW. Mobile service to your home or workplace, often within 2-4 hours. Call (972) 833-8883.";

const FAQS = [
  {
    question: "How fast is \"same-day\"?",
    answer:
      "For most morning calls, a technician is on-site within 2-4 hours. Afternoon calls often roll to early the next morning, but we tell you the realistic window upfront when you call.",
  },
  {
    question: "What does same-day service cost?",
    answer:
      "Same-day work doesn't carry a rush fee. Pricing is the same as scheduled work — typically $250-450 for windshield replacement depending on vehicle and ADAS, $80-150 for chip repair, $200-350 for side window. Call for an exact quote.",
  },
  {
    question: "Can you do it while I'm at work?",
    answer:
      "Yes — mobile service is the default, not the exception. Most customers leave their keys with reception or drop them in a designated parking spot. The technician completes the work and texts you when done.",
  },
  {
    question: "What if my insurance is paying?",
    answer:
      "We coordinate direct billing with most major Texas carriers. You pay only the deductible at time of service, if any. Comprehensive coverage in Texas often means $0 out-of-pocket for windshield replacement.",
  },
  {
    question: "Is the work guaranteed?",
    answer:
      "Yes. The local technician you're matched with provides a workmanship warranty (typically lifetime for as long as you own the vehicle) and the glass manufacturer's warranty. Specifics are on the work order before any glass is installed.",
  },
];

export const Route = createFileRoute("/services/same-day-service")({
  component: ServicePage,
  head: () =>
    buildSeo({
      title: "Same-Day Auto Glass Service in Dallas-Fort Worth",
      description: SERVICE_DESCRIPTION,
      canonical: "/services/same-day-service",
      noindex: ENTRY.placeholder ?? false,
      schema: [
        buildServiceSchema({
          serviceName: "Same-Day Service",
          serviceDescription: SERVICE_DESCRIPTION,
          areaServed: siteConfig.cities.map((c) => `${c.name}, TX`),
        }),
        buildBreadcrumbListSchema({
          items: [
            { name: "Home", url: "/", position: 1 },
            { name: "Services", url: "/services", position: 2 },
            { name: "Same-Day Service", url: "/services/same-day-service", position: 3 },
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
              DFW Same-Day Service
            </p>
            <h1 className="mt-4 text-3xl font-extrabold leading-tight md:text-5xl">
              Same-Day Auto Glass Service in Dallas-Fort Worth
            </h1>
            <p className="mt-5 text-base text-muted-foreground md:text-lg">
              When your windshield cracks on the drive to work or your side window gets smashed in the airport parking lot, "we can fit you in next week" isn't an answer. We connect you with local technicians who handle most jobs the same day you call — often within hours, with mobile service that comes to wherever you are.
            </p>
            <p className="mt-4 text-base text-muted-foreground md:text-lg">
              Call{" "}
              <a href={TEL} className="font-semibold text-primary hover:text-primary/80">
                {PHONE}
              </a>{" "}
              to check same-day availability for your vehicle and location.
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
            <QuoteForm source="service:same-day-service" />
          </div>
        </div>
      </section>

      {/* H2 #1: What "same-day" actually means */}
      <section className="border-t border-border bg-secondary/30">
        <div className="mx-auto max-w-3xl px-4 py-14">
          <h2 className="text-3xl font-bold">What "same-day" actually means</h2>
          <div className="mt-4 space-y-4 text-muted-foreground">
            <p>
              Same-day service means a real technician at your location, glass installed, vehicle ready to drive — all between the moment you call and the end of business that day. For most calls placed before 2pm, this is standard. Calls later in the afternoon may roll to early the next morning, but we'll tell you that upfront rather than scheduling vague "this week" windows.
            </p>
            <p>We coordinate same-day work for:</p>
            <ul className="ml-5 list-disc space-y-2">
              <li>
                <span className="font-semibold text-foreground">Windshield replacement</span> — the most common same-day job. OEM and OEM-equivalent glass is stocked locally by partner shops for most 2010+ vehicles.
              </li>
              <li>
                <span className="font-semibold text-foreground">Windshield repair</span> — chip and short-crack repairs (under 6 inches) take 30-45 minutes start to finish. Often done while you wait at home or work.
              </li>
              <li>
                <span className="font-semibold text-foreground">Side window replacement</span> — common after break-ins. Faster than windshield work because no ADAS recalibration is involved.
              </li>
              <li>
                <span className="font-semibold text-foreground">Rear window replacement</span> — slightly longer lead time on glass availability (24-48 hours for some vehicles), but install itself is same-day once glass is on hand.
              </li>
              <li>
                <span className="font-semibold text-foreground">ADAS recalibration</span> — done on the same visit as windshield replacement, not as a separate appointment.
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* H2 #2: Mobile service across the DFW metroplex */}
      <section className="bg-background">
        <div className="mx-auto max-w-3xl px-4 py-14">
          <h2 className="text-3xl font-bold">Mobile service across the DFW metroplex</h2>
          <div className="mt-4 space-y-4 text-muted-foreground">
            <p>
              Same-day doesn't mean you have to drive to a shop with a cracked windshield. Mobile service is included — our network covers Dallas, Plano, Frisco, Richardson, Garland, Mesquite, Irving, Carrollton, Arlington, and the surrounding suburbs. The technician comes to your home, your workplace parking lot, or wherever your vehicle is currently sitting.
            </p>
            <p>A few service-area realities to set expectations:</p>
            <ul className="ml-5 list-disc space-y-2">
              <li>Mobile windshield work needs reasonable weather. Heavy rain or temperatures below 40°F can push work to a covered location.</li>
              <li>Some neighborhoods have HOA restrictions on mobile auto service — we'll work around them.</li>
              <li>If you're at a downtown high-rise garage, we can usually still make it work; just mention it when you call.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* H2 #3: How insurance works for same-day jobs */}
      <section className="border-t border-border bg-secondary/30">
        <div className="mx-auto max-w-3xl px-4 py-14">
          <h2 className="text-3xl font-bold">How insurance works for same-day jobs</h2>
          <div className="mt-4 space-y-4 text-muted-foreground">
            <p>
              Most major Texas insurance carriers — State Farm, Allstate, Progressive, Geico, USAA, Farmers — let you file a glass claim by phone or app in under 10 minutes. The local technician you're matched with handles direct billing with your insurer in most cases. You sign a work order, pay the deductible (if any), and the rest goes to your carrier. Texas comprehensive coverage often includes $0-deductible windshield replacement, so many drivers pay nothing out of pocket.
            </p>
            <p>
              Call{" "}
              <a href={TEL} className="font-semibold text-foreground hover:text-primary">
                {PHONE}
              </a>{" "}
              and we can walk through your specific insurance situation before scheduling.
            </p>
          </div>
        </div>
      </section>

      {/* H2 #4: FAQ */}
      <section id="faq" className="bg-background">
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
            Ready for same-day service?
          </h2>
          <p className="mt-3 opacity-80">
            Call {PHONE} for an immediate quote and ETA, or fill out the form and we'll text you back within 15 minutes.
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
