import { createFileRoute, Link } from "@tanstack/react-router";
import { Phone } from "lucide-react";
import { buildSeo } from "@/lib/seo";
import { siteConfig } from "@/config/site";
import { buildArticleSchema, buildBreadcrumbListSchema } from "@/lib/schema";
import { learnArticles } from "@/data/learn";

const ENTRY = learnArticles.find((a) => a.slug === "windshield-repair-vs-replacement")!;
const PHONE = siteConfig.phone.display;
const TEL = `tel:${siteConfig.phone.tel}`;
const SMS = `sms:${siteConfig.phone.tel}`;

const HEADLINE = "Windshield Repair vs Replacement: When to Choose Each";
const DESCRIPTION =
  "Repair or replace your windshield? Three simple rules — size, location, and spread — tell you which. Plain-English guide for Dallas drivers.";

export const Route = createFileRoute("/learn/windshield-repair-vs-replacement")({
  component: LearnPage,
  head: () =>
    buildSeo({
      title: HEADLINE,
      description: DESCRIPTION,
      canonical: "/learn/windshield-repair-vs-replacement",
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
            { name: HEADLINE, url: "/learn/windshield-repair-vs-replacement", position: 3 },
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
          Cracked or chipped windshield in Dallas? The first decision is whether
          the damage can be repaired or whether the whole windshield has to come
          out. Three simple rules tell you which — and the answer matters,
          because a repair typically runs around $80-$150 while a full
          replacement can run $300-$900 or more depending on the vehicle.
        </p>
        <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
          Here's how to read your damage before you call anyone.
        </p>

        <h2 className="mt-12 text-2xl font-bold tracking-tight md:text-3xl">
          The three rules
        </h2>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          <strong className="text-foreground">Rule 1 — Size.</strong> A chip
          smaller than a quarter, or a crack shorter than a dollar bill, is
          usually a repair candidate. Larger than that, and you're almost
          certainly looking at replacement.
        </p>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          <strong className="text-foreground">Rule 2 — Location.</strong> If the
          damage sits within about two inches of any edge of the windshield,
          replacement is the safer call. Edge cracks compromise the bond
          between the glass and the frame, which is structural. And if the chip
          or crack is directly in the driver's line of sight, most operators
          will recommend replacement even if the damage is small — because
          repair leaves a faint mark, and you don't want a permanent distraction
          in your forward view.
        </p>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          <strong className="text-foreground">Rule 3 — Spread.</strong> Has the
          crack been growing? Did it appear last week and double in length over
          the weekend? Once a crack is actively spreading, resin won't hold it.
          Replace.
        </p>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          If all three rules say small, central, and stable — repair. If any
          one says big, edge, or spreading — replace.
        </p>

        <h2 className="mt-12 text-2xl font-bold tracking-tight md:text-3xl">
          How windshield repair actually works
        </h2>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          Repair is fast and cheap. A technician injects clear resin into the
          chip or crack under pressure, then cures it with UV light. The resin
          bonds to the glass, restores most of the original strength, and stops
          the damage from spreading. Total appointment time is usually 20-30
          minutes, and mobile operators in DFW can do it in your driveway.
        </p>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          What repair doesn't do is make the damage invisible. You'll still see
          a faint mark where the resin sits, especially up close in bright sun.
          That's why line-of-sight damage usually gets replaced even when it
          would otherwise qualify for repair.
        </p>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          In many cases, Texas comprehensive insurance policies cover windshield
          repair with zero deductible — but the specifics depend on your
          policy. We cover that in detail in{" "}
          <Link
            to="/learn/insurance-windshield-replacement-texas"
            className="text-brand underline-offset-4 hover:underline"
          >
            Will Insurance Raise My Premiums for a Windshield Claim in Texas?
          </Link>
        </p>

        <h2 className="mt-12 text-2xl font-bold tracking-tight md:text-3xl">
          When replacement is the only safe option
        </h2>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          Replacement is necessary when:
        </p>
        <ul className="mt-4 list-disc space-y-2 pl-6 text-base leading-relaxed text-muted-foreground">
          <li>The crack is longer than a dollar bill (roughly six inches)</li>
          <li>The damage reaches the edge of the glass</li>
          <li>There are multiple chips or cracks clustered in a small area</li>
          <li>The damage is in a "bullseye" or "star" pattern larger than a quarter</li>
          <li>The damage sits directly in the driver's line of sight</li>
          <li>The inner layer of the laminated glass is broken, not just the outer</li>
        </ul>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          A modern windshield isn't just a window — it's a structural
          component. It supports roof strength in a rollover, anchors
          passenger-side airbag deployment, and on most vehicles built after
          2018 it carries the forward camera that runs lane-keep assist,
          automatic emergency braking, and adaptive cruise control.
        </p>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          If your car has any of those features, replacement also means ADAS
          calibration — a separate process to re-aim the camera after the new
          glass is in. Skipping calibration is the most common shortcut a cheap
          shop will take, and it can leave your safety systems aimed at the
          wrong spot. More on that in{" "}
          <Link
            to="/learn/adas-calibration-explained"
            className="text-brand underline-offset-4 hover:underline"
          >
            ADAS Calibration: Why It Matters After Windshield Replacement
          </Link>
          .
        </p>

        <h2 className="mt-12 text-2xl font-bold tracking-tight md:text-3xl">
          Why waiting is expensive in Texas
        </h2>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          A chip ignored in February is a 12-inch crack by July. Dallas-Fort
          Worth heat is hard on damaged glass for three reasons:
        </p>
        <ul className="mt-4 list-disc space-y-2 pl-6 text-base leading-relaxed text-muted-foreground">
          <li>
            <strong className="text-foreground">Daily temperature swings.</strong>{" "}
            Cabin AC at 65° while the outside hits 100°+ creates thermal stress
            at the edge of every chip.
          </li>
          <li>
            <strong className="text-foreground">Highway debris.</strong> I-30,
            I-35, and 635 throw rocks constantly. Fresh damage on top of an
            existing chip is a guaranteed replacement.
          </li>
          <li>
            <strong className="text-foreground">Hail season.</strong> From March
            through June, DFW gets hit with regular hail. A chipped windshield
            that meets a hailstorm is usually a totaled windshield.
          </li>
        </ul>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          The math is simple: a repair handled in week one is around a hundred
          bucks. That same chip ignored until it spreads is several hundred
          more.
        </p>

        <h2 className="mt-12 text-2xl font-bold tracking-tight md:text-3xl">
          What to do next
        </h2>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          If you're in Dallas, Plano, Garland, Irving, or anywhere across DFW
          and you're not sure whether your damage can be repaired or has to be
          replaced, give us a call. We'll connect you with a local Dallas auto
          glass operator who can take a look, give you a straight answer, and
          quote both options if both are viable. Mobile service across the
          metro — they come to you, at home, work, or wherever you're parked.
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
