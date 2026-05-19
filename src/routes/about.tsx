import { createFileRoute } from "@tanstack/react-router";
import { buildSeo } from "@/lib/seo";
import { siteConfig } from "@/config/site";

export const Route = createFileRoute("/about")({
  component: AboutPage,
  head: () =>
    buildSeo({
      title: "About",
      description:
        "Learn about Dallas Windshield and Auto Glass Pros — DFW auto glass service connecting drivers with vetted local technicians for same-day windshield repair, replacement, and ADAS recalibration.",
      canonical: "/about",
    }),
});

function AboutPage() {
  return (
    <main className="bg-background">
      <section className="container mx-auto max-w-3xl px-4 py-16">
        <h1 className="text-4xl font-bold tracking-tight">
          About Dallas Windshield and Auto Glass Pros
        </h1>

        <p className="mt-6 text-base leading-7">
          Dallas Windshield and Auto Glass Pros is a Dallas-Fort Worth auto glass service connecting drivers with vetted local technicians for same-day windshield repair, replacement, and ADAS recalibration. Whether you're dealing with a fresh rock chip on I-635, a cracked windshield blocking your inspection sticker, or a side window broken from a break-in, we'll get you a real quote and a technician on the way without the runaround.
        </p>

        <h2 className="mt-12 text-2xl font-semibold tracking-tight">What we do</h2>
        <p className="mt-4 text-base leading-7">
          We coordinate auto glass service across the DFW metroplex, from Plano and Frisco down through Dallas, Garland, Mesquite, and the mid-cities. Our network handles:
        </p>
        <ul className="mt-4 list-disc space-y-2 pl-6 text-base leading-7">
          <li>Same-day windshield replacement, often with mobile service at your home or workplace</li>
          <li>Windshield chip and crack repair, including resin injection for repairs under 6 inches</li>
          <li>ADAS camera recalibration after windshield replacement on 2018+ vehicles</li>
          <li>Side window, rear window, and quarter glass replacement</li>
          <li>Insurance claim coordination — we work with all major Texas insurance carriers</li>
        </ul>

        <h2 className="mt-12 text-2xl font-semibold tracking-tight">How it works</h2>
        <p className="mt-4 text-base leading-7">
          You call{" "}
          <a
            href={`tel:${siteConfig.phone.tel}`}
            className="font-semibold text-primary hover:text-primary/80"
          >
            {siteConfig.phone.display}
          </a>{" "}
          or request a quote online. We connect you with a licensed, insured local auto glass technician who handles your job from quote to installation. No middlemen, no high-pressure upsells, no surprises on the bill. Most jobs are scheduled within 24 hours; many same day.
        </p>
        <p className="mt-4 text-base leading-7">
          Servicio en español disponible. Our bilingual team can assist you by phone or online.
        </p>

        <h2 className="mt-12 text-2xl font-semibold tracking-tight">Get a free quote</h2>
        <p className="mt-4 text-base leading-7">
          Call{" "}
          <a
            href={`tel:${siteConfig.phone.tel}`}
            className="font-semibold text-primary hover:text-primary/80"
          >
            {siteConfig.phone.display}
          </a>{" "}
          or use our online quote form. Free quote, no obligation.
        </p>
      </section>
    </main>
  );
}
