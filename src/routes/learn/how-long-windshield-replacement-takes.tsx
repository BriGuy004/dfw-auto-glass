import { createFileRoute, Link } from "@tanstack/react-router";
import { Phone } from "lucide-react";
import { buildSeo } from "@/lib/seo";
import { siteConfig } from "@/config/site";
import { buildArticleSchema, buildBreadcrumbListSchema } from "@/lib/schema";
import { learnArticles } from "@/data/learn";

const ENTRY = learnArticles.find((a) => a.slug === "how-long-windshield-replacement-takes")!;
const PHONE = siteConfig.phone.display;
const TEL = `tel:${siteConfig.phone.tel}`;
const SMS = `sms:${siteConfig.phone.tel}`;

const HEADLINE = "How Long Does a Windshield Replacement Take?";
const DESCRIPTION =
  "Standard windshield replacement: ~60 min install plus 1 hour safe drive time. Full timeline including ADAS recalibration and same-day options in Dallas.";

export const Route = createFileRoute("/learn/how-long-windshield-replacement-takes")({
  component: LearnPage,
  head: () =>
    buildSeo({
      title: HEADLINE,
      description: DESCRIPTION,
      canonical: "/learn/how-long-windshield-replacement-takes",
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
            { name: HEADLINE, url: "/learn/how-long-windshield-replacement-takes", position: 3 },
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
          Two questions matter most before you book: how long will the
          appointment take, and when can I drive again? Here are the straight
          answers for most Dallas drivers, with the caveats that matter.
        </p>
        <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
          <strong className="text-foreground">Quick version:</strong> About 60
          minutes for the install itself, plus another hour of safe drive-away
          time. Block out two hours total. If your vehicle needs ADAS
          recalibration, add 30-60 minutes on top of that.
        </p>

        <h2 className="mt-12 text-2xl font-bold tracking-tight md:text-3xl">
          What the 60-minute install actually covers
        </h2>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          The hour of install time breaks down roughly as:
        </p>
        <ul className="mt-4 list-disc space-y-2 pl-6 text-base leading-relaxed text-muted-foreground">
          <li>
            <strong className="text-foreground">
              Removing the old windshield
            </strong>{" "}
            (~15 min) — cutting through the existing urethane bond and lifting
            the glass out cleanly without damaging the frame.
          </li>
          <li>
            <strong className="text-foreground">Frame prep</strong> (~10 min) —
            cleaning the pinch weld (the metal channel the glass bonds to),
            priming, and applying fresh urethane.
          </li>
          <li>
            <strong className="text-foreground">Setting the new glass</strong>{" "}
            (~15 min) — positioning the windshield, pressing it into the
            urethane bead, securing with suction cups or retention tape while
            it sets.
          </li>
          <li>
            <strong className="text-foreground">Post-install check</strong>{" "}
            (~10 min) — verifying the seal, cleaning the glass, removing
            protective film, walk-around inspection.
          </li>
        </ul>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          Most standard passenger vehicles fit cleanly inside the 60-minute
          window. A few things can push it longer:
        </p>
        <ul className="mt-4 list-disc space-y-2 pl-6 text-base leading-relaxed text-muted-foreground">
          <li>
            <strong className="text-foreground">Damaged pinch weld.</strong> If
            the frame has rust, prior damage, or debris left from a previous
            shop, the operator has to prep it properly. Skipping that step
            causes leaks. Add 15-20 minutes.
          </li>
          <li>
            <strong className="text-foreground">Complex vehicle.</strong> Some
            trucks, large SUVs, and luxury vehicles have moldings, sensors, or
            trim that take longer to remove and reinstall. Add 15-30 minutes.
          </li>
          <li>
            <strong className="text-foreground">ADAS recalibration.</strong>{" "}
            Covered below — this is the big one.
          </li>
        </ul>

        <h2 className="mt-12 text-2xl font-bold tracking-tight md:text-3xl">
          ADAS recalibration adds 30 to 60 minutes
        </h2>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          If your vehicle is roughly 2018 or newer, there's a good chance it
          has a forward-facing camera mounted to the windshield that runs
          lane-keep assist, automatic emergency braking, and adaptive cruise
          control. When the windshield comes out, that camera has to be
          recalibrated to aim correctly through the new glass.
        </p>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          Two types of calibration:
        </p>
        <ul className="mt-4 list-disc space-y-2 pl-6 text-base leading-relaxed text-muted-foreground">
          <li>
            <strong className="text-foreground">Static.</strong> Performed
            indoors with targets set at precise distances. Takes 30-45 minutes.
          </li>
          <li>
            <strong className="text-foreground">Dynamic.</strong> Performed by
            driving the vehicle at specified speeds while the system relearns.
            Takes 30-60 minutes including drive time.
          </li>
        </ul>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          Some vehicles need both. A few high-end vehicles require dealer-only
          equipment. The operator will tell you up front which type your
          vehicle needs and how long it adds. Skipping calibration is the
          single biggest shortcut a cheap shop will take — more in our{" "}
          <Link
            to="/learn/adas-calibration-explained"
            className="text-brand underline-offset-4 hover:underline"
          >
            ADAS calibration guide
          </Link>
          .
        </p>

        <h2 className="mt-12 text-2xl font-bold tracking-tight md:text-3xl">
          When can you actually drive? The 1-hour rule
        </h2>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          The minimum safe drive-away time is typically about{" "}
          <strong className="text-foreground">one hour</strong> after
          installation. That's the point at which the urethane adhesive has
          cured enough to hold the windshield at the strength required for
          airbag deployment and crash performance.
        </p>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          Modern fast-cure urethanes can hit safe drive-away in as little as 30
          minutes in good conditions. Older or budget products may need several
          hours. The operator will give you the specific number based on the
          product they used and the conditions at install. Don't guess — wait
          until they clear you.
        </p>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          <strong className="text-foreground">
            During the first 24 hours, do:
          </strong>
        </p>
        <ul className="mt-4 list-disc space-y-2 pl-6 text-base leading-relaxed text-muted-foreground">
          <li>Drive normally once the operator clears you</li>
          <li>Leave a window cracked slightly to equalize pressure when closing doors</li>
          <li>Park outside or in a covered spot, but skip automatic car washes</li>
        </ul>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          <strong className="text-foreground">
            During the first 24 hours, don't:
          </strong>
        </p>
        <ul className="mt-4 list-disc space-y-2 pl-6 text-base leading-relaxed text-muted-foreground">
          <li>Slam doors hard in the first hour</li>
          <li>Run the vehicle through an automatic or pressure car wash</li>
          <li>Stick anything to the new glass (toll tag, dashcam mount, etc.)</li>
          <li>Pressure-wash near the windshield seam</li>
          <li>Remove the retention tape early if the operator applied any</li>
        </ul>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          After 48 hours, treat the windshield like the rest of the vehicle.
        </p>

        <h2 className="mt-12 text-2xl font-bold tracking-tight md:text-3xl">
          Texas weather actually helps
        </h2>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          Urethane cures faster in warm conditions and slower in cold. In DFW,
          this works in your favor most of the year. Summer install
          temperatures often shorten safe drive-away times rather than
          extending them. The only weather that meaningfully delays curing is a
          cold snap below about 40°F, which is rare here.
        </p>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          Mild rain or overcast skies don't usually prevent a mobile
          installation — operators work under a canopy or in a covered area.
          Heavy storms or active rain on the windshield itself can force a
          reschedule. The operator will check the forecast before heading out
          and reach out if anything needs to change.
        </p>

        <h2 className="mt-12 text-2xl font-bold tracking-tight md:text-3xl">
          Chip and crack repair is much faster
        </h2>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          If your damage qualifies for repair rather than full replacement, the
          timeline is dramatically shorter:
        </p>
        <ul className="mt-4 list-disc space-y-2 pl-6 text-base leading-relaxed text-muted-foreground">
          <li>
            <strong className="text-foreground">Total appointment time:</strong>{" "}
            about 30 minutes
          </li>
          <li>
            <strong className="text-foreground">Drive-away time:</strong>{" "}
            immediate
          </li>
        </ul>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          Repair uses resin injection rather than adhesive bonding, so there's
          no cure window before driving. The operator will tell you at the time
          of the quote whether your damage qualifies — see our{" "}
          <Link
            to="/learn/windshield-repair-vs-replacement"
            className="text-brand underline-offset-4 hover:underline"
          >
            windshield repair vs replacement guide
          </Link>
          . If it does, it's almost always the faster and cheaper path.
        </p>

        <h2 className="mt-12 text-2xl font-bold tracking-tight md:text-3xl">
          Same-day service across DFW
        </h2>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          Same-day appointments are often available for both repair and
          replacement, especially for standard passenger vehicles. The earlier
          in the day you call, the better the chance of getting a slot the same
          morning. Mobile operators across the metro come to you — no driving
          to a shop, no waiting around.
        </p>

        <h2 className="mt-12 text-2xl font-bold tracking-tight md:text-3xl">
          Quick reference
        </h2>
        <div className="mt-4 -mx-4 overflow-x-auto px-4 md:mx-0 md:px-0">
          <table className="w-full min-w-[480px] border-collapse text-left text-base text-muted-foreground">
            <thead>
              <tr className="border-b border-border">
                <th className="py-3 pr-4 font-semibold text-foreground">
                  Situation
                </th>
                <th className="py-3 pl-4 font-semibold text-foreground">
                  Total time to plan
                </th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-border">
                <td className="py-3 pr-4 align-top">Chip or crack repair only</td>
                <td className="py-3 pl-4 align-top">~30 min, drive immediately</td>
              </tr>
              <tr className="border-b border-border">
                <td className="py-3 pr-4 align-top">Standard replacement, no ADAS</td>
                <td className="py-3 pl-4 align-top">~2 hours (60 min install + 1 hr safe drive)</td>
              </tr>
              <tr className="border-b border-border">
                <td className="py-3 pr-4 align-top">Replacement with ADAS recalibration</td>
                <td className="py-3 pl-4 align-top">~2.5-3 hours total</td>
              </tr>
              <tr>
                <td className="py-3 pr-4 align-top">Same-day appointment</td>
                <td className="py-3 pl-4 align-top">Call in the morning to check availability</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-6 text-base leading-relaxed text-muted-foreground">
          The simplest approach: block out two hours. Most customers are back
          on the road within that window.
        </p>

        <h2 className="mt-12 text-2xl font-bold tracking-tight md:text-3xl">
          Book a same-day appointment
        </h2>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          If you need a windshield repaired or replaced in Dallas, Plano,
          Garland, Irving, or anywhere across DFW, give us a call. We'll
          connect you with a local auto glass operator, give you a realistic
          time estimate up front, and confirm mobile availability for your
          area.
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
