import { createFileRoute, Link } from "@tanstack/react-router";
import { Phone } from "lucide-react";
import { buildSeo } from "@/lib/seo";
import { siteConfig } from "@/config/site";
import { buildArticleSchema, buildBreadcrumbListSchema } from "@/lib/schema";
import { learnArticles } from "@/data/learn";

const ENTRY = learnArticles.find((a) => a.slug === "insurance-windshield-replacement-texas")!;
const PHONE = siteConfig.phone.display;
const TEL = `tel:${siteConfig.phone.tel}`;
const SMS = `sms:${siteConfig.phone.tel}`;

const HEADLINE = "Will Insurance Raise My Premiums for a Windshield Claim in Texas?";
const DESCRIPTION =
  "Short answer: no, a single Texas glass claim won't raise your rates. Full breakdown of deductibles, the full-glass endorsement, and a step-by-step claim guide for DFW drivers.";

export const Route = createFileRoute("/learn/insurance-windshield-replacement-texas")({
  component: LearnPage,
  head: () =>
    buildSeo({
      title: HEADLINE,
      description: DESCRIPTION,
      canonical: "/learn/insurance-windshield-replacement-texas",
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
            { name: HEADLINE, url: "/learn/insurance-windshield-replacement-texas", position: 3 },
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
          Short answer:{" "}
          <strong className="text-foreground">
            No, a single windshield claim does not raise your insurance rates
            in Texas.
          </strong>{" "}
          Glass damage from rocks, debris, or weather is treated as a
          "no-fault" comprehensive claim — meaning insurers generally don't
          penalize you for it the way they would for a collision. But the
          longer answer has nuances worth understanding before you file:
          deductibles, repair vs replacement, multiple claims, and a few myths
          to clear up.
        </p>
        <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
          Here's how Texas glass claims actually work.
        </p>

        <h2 className="mt-12 text-2xl font-bold tracking-tight md:text-3xl">
          Why glass claims don't raise rates (usually)
        </h2>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          Insurance companies classify auto damage into two main buckets:
        </p>
        <ul className="mt-4 list-disc space-y-2 pl-6 text-base leading-relaxed text-muted-foreground">
          <li>
            <strong className="text-foreground">Collision claims</strong> —
            damage you caused (hit something, got rear-ended). These can raise
            your rates because they reflect on your driving.
          </li>
          <li>
            <strong className="text-foreground">Comprehensive claims</strong> —
            damage from things outside your control: hail, theft, fire,
            animals, falling debris, and glass.
          </li>
        </ul>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          A rock thrown from a truck on I-635 is the textbook comprehensive
          claim. You didn't cause it, you couldn't have prevented it, and
          there's no way to "drive better" to avoid it. Texas insurers
          generally treat single comprehensive glass claims as no-fault events
          that don't affect your rates.
        </p>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          Worth noting: this is industry standard, not Texas law. Texas doesn't
          have a statute prohibiting rate increases for glass claims — your
          insurer simply chooses not to penalize for them under most
          circumstances.
        </p>

        <h2 className="mt-12 text-2xl font-bold tracking-tight md:text-3xl">
          When a glass claim <em>can</em> raise your rates
        </h2>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          The "single claim won't hurt you" rule has limits. Three situations
          to know:
        </p>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          <strong className="text-foreground">
            1. Multiple claims in a short period.
          </strong>{" "}
          Insurance companies use the CLUE (Comprehensive Loss Underwriting
          Exchange) report to track your claims history across all insurers.
          If you file multiple glass claims within a 12-24 month window, your
          insurer may flag you as higher risk at renewal — even if individual
          claims were no-fault.
        </p>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          <strong className="text-foreground">
            2. Loss of "claim-free" discounts.
          </strong>{" "}
          Some insurers give a discount for going claim-free for several years.
          Filing any claim — including glass — can cost you that discount,
          which functions as a small effective rate increase even if your base
          premium doesn't change.
        </p>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          <strong className="text-foreground">3. Renewal timing.</strong> Some
          smaller insurers do quietly adjust rates after any claim, sometimes
          labeling it as a "general rate increase." This is more common with
          regional carriers than with major national ones.
        </p>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          Bottom line: one rock chip claim every couple of years is essentially
          free. Three claims in a year may not be.
        </p>

        <h2 className="mt-12 text-2xl font-bold tracking-tight md:text-3xl">
          The deductible decision tree
        </h2>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          Before filing anything, know your deductible. This is the amount you
          pay out of pocket before insurance covers the rest. In Texas,
          comprehensive deductibles typically range from $250 to $1,000. Your
          policy declarations page lists it.
        </p>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          Then compare your deductible to the repair quote:
        </p>
        <ul className="mt-4 list-disc space-y-2 pl-6 text-base leading-relaxed text-muted-foreground">
          <li>
            <strong className="text-foreground">
              Chip repair (~$80-150).
            </strong>{" "}
            Almost always cheaper than any deductible. Pay out of pocket. Many
            insurers waive the deductible for chip repairs anyway, because a
            $100 repair is cheaper than a $500 replacement they'd cover later.
          </li>
          <li>
            <strong className="text-foreground">
              Standard replacement (~$300-500).
            </strong>{" "}
            If your deductible is $500, you're paying out of pocket either
            way. Skip the claim.
          </li>
          <li>
            <strong className="text-foreground">
              Replacement with ADAS calibration (~$600-1,200+).
            </strong>{" "}
            Now the claim makes sense, especially with a $250 or $500
            deductible. The math flips in your favor.
          </li>
        </ul>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          We cover repair vs replacement in detail in our{" "}
          <Link
            to="/learn/windshield-repair-vs-replacement"
            className="text-brand underline-offset-4 hover:underline"
          >
            windshield repair vs replacement guide
          </Link>
          .
        </p>

        <h2 className="mt-12 text-2xl font-bold tracking-tight md:text-3xl">
          The "Full Glass" endorsement
        </h2>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          Many Texas insurers offer an optional add-on called{" "}
          <strong className="text-foreground">Full Glass coverage</strong> or a{" "}
          <strong className="text-foreground">Glass Endorsement</strong>. This
          rider waives your deductible specifically for glass claims.
        </p>
        <ul className="mt-4 list-disc space-y-2 pl-6 text-base leading-relaxed text-muted-foreground">
          <li>Typical cost: $2-$5 per month added to your premium</li>
          <li>Result: $0 out of pocket for windshield repair or replacement</li>
          <li>
            Available from most major Texas insurers — but it's almost always
            opt-in, not automatic
          </li>
        </ul>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          If you live in DFW, where I-30, I-35, and 635 throw enough rocks that
          windshield damage is borderline inevitable, the endorsement often
          pays for itself within a year. Call your insurance agent and ask
          specifically: "Do I have full glass coverage on my comprehensive
          policy?" If not, ask what it costs to add.
        </p>

        <h2 className="mt-12 text-2xl font-bold tracking-tight md:text-3xl">
          A common myth to clear up
        </h2>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          You'll see articles online claiming "Texas state law requires zero
          deductible for windshield claims."{" "}
          <strong className="text-foreground">This is false.</strong>
        </p>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          A handful of states do have zero-deductible glass laws — Florida,
          Kentucky, South Carolina, Connecticut, Massachusetts, and Minnesota.
          Texas is not on that list. In Texas, your standard deductible applies
          unless you've specifically added the Full Glass endorsement to your
          policy.
        </p>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          Don't assume your windshield is free. Verify with your agent before
          scheduling work.
        </p>

        <h2 className="mt-12 text-2xl font-bold tracking-tight md:text-3xl">
          How to file a Texas glass claim, step by step
        </h2>
        <ol className="mt-4 list-decimal space-y-3 pl-6 text-base leading-relaxed text-muted-foreground">
          <li>
            <strong className="text-foreground">Document the damage.</strong>{" "}
            Take photos showing the crack or chip from multiple angles,
            including a wide shot that shows the location on the windshield.
          </li>
          <li>
            <strong className="text-foreground">
              Call your insurance company.
            </strong>{" "}
            Use the claims number on your card or the mobile app. Ask: Is this
            a comprehensive claim? What is my deductible? Do I have full glass
            coverage?
          </li>
          <li>
            <strong className="text-foreground">Get a quote.</strong> Call us
            at {PHONE}. We'll connect you with a local DFW operator who can
            quote both repair and replacement before you commit to a claim.
          </li>
          <li>
            <strong className="text-foreground">
              Decide whether to file
            </strong>{" "}
            based on the quote-vs-deductible math above.
          </li>
          <li>
            <strong className="text-foreground">If filing:</strong> your
            insurer may suggest a preferred shop, but under Texas law you have
            the right to choose your own. Just tell them which operator you're
            using.
          </li>
          <li>
            <strong className="text-foreground">Schedule the work.</strong> The
            operator handles billing directly with your insurer in most cases,
            and you pay only the deductible at the time of service.
          </li>
        </ol>

        <h2 className="mt-12 text-2xl font-bold tracking-tight md:text-3xl">
          What about liability-only coverage?
        </h2>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          If you carry only Texas state-minimum liability, your policy does not
          cover your own windshield. You'll pay out of pocket. The state
          minimum is liability coverage, which only covers damage you cause to
          others — not your own vehicle. To have any glass coverage, you need
          comprehensive on your policy.
        </p>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          This is one reason adding comprehensive (often $10-$30/month for an
          older vehicle) can pay off — especially in DFW where windshield
          damage is so common.
        </p>

        <h2 className="mt-12 text-2xl font-bold tracking-tight md:text-3xl">
          What to do next
        </h2>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          If your windshield is cracked or chipped and you're trying to figure
          out whether to file a claim or pay cash, call us first. We'll give
          you a quote, walk you through the math, and connect you with a local
          Dallas auto glass operator who can handle the work directly with
          your insurer if you decide to file. Mobile service across Dallas,
          Plano, Garland, Irving, and the rest of DFW.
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
