import { Phone, Mail } from "lucide-react";
import { useLocation } from "@tanstack/react-router";

import { siteConfig } from "@/config/site";
import { visibleServices } from "@/data/services";
import { cities } from "@/data/cities";
import { detectLocale, localizedHref, t } from "@/lib/i18n";

const MAP_EMBED_SRC =
  "https://www.google.com/maps?q=Dallas,TX&z=9&output=embed";

const SERVICE_SHORT_ES: Record<string, string> = {
  "windshield-replacement": "Reemplazo de Parabrisas",
  "windshield-repair": "Reparación de Astillas y Grietas",
  "side-window-replacement": "Reemplazo de Ventana Lateral",
  "back-window-replacement": "Reemplazo de Ventana Trasera",
  "sunroof-glass-repair": "Reparación de Quemacocos",
  "adas-calibration": "Calibración ADAS",
  "mobile-auto-glass": "Servicio Móvil",
  "same-day-service": "Servicio el Mismo Día",
  "commercial-fleet-glass": "Flota Comercial",
  "classic-car-glass": "Vidrio para Carros Clásicos",
};

export function SiteFooter() {
  const year = new Date().getFullYear();
  const location = useLocation();
  const locale = detectLocale(location.pathname);
  const tx = (k: Parameters<typeof t>[1]) => t(locale, k);
  const link = (p: string) => localizedHref(p, locale);

  return (
    <footer className="border-t border-border bg-secondary/30">
      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Column 1 — Service Area Map */}
          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-foreground">
              {tx("footer_service_area")}
            </p>
            <div className="overflow-hidden rounded-md border border-border bg-background">
              <iframe
                title={
                  locale === "es"
                    ? "Mapa del área de servicio en el Metroplex de Dallas"
                    : "Dallas Metroplex service area map"
                }
                src={MAP_EMBED_SRC}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-[200px] w-full border-0 md:h-[300px]"
              />
            </div>
            <p className="mt-2 text-xs text-muted-foreground">
              {tx("footer_service_area_note")}
            </p>
          </div>

          {/* Column 2 — Brand & Contact */}
          <div>
            <p className="text-lg font-extrabold leading-tight tracking-tight">
              {siteConfig.brandName}
            </p>
            <p className="mt-3 text-sm text-muted-foreground">
              {tx("footer_brand_tagline")}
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
              <FooterLink href={link("/privacy")}>{tx("footer_privacy")}</FooterLink>
              <FooterLink href={link("/terms")}>{tx("footer_terms")}</FooterLink>
            </ul>
          </div>

          {/* Column 3 — Service Area Coverage */}
          <FooterColumn title={tx("footer_serving")}>
            {cities.map((c) => (
              <li key={c.slug}>
                <a
                  href={link(`/locations/${c.slug}`)}
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  {tx("footer_serving_prefix")} {c.name}, Texas
                </a>
              </li>
            ))}
          </FooterColumn>

          {/* Column 4 — Quick Links */}
          <FooterColumn title={tx("footer_quick_links")}>
            <FooterLink href={link("/")}>{tx("footer_home")}</FooterLink>
            <FooterLink href={link("/services")}>{tx("footer_services")}</FooterLink>
            {visibleServices.map((s) => (
              <FooterLink key={s.slug} href={link(`/services/${s.slug}`)}>
                {locale === "es"
                  ? SERVICE_SHORT_ES[s.slug] ?? s.shortName
                  : s.shortName}
              </FooterLink>
            ))}
            <FooterLink href={link("/locations")}>{tx("footer_locations")}</FooterLink>
            <FooterLink href={link("/learn")}>{tx("footer_learn")}</FooterLink>
            <FooterLink href={link("/contact")}>{tx("footer_contact")}</FooterLink>
            <FooterLink href={link("/about")}>{tx("footer_about")}</FooterLink>
          </FooterColumn>
        </div>

        <div className="mt-12 border-t border-border pt-6">
          <p className="text-[11px] leading-relaxed text-muted-foreground/70">
            {tx("footer_disclosure")}
          </p>
          <p className="mt-3 text-[11px] leading-relaxed text-muted-foreground/70">
            © {year} {siteConfig.brandName}. {tx("footer_rights")}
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
