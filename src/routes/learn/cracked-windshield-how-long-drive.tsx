import { createFileRoute, Link } from "@tanstack/react-router";
import { Phone } from "lucide-react";
import { buildSeo } from "@/lib/seo";
import { siteConfig } from "@/config/site";
import { buildArticleSchema, buildBreadcrumbListSchema } from "@/lib/schema";
import { learnArticles } from "@/data/learn";

const ENTRY = learnArticles.find((a) => a.slug === "cracked-windshield-how-long-drive")!;
const PHONE = siteConfig.phone.display;
const TEL = `tel:${siteConfig.phone.tel}`;
const SMS = `sms:${siteConfig.phone.tel}`;

const HEADLINE = "How Long Can You Drive with a Cracked Windshield in Texas?";
const DESCRIPTION =
  "How long can you drive with a cracked windshield in Texas? Legally — until it blocks your view. Practically — DFW heat turns small cracks into full replacements fast.";

export const Route = createFileRoute("/learn/cracked-windshield-how-long-drive")({
  component: LearnPage,
  head: () =>
    buildSeo({
      title: HEADLINE,
      description: DESCRIPTION,
      canonical: "/learn/cracked-windshield-how-long-drive",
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
            { name: HEADLINE, url: "/learn/cracked-windshield-how-long-drive", position: 3 },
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
          How long can you drive with a cracked windshield in Texas? Legally,
          there is no specific number of days, inches, or weeks written into
          the statute — what matters is whether the crack obstructs the
          driver's view. Practically, in DFW heat, a small chip you ignore in
          April is often a full-width crack by July.
        </p>
        <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
          <strong className="text-foreground">Short answer:</strong> if the
          damage is small and sits outside your line of sight, you can drive
          on it — but not for long. Once a crack reaches into the wiper sweep
          area, you are carrying both ticket risk and a real safety problem.
        </p>

        <h2 className="mt-12 text-2xl font-bold tracking-tight md:text-3xl">
          What Texas law actually says
        </h2>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          The governing statute is{" "}
          <strong className="text-foreground">
            Texas Transportation Code §547.613
          </strong>{" "}
          ("Restrictions on Windows"). It does not list a maximum crack length
          and it does not name "cracked windshield" as a standalone offense.
          What it does prohibit is operating a vehicle with anything that
          obstructs or reduces the driver's clear view through the windshield,
          side windows, or rear window.
        </p>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          Officers apply that same view-obstruction standard to damage. A
          crack stretching across your forward sightline is treated like a
          sticker in the same spot. A small chip low on the passenger side is
          almost never cited. There is no "no cracks longer than 10 inches"
          rule in Texas — that's a myth recycled from out-of-state code.
        </p>

        <h2 className="mt-12 text-2xl font-bold tracking-tight md:text-3xl">
          When a Texas officer will actually ticket you
        </h2>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          Three things decide whether your damage becomes a citation:
        </p>
        <ul className="mt-4 list-disc space-y-2 pl-6 text-base leading-relaxed text-muted-foreground">
          <li>
            <strong className="text-foreground">Location of the crack.</strong>{" "}
            Damage in the wiper sweep area — the part of the glass cleared by
            your wipers, which is roughly the driver's working line of sight —
            is the high-risk zone. Far passenger side, low along the dash, or
            high near the roofline is rarely cited.
          </li>
          <li>
            <strong className="text-foreground">Severity.</strong> A small
            star chip is treated differently than a full crack through both
            layers of laminated glass. Intersecting cracks, spider-web breaks,
            and damage that's visibly worsening get attention.
          </li>
          <li>
            <strong className="text-foreground">
              Where you're driving.
            </strong>{" "}
            Texas Highway Patrol on I-30, I-35, and 635 is more likely to spot
            and cite cracks independently than a Dallas or Plano city patrol,
            which tends to flag windshield damage only as an add-on during a
            stop made for another reason.
          </li>
        </ul>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          A §547.613 violation is a Class C misdemeanor. Fines typically run
          $100-$250 depending on the county and the court, with a statutory
          ceiling at $500. In many cases the court will dismiss the charge if
          you produce proof of repair within the timeframe set on the
          citation — Texas's standard "fix-it ticket" path for non-moving
          equipment violations.
        </p>

        <h2 className="mt-12 text-2xl font-bold tracking-tight md:text-3xl">
          What changed in 2025 — and what didn't
        </h2>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          Under <strong className="text-foreground">HB 3297</strong>, Texas
          eliminated annual safety inspections for non-commercial vehicles on
          January 1, 2025. You no longer fail an inspection over a cracked
          windshield, because there is no longer a non-commercial inspection.
        </p>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          What did not change:
        </p>
        <ul className="mt-4 list-disc space-y-2 pl-6 text-base leading-relaxed text-muted-foreground">
          <li>
            §547.613 is still on the books. You can still be pulled over and
            ticketed for view-obstructing damage.
          </li>
          <li>
            A $7.50 inspection program replacement fee is still added at
            registration regardless.
          </li>
          <li>
            Emissions testing is still mandatory in the DFW emissions counties
            — Dallas, Tarrant, Collin, Denton, Ellis, Johnson, Kaufman,
            Parker, and Rockwall. Emissions tests don't check the windshield.
          </li>
          <li>
            Commercial vehicles still require annual safety inspections
            statewide, with the stricter federal damage rules below.
          </li>
        </ul>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          For the full picture on what Texas does and doesn't prohibit, see{" "}
          <Link
            to="/learn/texas-windshield-laws"
            className="text-brand underline-offset-4 hover:underline"
          >
            Texas Windshield Laws: What Drivers Need to Know
          </Link>
          .
        </p>

        <h2 className="mt-12 text-2xl font-bold tracking-tight md:text-3xl">
          Practically — how long the crack will let you drive on it
        </h2>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          The legal clock and the physical clock are different. Even if no
          officer cites you, the damage itself is on a timer. North Texas is
          unusually hard on cracked glass for three reasons:
        </p>
        <ul className="mt-4 list-disc space-y-2 pl-6 text-base leading-relaxed text-muted-foreground">
          <li>
            <strong className="text-foreground">Daily thermal swings.</strong>{" "}
            Cabin AC at 65°F while the dashboard sits in 100°+ sun creates
            constant expansion and contraction at the edge of every chip. Each
            cycle propagates the crack a little further.
          </li>
          <li>
            <strong className="text-foreground">Highway debris.</strong> I-30,
            I-35, and 635 throw enough loose rock that a fresh impact on top
            of an existing chip is essentially guaranteed over a few months of
            commuting. One new hit on damaged glass usually means replacement.
          </li>
          <li>
            <strong className="text-foreground">Hail season.</strong> North
            Texas hail season runs roughly March through June. A chipped
            windshield that meets a hailstorm is almost always a totaled
            windshield rather than a repairable one.
          </li>
        </ul>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          A chip that would have qualified for a $80-$150 resin repair in
          week one frequently becomes a $300-$900 full replacement by the time
          it spreads past the wiper sweep area. Most operators will tell you
          straight up that early repair is the cheap path — see{" "}
          <Link
            to="/learn/windshield-repair-vs-replacement"
            className="text-brand underline-offset-4 hover:underline"
          >
            Windshield Repair vs Replacement: When to Choose Each
          </Link>
          {" "}for the size, location, and spread rules that decide which one
          your damage qualifies for.
        </p>

        <h2 className="mt-12 text-2xl font-bold tracking-tight md:text-3xl">
          Commercial drivers — the stricter federal rule
        </h2>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          If your vehicle is commercial, the answer is shorter and the rule
          is federal.{" "}
          <strong className="text-foreground">FMCSA §393.60</strong> (49 CFR
          393.60) limits any single chip or crack to under ¾ of an inch in
          diameter within the driver's critical viewing area, and prohibits
          any intersecting cracks. Damaged areas must be at least three inches
          apart from each other.
        </p>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          That matters in DFW because the I-30, I-35, and 635 corridors carry
          dense commercial traffic. Trucks and fleet vehicles routed through
          North Texas can be flagged at a DOT roadside inspection for damage
          that wouldn't trigger anything on a personal car.
        </p>

        <h2 className="mt-12 text-2xl font-bold tracking-tight md:text-3xl">
          A simple decision guide
        </h2>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          If you're trying to decide whether to keep driving on it, work
          through these in order:
        </p>
        <ol className="mt-4 list-decimal space-y-3 pl-6 text-base leading-relaxed text-muted-foreground">
          <li>
            <strong className="text-foreground">
              Is it in your line of sight?
            </strong>{" "}
            If yes, schedule the work this week. Both the ticket risk and the
            safety risk are real.
          </li>
          <li>
            <strong className="text-foreground">Is it spreading?</strong> If
            you can see growth from week to week, resin repair is no longer
            an option. Schedule a replacement quote.
          </li>
          <li>
            <strong className="text-foreground">
              Is it within two inches of the edge?
            </strong>{" "}
            Edge damage compromises the structural bond between the glass and
            the frame. Replace it.
          </li>
          <li>
            <strong className="text-foreground">
              Is it smaller than a quarter, central, and stable?
            </strong>{" "}
            A repair this week is typically $80-$150 and takes about 30
            minutes. Waiting until summer hail and highway debris finish it
            off is the expensive path.
          </li>
        </ol>

        <h2 className="mt-12 text-2xl font-bold tracking-tight md:text-3xl">
          What to do next
        </h2>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          If you're not sure whether your damage is a repair candidate or a
          replacement, give us a call. We'll connect you with a vetted local
          DFW auto glass operator who can take a look — text us a photo, or
          schedule a mobile visit in Dallas, Plano, Garland, Irving, or
          anywhere across the metro. The operator we route you to will give
          you a straight answer on repair vs replacement and quote both
          options if both apply.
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
