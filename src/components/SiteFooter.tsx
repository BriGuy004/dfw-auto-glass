import { Phone, Mail } from "lucide-react";

import { siteConfig } from "@/config/site";
import { services } from "@/data/services";
import { cities } from "@/data/cities";

const MAP_EMBED_SRC =
  "https://www.google.com/maps?q=Dallas,TX&z=9&output=embed";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-secondary/30">
      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Column 1 — Service Area Map */}
          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-foreground">
              Service Area
            </p>
            <div className="overflow-hidden rounded-md border border-border bg-background">
              <iframe
                title="DFW metro service area map"
                src={MAP_EMBED_SRC}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-[200px] w-full border-0 md:h-[300px]"
              />
            </div>
            <p className="mt-2 text-xs text-muted-foreground">
              Service area: DFW Metro — 10 cities
            </p>
          </div>

          {/* Column 2 — Brand & Contact */}
          <div>
            <p className="text-lg font-extrabold leading-tight tracking-tight">
              {siteConfig.brandName}
            </p>
            <p className="mt-3 text-sm text-muted-foreground">
              Same-day mobile auto glass service across DFW
            </p>
            <a
              href={`tel:${siteConfig.phone.tel}`}
              className="mt-5 inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-base font-bold text-primary-foreground shadow hover:bg-primary/90"
            >
              <Phone className="h-4 w-4" />
              {siteConfig.phone.display}
            </a>
            <a
              href="mailto:info@windshieldprosdallas.com"
              className="mt-3 flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              <Mail className="h-4 w-4" />
              info@windshieldprosdallas.com
            </a>
            <ul className="mt-5 flex flex-col gap-2 text-sm">
              <FooterLink href="/privacy">Privacy Policy</FooterLink>
              <FooterLink href="/terms">Terms of Service</FooterLink>
            </ul>
          </div>

          {/* Column 3 — Service Area Coverage */}
          <FooterColumn title="Serving DFW Metro">
            {cities.map((c) => (
              <li key={c.slug}>
                <a
                  href={`/locations/${c.slug}`}
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  SERVING: {c.name}, Texas
                </a>
              </li>
            ))}
          </FooterColumn>

          {/* Column 4 — Quick Links */}
          <FooterColumn title="Quick Links">
            <FooterLink href="/">Home</FooterLink>
            <FooterLink href="/services">Services</FooterLink>
            {services.map((s) => (
              <FooterLink key={s.slug} href={`/services/${s.slug}`}>
                {s.shortName}
              </FooterLink>
            ))}
            <FooterLink href="/locations">Locations</FooterLink>
            <FooterLink href="/learn">Learn</FooterLink>
            <FooterLink href="/contact">Contact</FooterLink>
            <FooterLink href="/about">About</FooterLink>
          </FooterColumn>
        </div>

        <div className="mt-12 border-t border-border pt-6">
          <p className="text-xs text-muted-foreground">
            Dallas Windshield and Auto Glass Pros shares information with
            local, licensed, and insured auto glass vendors who will reach out
            and contact you the consumer with the information provided here.
          </p>
          <p className="mt-3 text-xs text-muted-foreground">
            © {year} {siteConfig.brandName}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-foreground">
        {title}
      </p>
      <ul className="flex flex-col gap-2 text-sm">{children}</ul>
    </div>
  );
}

function FooterLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <li>
      <a
        href={href}
        className="text-muted-foreground transition-colors hover:text-foreground"
      >
        {children}
      </a>
    </li>
  );
}
