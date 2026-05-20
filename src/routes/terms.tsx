import { createFileRoute } from "@tanstack/react-router";
import { buildSeo } from "@/lib/seo";
import { siteConfig } from "@/config/site";

export const Route = createFileRoute("/terms")({
  component: TermsPage,
  head: () =>
    buildSeo({
      title: "Terms of Service",
      description: `Terms of service for Dallas Windshield and Auto Glass Pros — lead generation Service operated by ${siteConfig.legalEntity} in Dallas-Fort Worth.`,
      canonical: "/terms",
    }),
});

function TermsPage() {
  return (
    <main className="bg-background">
      <section className="container mx-auto max-w-3xl px-4 py-16">
        <h1 className="text-4xl font-bold tracking-tight">Terms and Conditions</h1>
        <p className="mt-3 text-sm text-muted-foreground">
          <strong>Last updated: May 19, 2026</strong>
        </p>

        <p className="mt-6 text-base leading-7">
          Please read these terms and conditions carefully before using Our Service.
        </p>

        <h2 className="mt-12 text-2xl font-semibold tracking-tight">
          Interpretation and Definitions
        </h2>

        <h3 className="mt-8 text-xl font-semibold">Interpretation</h3>
        <p className="mt-4 text-base leading-7">
          The words of which the initial letter is capitalized have meanings defined under the following conditions. The following definitions shall have the same meaning regardless of whether they appear in singular or in plural.
        </p>

        <h3 className="mt-8 text-xl font-semibold">Definitions</h3>
        <p className="mt-4 text-base leading-7">
          For the purposes of these Terms and Conditions:
        </p>
        <ul className="mt-4 list-disc space-y-3 pl-6 text-base leading-7">
          <li>
            <strong>Affiliate</strong> means an entity that controls, is controlled by or is under common control with a party, where "control" means ownership of 50% or more of the shares, equity interest or other securities entitled to vote for election of directors or other managing authority.
          </li>
          <li>
            <strong>Country</strong> refers to: Texas, United States
          </li>
          <li>
            <strong>Company</strong> (referred to as either "the Company", "We", "Us" or "Our" in this Agreement) refers to {siteConfig.legalEntity}.
          </li>
          <li>
            <strong>Device</strong> means any device that can access the Service such as a computer, a cellphone or a digital tablet.
          </li>
          <li>
            <strong>Service</strong> refers to the Website, which is a lead generation service that connects consumers with local auto glass service providers in the Dallas-Fort Worth area.
          </li>
          <li>
            <strong>Auto Glass Provider</strong> means an independent, third-party auto glass service business that We share Your contact information with so they may provide You with a quote or service for Your auto glass needs.
          </li>
          <li>
            <strong>Terms and Conditions</strong> (also referred to as "Terms") mean these Terms and Conditions that form the entire agreement between You and the Company regarding the use of the Service.
          </li>
          <li>
            <strong>Website</strong> refers to Dallas Windshield and Auto Glass Pros, accessible from{" "}
            <a
              href="https://windshieldprosdallas.com"
              className="text-primary underline hover:text-primary/80"
            >
              https://windshieldprosdallas.com
            </a>
          </li>
          <li>
            <strong>You</strong> means the individual accessing or using the Service, or the company, or other legal entity on behalf of which such individual is accessing or using the Service, as applicable.
          </li>
        </ul>

        <h2 className="mt-12 text-2xl font-semibold tracking-tight">Acknowledgment</h2>
        <p className="mt-4 text-base leading-7">
          These are the Terms and Conditions governing the use of this Service and the agreement that operates between You and the Company. These Terms and Conditions set out the rights and obligations of all users regarding the use of the Service.
        </p>
        <p className="mt-4 text-base leading-7">
          Your access to and use of the Service is conditioned on Your acceptance of and compliance with these Terms and Conditions. These Terms and Conditions apply to all visitors, users and others who access or use the Service.
        </p>
        <p className="mt-4 text-base leading-7">
          By accessing or using the Service You agree to be bound by these Terms and Conditions. If You disagree with any part of these Terms and Conditions then You may not access the Service.
        </p>
        <p className="mt-4 text-base leading-7">
          You represent that You are over the age of 18. The Company does not permit those under 18 to use the Service.
        </p>
        <p className="mt-4 text-base leading-7">
          Your access to and use of the Service is also conditioned on Your acceptance of and compliance with the Privacy Policy of the Company.
        </p>

        <h2 className="mt-12 text-2xl font-semibold tracking-tight">Service Description</h2>
        <p className="mt-4 text-base leading-7">
          The Service is a lead generation platform that connects consumers seeking auto glass repair or replacement services with independent, third-party Auto Glass Providers in the Dallas-Fort Worth area. The Service is provided free of charge to consumers.
        </p>
        <p className="mt-4 text-base leading-7">
          {siteConfig.legalEntity} does not perform auto glass services, employ technicians, manufacture or supply auto glass products, or guarantee any service outcome. Any contract for auto glass services is solely between You and the Auto Glass Provider You choose to engage.
        </p>
        <p className="mt-4 text-base leading-7">
          {siteConfig.legalEntity} is not a party to any agreement You make with an Auto Glass Provider and is not liable for the performance, pricing, scheduling, quality, or warranty of services rendered by any Auto Glass Provider. Pricing, scheduling, and service availability are determined solely by the Auto Glass Provider.
        </p>
        <p className="mt-4 text-base leading-7">
          We make no warranty regarding the qualifications, licensing, insurance, or quality of work of any Auto Glass Provider. We encourage You to verify any Auto Glass Provider's credentials before engaging their services.
        </p>

        <h2 className="mt-12 text-2xl font-semibold tracking-tight">
          Lead Submission and Communications
        </h2>
        <p className="mt-4 text-base leading-7">
          By submitting Your information through Our quote request form or by calling Us, You authorize {siteConfig.legalEntity} to share Your contact information with one or more Auto Glass Providers, and You consent to receive communications from {siteConfig.legalEntity} and those Auto Glass Providers via phone call, text message (SMS), and email regarding Your inquiry.
        </p>
        <p className="mt-4 text-base leading-7">
          See Our Privacy Policy for additional details on data sharing and Your right to opt out of communications.
        </p>

        <h2 className="mt-12 text-2xl font-semibold tracking-tight">Links to Other Websites</h2>
        <p className="mt-4 text-base leading-7">
          Our Service may contain links to third-party web sites or services that are not owned or controlled by the Company.
        </p>
        <p className="mt-4 text-base leading-7">
          The Company has no control over, and assumes no responsibility for, the content, privacy policies, or practices of any third party web sites or services. You further acknowledge and agree that the Company shall not be responsible or liable, directly or indirectly, for any damage or loss caused or alleged to be caused by or in connection with the use of or reliance on any such content, goods or services available on or through any such web sites or services.
        </p>
        <p className="mt-4 text-base leading-7">
          We strongly advise You to read the terms and conditions and privacy policies of any third-party web sites or services that You visit.
        </p>

        <h2 className="mt-12 text-2xl font-semibold tracking-tight">Termination</h2>
        <p className="mt-4 text-base leading-7">
          We may terminate or suspend Your access immediately, without prior notice or liability, for any reason whatsoever, including without limitation if You breach these Terms and Conditions.
        </p>
        <p className="mt-4 text-base leading-7">
          Upon termination, Your right to use the Service will cease immediately.
        </p>

        <h2 className="mt-12 text-2xl font-semibold tracking-tight">Limitation of Liability</h2>
        <p className="mt-4 text-base leading-7">
          Notwithstanding any damages that You might incur, the entire liability of the Company and any of its suppliers under any provision of these Terms and Your exclusive remedy for all of the foregoing shall be limited to $100 USD.
        </p>
        <p className="mt-4 text-base leading-7">
          To the maximum extent permitted by applicable law, in no event shall the Company or its suppliers be liable for any special, incidental, indirect, or consequential damages whatsoever (including, but not limited to, damages for loss of profits, loss of data or other information, for business interruption, for personal injury, loss of privacy arising out of or in any way related to the use of or inability to use the Service, third-party software and/or third-party hardware used with the Service, including but not limited to any damages arising from services performed by any Auto Glass Provider), even if the Company or any supplier has been advised of the possibility of such damages and even if the remedy fails of its essential purpose.
        </p>
        <p className="mt-4 text-base leading-7">
          Some states do not allow the exclusion of implied warranties or limitation of liability for incidental or consequential damages, which means that some of the above limitations may not apply. In these states, each party's liability will be limited to the greatest extent permitted by law.
        </p>

        <h2 className="mt-12 text-2xl font-semibold tracking-tight">
          "AS IS" and "AS AVAILABLE" Disclaimer
        </h2>
        <p className="mt-4 text-base leading-7">
          The Service is provided to You "AS IS" and "AS AVAILABLE" and with all faults and defects without warranty of any kind. To the maximum extent permitted under applicable law, the Company, on its own behalf and on behalf of its Affiliates and its and their respective licensors and service providers, expressly disclaims all warranties, whether express, implied, statutory or otherwise, with respect to the Service, including all implied warranties of merchantability, fitness for a particular purpose, title and non-infringement, and warranties that may arise out of course of dealing, course of performance, usage or trade practice.
        </p>
        <p className="mt-4 text-base leading-7">
          Without limitation to the foregoing, the Company provides no warranty or undertaking, and makes no representation of any kind that the Service will meet Your requirements, achieve any intended results, be compatible or work with any other software, applications, systems or services, operate without interruption, meet any performance or reliability standards or be error free or that any errors or defects can or will be corrected.
        </p>
        <p className="mt-4 text-base leading-7">
          The Company makes no representation or warranty regarding the qualifications, licensing, insurance, work quality, pricing, scheduling, or warranty offered by any Auto Glass Provider.
        </p>
        <p className="mt-4 text-base leading-7">
          Some jurisdictions do not allow the exclusion of certain types of warranties or limitations on applicable statutory rights of a consumer, so some or all of the above exclusions and limitations may not apply to You.
        </p>

        <h2 className="mt-12 text-2xl font-semibold tracking-tight">Governing Law</h2>
        <p className="mt-4 text-base leading-7">
          The laws of the State of Texas, United States, excluding its conflicts of law rules, shall govern these Terms and Your use of the Service. Any dispute arising from or relating to these Terms or the Service shall be brought exclusively in the state or federal courts located in Dallas County, Texas.
        </p>

        <h2 className="mt-12 text-2xl font-semibold tracking-tight">Disputes Resolution</h2>
        <p className="mt-4 text-base leading-7">
          If You have any concern or dispute about the Service, You agree to first try to resolve the dispute informally by contacting the Company.
        </p>

        <h2 className="mt-12 text-2xl font-semibold tracking-tight">
          United States Legal Compliance
        </h2>
        <p className="mt-4 text-base leading-7">
          You represent and warrant that (i) You are not located in a country that is subject to the United States government embargo, or that has been designated by the United States government as a "terrorist supporting" country, and (ii) You are not listed on any United States government list of prohibited or restricted parties.
        </p>

        <h2 className="mt-12 text-2xl font-semibold tracking-tight">Severability and Waiver</h2>

        <h3 className="mt-8 text-xl font-semibold">Severability</h3>
        <p className="mt-4 text-base leading-7">
          If any provision of these Terms is held to be unenforceable or invalid, such provision will be changed and interpreted to accomplish the objectives of such provision to the greatest extent possible under applicable law and the remaining provisions will continue in full force and effect.
        </p>

        <h3 className="mt-8 text-xl font-semibold">Waiver</h3>
        <p className="mt-4 text-base leading-7">
          Except as provided herein, the failure to exercise a right or to require performance of an obligation under these Terms shall not affect a party's ability to exercise such right or require such performance at any time thereafter nor shall the waiver of a breach constitute a waiver of any subsequent breach.
        </p>

        <h2 className="mt-12 text-2xl font-semibold tracking-tight">Translation Interpretation</h2>
        <p className="mt-4 text-base leading-7">
          These Terms and Conditions may have been translated if We have made them available to You on Our Service. You agree that the original English text shall prevail in the case of a dispute.
        </p>

        <h2 className="mt-12 text-2xl font-semibold tracking-tight">
          Changes to These Terms and Conditions
        </h2>
        <p className="mt-4 text-base leading-7">
          We reserve the right, at Our sole discretion, to modify or replace these Terms at any time. If a revision is material We will make reasonable efforts to provide at least 30 days' notice prior to any new terms taking effect. What constitutes a material change will be determined at Our sole discretion.
        </p>
        <p className="mt-4 text-base leading-7">
          By continuing to access or use Our Service after those revisions become effective, You agree to be bound by the revised terms. If You do not agree to the new terms, in whole or in part, please stop using the website and the Service.
        </p>

        <h2 className="mt-12 text-2xl font-semibold tracking-tight">Contact Us</h2>
        <p className="mt-4 text-base leading-7">
          If You have any questions about these Terms and Conditions, You can contact Us by email:{" "}
          <a
            href={`mailto:${siteConfig.email}`}
            className="text-primary underline hover:text-primary/80"
          >
            {siteConfig.email}
          </a>
        </p>
      </section>
    </main>
  );
}
