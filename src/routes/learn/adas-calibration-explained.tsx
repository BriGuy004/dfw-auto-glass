import { createFileRoute, Link } from "@tanstack/react-router";
import { Phone } from "lucide-react";
import { buildSeo } from "@/lib/seo";
import { siteConfig } from "@/config/site";
import { buildArticleSchema, buildBreadcrumbListSchema } from "@/lib/schema";
import { learnArticles } from "@/data/learn";

const ENTRY = learnArticles.find((a) => a.slug === "adas-calibration-explained")!;
const PHONE = siteConfig.phone.display;
const TEL = `tel:${siteConfig.phone.tel}`;
const SMS = `sms:${siteConfig.phone.tel}`;

const HEADLINE = "ADAS Calibration: Why It Matters After Windshield Replacement";
const DESCRIPTION =
  "Skipping ADAS calibration after a windshield replacement is the #1 mistake cheap shops make. What it is, how it works, and how to make sure it gets done right in DFW.";

export const Route = createFileRoute("/learn/adas-calibration-explained")({
  component: LearnPage,
  head: () =>
    buildSeo({
      title: HEADLINE,
      description: DESCRIPTION,
      canonical: "/learn/adas-calibration-explained",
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
            { name: HEADLINE, url: "/learn/adas-calibration-explained", position: 3 },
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
          If your car was built around 2018 or later, the windshield isn't
          just a piece of glass anymore — it's a mounting point for the camera
          that runs your safety systems. Replace the glass, and that camera
          has to be re-aimed. Skipping that step is the #1 shortcut cheap
          shops take, and it can leave your car's safety features pointed at
          the wrong spot on the road.
        </p>
        <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
          Here's what ADAS calibration actually is, why it matters, and how to
          make sure it gets done right.
        </p>

        <h2 className="mt-12 text-2xl font-bold tracking-tight md:text-3xl">
          What ADAS is — and why the windshield matters
        </h2>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          ADAS stands for{" "}
          <strong className="text-foreground">
            Advanced Driver Assistance Systems
          </strong>
          . It's the umbrella term for all the active safety features in
          modern cars:
        </p>
        <ul className="mt-4 list-disc space-y-2 pl-6 text-base leading-relaxed text-muted-foreground">
          <li>Lane departure warning and lane-keep assist</li>
          <li>Forward collision warning</li>
          <li>Automatic emergency braking (AEB)</li>
          <li>Adaptive cruise control</li>
          <li>Traffic sign recognition</li>
          <li>Automatic high beam dimming</li>
          <li>
            Some blind spot and rear systems (though many of these use radar at
            the bumpers, not the windshield camera)
          </li>
        </ul>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          The vast majority of these features rely on a single forward-facing
          camera mounted to the inside of your windshield, just behind the
          rearview mirror. That camera "sees" the road exactly where it's
          aimed — and it's aimed by the manufacturer to a tolerance of
          fractions of a degree.
        </p>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          When the windshield comes out and a new one goes in, even a perfect
          installation slightly changes the camera's aim. The glass is a
          different thickness in spots, the bracket may sit slightly
          differently, the angle through the curve of the new glass refracts
          light a touch differently. The camera doesn't know it moved. It just
          keeps reading the road — but now from a position that's a fraction
          of a degree off where the manufacturer placed it.
        </p>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          Calibration is the process of teaching the camera its new position
          so it reads the road correctly.
        </p>

        <h2 className="mt-12 text-2xl font-bold tracking-tight md:text-3xl">
          The two types of calibration
        </h2>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          Modern vehicles use one or both of these methods:
        </p>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          <strong className="text-foreground">Static calibration.</strong>{" "}
          Performed indoors. The operator parks the vehicle in a level bay,
          places manufacturer-specified targets at exact measured distances
          and angles in front of the car, and runs a diagnostic procedure that
          tells the camera what it should be seeing at each distance. Takes
          30-45 minutes. Requires a level floor, specific lighting conditions,
          and the right targets — which is why not every operator does it.
        </p>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          <strong className="text-foreground">Dynamic calibration.</strong>{" "}
          Performed on the road. The operator drives the vehicle at specific
          speeds, on specific road types, while connected to a scan tool. The
          camera relearns its position by tracking real-world reference points
          (lane lines, traffic signs, leading vehicles). Takes 30-60 minutes
          including drive time.
        </p>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          Many vehicles need <strong className="text-foreground">both</strong>{" "}
          — static first, then dynamic to confirm. Some high-end vehicles
          require dealer-only equipment. The operator should be able to tell
          you up front which procedure your specific vehicle requires.
        </p>

        <h2 className="mt-12 text-2xl font-bold tracking-tight md:text-3xl">
          Which vehicles need calibration
        </h2>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          A reasonable rule of thumb: if your car has lane-keep assist,
          adaptive cruise control, or automatic emergency braking, it needs
          calibration after windshield replacement.
        </p>
        <ul className="mt-4 list-disc space-y-2 pl-6 text-base leading-relaxed text-muted-foreground">
          <li>
            <strong className="text-foreground">
              Roughly 2018 and newer:
            </strong>{" "}
            assume ADAS, assume calibration needed.
          </li>
          <li>
            <strong className="text-foreground">Roughly 2014-2018:</strong>{" "}
            some vehicles do, some don't. Check the spec sheet for your exact
            year and trim.
          </li>
          <li>
            <strong className="text-foreground">Before 2014:</strong> rare to
            need calibration, but still possible on luxury vehicles.
          </li>
        </ul>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          If you're not sure, the operator can verify against your VIN before
          quoting the job.
        </p>

        <h2 className="mt-12 text-2xl font-bold tracking-tight md:text-3xl">
          What happens if you skip calibration
        </h2>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          Three real risks:
        </p>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          <strong className="text-foreground">
            1. Inaccurate readings and false alerts.
          </strong>{" "}
          A miscalibrated camera doesn't fail loudly — it fails subtly. The
          car may think a vehicle is in your lane when it isn't, triggering
          false lane-departure warnings. Or it may miss real obstacles
          entirely, because what looks like the road to the camera is actually
          a few feet off.
        </p>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          <strong className="text-foreground">
            2. Reduced safety performance.
          </strong>{" "}
          Automatic emergency braking is calibrated to trigger at specific
          distances. If the camera is aimed slightly off, it may brake too
          late — or worse, brake at the wrong moment when nothing is there.
          Adaptive cruise control may follow at the wrong distance. Lane-keep
          assist may steer toward the wrong line.
        </p>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          <strong className="text-foreground">
            3. Warranty and liability exposure.
          </strong>{" "}
          Most manufacturers require post-replacement calibration in the
          service manual. If an ADAS-related issue comes up later and you
          didn't calibrate, the manufacturer can deny warranty coverage on
          that specific component. In an accident, the question of whether
          your safety systems were correctly calibrated can come up. Your
          overall vehicle warranty isn't typically voided, but the ADAS
          coverage can be.
        </p>

        <h2 className="mt-12 text-2xl font-bold tracking-tight md:text-3xl">
          Red flags: how cheap shops skip this
        </h2>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          A few things to watch for when getting quotes:
        </p>
        <ul className="mt-4 list-disc space-y-2 pl-6 text-base leading-relaxed text-muted-foreground">
          <li>
            <strong className="text-foreground">
              Quote that's far below the others.
            </strong>{" "}
            A real replacement with calibration on a 2020 vehicle should run
            $400-$900+ depending on the car. Quotes well below that range
            often mean the shop is skipping calibration entirely.
          </li>
          <li>
            <strong className="text-foreground">
              "You don't need calibration on your car"
            </strong>{" "}
            — claimed without checking your VIN. Always a red flag.
          </li>
          <li>
            <strong className="text-foreground">"We'll handle it later"</strong>{" "}
            or{" "}
            <strong className="text-foreground">
              "drop it off at the dealer afterward."
            </strong>{" "}
            Calibration should happen at the time of replacement, not as a
            separate trip you have to arrange.
          </li>
          <li>
            <strong className="text-foreground">
              No mention of static or dynamic procedure.
            </strong>{" "}
            A shop that can't explain how they'll do the calibration probably
            isn't doing it.
          </li>
        </ul>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          The operators we connect you with in DFW perform calibration
          in-house as part of the replacement job, and they'll tell you up
          front which procedure your vehicle needs.
        </p>

        <h2 className="mt-12 text-2xl font-bold tracking-tight md:text-3xl">
          Cost and insurance coverage
        </h2>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          Calibration typically runs{" "}
          <strong className="text-foreground">$150-$600</strong> on top of the
          replacement itself, depending on the vehicle and procedure type.
          Some luxury vehicles run higher.
        </p>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          The good news: if you're filing an insurance claim for the
          replacement, calibration is almost always covered as part of the
          same claim. Insurance companies recognize it as a required step,
          not an optional add-on. Pay your deductible and the rest is handled.
          More on Texas glass claims in{" "}
          <Link
            to="/learn/insurance-windshield-replacement-texas"
            className="text-brand underline-offset-4 hover:underline"
          >
            Will Insurance Raise My Premiums for a Windshield Claim in Texas?
          </Link>
        </p>

        <h2 className="mt-12 text-2xl font-bold tracking-tight md:text-3xl">
          What to ask before booking
        </h2>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          Three questions to ask any auto glass operator quoting a replacement
          on a modern vehicle:
        </p>
        <ol className="mt-4 list-decimal space-y-3 pl-6 text-base leading-relaxed text-muted-foreground">
          <li>
            <strong className="text-foreground">
              Does my vehicle need ADAS calibration?
            </strong>{" "}
            Answer should be specific to your VIN, not a guess.
          </li>
          <li>
            <strong className="text-foreground">
              Will you perform the calibration as part of the job, or send me
              elsewhere?
            </strong>
          </li>
          <li>
            <strong className="text-foreground">
              Is calibration included in your quote, or is it extra?
            </strong>
          </li>
        </ol>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          If you get vague answers to any of these, get another quote.
        </p>

        <h2 className="mt-12 text-2xl font-bold tracking-tight md:text-3xl">
          What to do next
        </h2>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          If you need a windshield replaced on a modern vehicle in DFW, call
          us. We'll connect you with a local operator who handles ADAS
          calibration in-house as part of the replacement, quotes both the
          glass and the calibration up front, and works with your insurance
          company directly if you're filing a claim.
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
