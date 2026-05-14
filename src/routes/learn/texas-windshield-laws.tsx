import { createFileRoute, Link } from "@tanstack/react-router";
import { Phone } from "lucide-react";
import { buildSeo } from "@/lib/seo";
import { siteConfig } from "@/config/site";
import { buildArticleSchema, buildBreadcrumbListSchema } from "@/lib/schema";
import { learnArticles } from "@/data/learn";

const ENTRY = learnArticles.find((a) => a.slug === "texas-windshield-laws")!;
const PHONE = siteConfig.phone.display;
const TEL = `tel:${siteConfig.phone.tel}`;
const SMS = `sms:${siteConfig.phone.tel}`;

const HEADLINE = "Texas Windshield Laws: What Drivers Need to Know";
const DESCRIPTION =
  "What Texas law actually says about cracked windshields, window tint, and the 2025 inspection changes. Plain-English guide for Dallas drivers.";

export const Route = createFileRoute("/learn/texas-windshield-laws")({
  component: LearnPage,
  head: () =>
    buildSeo({
      title: HEADLINE,
      description: DESCRIPTION,
      canonical: "/learn/texas-windshield-laws",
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
            { name: "Home", url: "/", position: 1 },
            { name: "Learn", url: "/learn", position: 2 },
            { name: HEADLINE, url: "/learn/texas-windshield-laws", position: 3 },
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
          <Link to="/" className="hover:text-foreground">
            Home
          </Link>
          <span className="mx-2">/</span>
          <Link to="/learn" className="hover:text-foreground">
            Learn
          </Link>
        </nav>

        <h1 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl">
          {HEADLINE}
        </h1>

        <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
          If you're driving around Dallas with a cracked windshield, the
          question you actually want answered is: can I get pulled over for
          this? Short answer — yes, but only under specific conditions. Texas
          windshield law is shorter and less specific than people assume.
          Here's what it actually says.
        </p>

        <h2 className="mt-12 text-2xl font-bold tracking-tight md:text-3xl">
          What the law actually says
        </h2>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          The main statute is{" "}
          <strong className="text-foreground">
            Texas Transportation Code §547.613
          </strong>{" "}
          ("Restrictions on Windows"). It doesn't specifically mention cracks
          or chips. What it does say is that it's a misdemeanor to operate a
          vehicle with anything "placed on or attached to" the windshield, side
          window, or rear window that obstructs or reduces the driver's clear
          view.
        </p>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          In practice, officers apply that same standard to damage. A crack
          that blocks your view is treated like a sticker blocking your view.
          If the damage doesn't obstruct your view, the statute doesn't set a
          specific length or size that automatically triggers a ticket —
          despite what some older blog posts will tell you. There are no
          statutory limits like "no cracks over 10 inches" in Texas law.
          That's a myth.
        </p>

        <h2 className="mt-12 text-2xl font-bold tracking-tight md:text-3xl">
          When a crack actually gets you ticketed
        </h2>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          Three factors decide whether your cracked windshield is a problem in
          the eyes of a Texas officer:
        </p>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          <strong className="text-foreground">1. Location.</strong> A crack in
          the driver's direct line of sight is the biggest risk. The "wiper
          sweep area" — the part of the glass cleared by your wipers — is the
          practical danger zone. A crack on the far passenger side, or low and
          out of view, almost never gets ticketed. A crack stretching across
          the driver's view does.
        </p>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          <strong className="text-foreground">2. Severity.</strong> A surface
          chip is treated very differently than a full crack split through both
          layers of laminated glass. Spider-web breaks, intersecting cracks,
          and damage that's visibly weakening the glass get attention.
        </p>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          <strong className="text-foreground">3. Officer discretion.</strong>{" "}
          Because the statute is open-ended, enforcement varies. Dallas city
          patrols typically only mention windshield damage during stops made
          for other reasons. Texas Highway Patrol on I-30, 635, or 75 is more
          likely to cite cracks they spot independently.
        </p>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          A first offense is usually a Class C misdemeanor with fines typically
          running around $100-$200 depending on the county. It's rarely the
          standalone reason for a stop — more often a ticket stacked on top of
          another infraction.
        </p>

        <h2 className="mt-12 text-2xl font-bold tracking-tight md:text-3xl">
          Window tint rules — including the windshield
        </h2>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          Texas window tint law trips a lot of people up because the rule for
          the windshield is different from the rule for side windows.
        </p>
        <ul className="mt-4 list-disc space-y-2 pl-6 text-base leading-relaxed text-muted-foreground">
          <li>
            <strong className="text-foreground">Windshield:</strong>{" "}
            Non-reflective tint is allowed only above the AS-1 line — the small
            horizontal marking near the top of your windshield — or within the
            top five inches, whichever is closer to the top. Tint below that
            line is illegal.
          </li>
          <li>
            <strong className="text-foreground">Front side windows:</strong>{" "}
            Must allow at least 25% light transmission (VLT). Darker is a
            violation.
          </li>
          <li>
            <strong className="text-foreground">
              Rear side windows and rear window:
            </strong>{" "}
            No light transmission requirement, as long as the vehicle has
            working outside mirrors on both sides.
          </li>
          <li>
            <strong className="text-foreground">Reflectivity:</strong> Mirrored
            or metallic tint over 25% reflectivity is illegal anywhere on the
            vehicle.
          </li>
        </ul>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          Medical exemptions exist. To qualify, you need a signed statement
          from a licensed physician or optometrist documenting a medical
          condition that requires reduced light exposure. Keep that paperwork
          in the vehicle.
        </p>

        <h2 className="mt-12 text-2xl font-bold tracking-tight md:text-3xl">
          What changed in 2025 — and what didn't
        </h2>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          The biggest change most people haven't caught up with:{" "}
          <strong className="text-foreground">
            Texas eliminated annual vehicle safety inspections for
            non-commercial vehicles on January 1, 2025
          </strong>
          , under HB 3297. You no longer have to pass a state inspection to
          register your car.
        </p>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          What that means for windshields: a cracked windshield will no longer
          cause your vehicle to "fail inspection" because there is no
          inspection. Older articles still warning about that are out of date.
        </p>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          What didn't change:
        </p>
        <ul className="mt-4 list-disc space-y-2 pl-6 text-base leading-relaxed text-muted-foreground">
          <li>
            §547.613 still applies. You can still get pulled over and ticketed
            for view-obstructing damage.
          </li>
          <li>
            A $7.50 inspection program replacement fee is added to your
            registration regardless.
          </li>
          <li>
            Emissions testing is still required in DFW counties — Dallas,
            Tarrant, Collin, Denton, Ellis, Johnson, Kaufman, Parker, and
            Rockwall. Emissions testing doesn't check your windshield.
          </li>
          <li>
            Commercial vehicles still require annual safety inspections
            statewide.
          </li>
        </ul>

        <h2 className="mt-12 text-2xl font-bold tracking-tight md:text-3xl">
          Commercial drivers — stricter rules
        </h2>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          If you drive a commercial vehicle, federal rules from FMCSA §393.60
          are stricter than Texas state law. A crack that intersects another
          crack, or any damaged area larger than ¾ of an inch (about the size
          of a dime), is out of compliance. Chips must be at least three inches
          apart from each other.
        </p>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          This matters in DFW because the I-30, I-35, and 635 corridors carry
          heavy commercial traffic. Trucks and fleet vehicles can be DOT-flagged
          at a roadside inspection over windshield damage that wouldn't matter
          on a personal car.
        </p>

        <h2 className="mt-12 text-2xl font-bold tracking-tight md:text-3xl">
          What to do if your windshield is damaged
        </h2>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          If the damage is small and outside your line of sight, you have time
          — but cracks spread fast in Texas heat (more on that in our{" "}
          <Link
            to="/learn/windshield-repair-vs-replacement"
            className="text-brand underline-offset-4 hover:underline"
          >
            windshield repair vs replacement guide
          </Link>
          ). If the damage is in your direct view, you're carrying real risk
          every time you drive: physical safety, ticket risk, and reduced
          airbag and structural performance in a collision.
        </p>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          In many cases, Texas comprehensive insurance policies cover
          windshield repair with zero deductible — but the specifics depend on
          your policy. Details in{" "}
          <Link
            to="/learn/insurance-windshield-replacement-texas"
            className="text-brand underline-offset-4 hover:underline"
          >
            Will Insurance Raise My Premiums for a Windshield Claim in Texas?
          </Link>
        </p>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          If you're not sure where your damage falls on the legal line, give
          us a call. We'll connect you with a local Dallas auto glass operator
          who can take a look, give you a straight answer on repair vs
          replacement, and quote both options if both are viable. Mobile
          service across Dallas, Plano, Garland, Irving, and the rest of DFW —
          they come to you.
        </p>

        <div className="mt-10 flex flex-wrap gap-3">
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
            className="inline-flex items-center justify-center rounded-lg border border-border bg-background px-5 py-3 text-base font-semibold hover:bg-accent"
          >
            Text a Photo of the Damage
          </a>
        </div>
      </article>
    </main>
  );
}
