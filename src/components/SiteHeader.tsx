import * as React from "react";
import { useLocation } from "@tanstack/react-router";
import { Menu, Phone } from "lucide-react";

import { siteConfig } from "@/config/site";
import { visibleServices } from "@/data/services";
import { cities } from "@/data/cities";
import { cn } from "@/lib/utils";
import { detectLocale, localizedHref, t } from "@/lib/i18n";
import { LanguageToggle } from "@/components/LanguageToggle";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

// Spanish display labels for the few services/cities surfaced in the menus.
// Long-form translations live on each /es/* route file.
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

const SERVICE_EXCERPT_ES: Record<string, string> = {
  "windshield-replacement":
    "¿Parabrisas estrellado o roto? Lo reemplazamos el mismo día con servicio móvil en todo DFW.",
  "windshield-repair":
    "Astillas y grietas pequeñas reparadas en 30 minutos. A menudo gratis con seguro — Texas exime el deducible en reparación de astillas.",
  "side-window-replacement":
    "¿Vidrio de puerta o ventana lateral roto? Reemplazamos vidrio lateral el mismo día en su ubicación.",
  "back-window-replacement":
    "¿Ventana trasera estrellada? La reemplazamos con reconexión adecuada del desempañador.",
  "sunroof-glass-repair":
    "¿Quemacocos agrietado o con goteras? Manejamos el trabajo especializado que la mayoría de talleres evita.",
  "adas-calibration":
    "Asistente de carril, frenado automático, control de crucero adaptivo — necesitan recalibración después del reemplazo del parabrisas en la mayoría de vehículos 2018+.",
  "mobile-auto-glass":
    "No maneje con un parabrisas dañado. Vamos a usted — casa, oficina, estacionamiento, donde sea.",
  "same-day-service":
    "¿Parabrisas estrellado esta mañana? Podemos reemplazarlo esta tarde.",
  "commercial-fleet-glass":
    "¿Maneja una flota? Manejamos trabajo programado y de emergencia con precios por volumen y cuentas de facturación.",
  "classic-car-glass":
    "¿Restaurando un clásico? Conseguimos vidrio vintage y molduras que los especialistas usualmente subcontratan.",
};

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const location = useLocation();
  const locale = detectLocale(location.pathname);
  const tx = (k: Parameters<typeof t>[1]) => t(locale, k);

  const link = (path: string) => localizedHref(path, locale);

  const homeLabel = tx("nav_home");
  const servicesLabel = tx("nav_services");
  const locationsLabel = tx("nav_locations");
  const learnLabel = tx("nav_learn");
  const aboutLabel = tx("nav_about");
  const moreLabel = tx("nav_more");

  const serviceLabel = (slug: string, fallback: string) =>
    locale === "es" ? SERVICE_SHORT_ES[slug] ?? fallback : fallback;
  const serviceExcerpt = (slug: string, fallback: string) =>
    locale === "es" ? SERVICE_EXCERPT_ES[slug] ?? fallback : fallback;

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="relative mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 md:h-20">
        {/* LEFT: phone CTA — full number on sm+, icon-only on mobile */}
        <a
          href={`tel:${siteConfig.phone.tel}`}
          aria-label={`${tx("call_prefix")} ${siteConfig.phone.display}`}
          className="hidden items-center gap-2 font-extrabold tracking-tight text-primary hover:text-primary/80 sm:inline-flex sm:text-xl md:text-2xl"
        >
          <Phone className="h-5 w-5 md:h-6 md:w-6" aria-hidden="true" />
          <span>{siteConfig.phone.display}</span>
        </a>
        <a
          href={`tel:${siteConfig.phone.tel}`}
          aria-label={`${tx("call_prefix")} ${siteConfig.phone.display}`}
          className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-primary text-primary-foreground shadow hover:bg-primary/90 sm:hidden"
        >
          <Phone className="h-4 w-4" />
        </a>

        {/* RIGHT: desktop nav + language toggle + mobile hamburger */}
        <div className="flex items-center gap-2">
          <nav className="hidden md:block">
            <NavigationMenu>
              <NavigationMenuList>
                <NavigationMenuItem>
                  <NavigationMenuLink asChild>
                    <a
                      href={link("/")}
                      className="inline-flex h-9 items-center rounded-md border border-border px-3 text-sm font-semibold hover:bg-accent hover:text-accent-foreground"
                    >
                      {homeLabel}
                    </a>
                  </NavigationMenuLink>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <NavigationMenuTrigger>{servicesLabel}</NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <ul className="grid w-[480px] grid-cols-2 gap-1 p-4">
                      {visibleServices.map((s) => (
                        <li key={s.slug}>
                          <NavigationMenuLink asChild>
                            <a
                              href={link(`/services/${s.slug}`)}
                              className="block rounded-md p-3 text-sm leading-tight no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                            >
                              <div className="font-medium">
                                {serviceLabel(s.slug, s.shortName)}
                              </div>
                              <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">
                                {serviceExcerpt(s.slug, s.excerpt)}
                              </p>
                            </a>
                          </NavigationMenuLink>
                        </li>
                      ))}
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <NavigationMenuTrigger>{locationsLabel}</NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <ul className="grid w-[320px] grid-cols-2 gap-1 p-4">
                      {cities.map((c) => (
                        <li key={c.slug}>
                          <NavigationMenuLink asChild>
                            <a
                              href={link(`/locations/${c.slug}`)}
                              className="block rounded-md px-3 py-2 text-sm font-medium no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                            >
                              {c.name}, TX
                            </a>
                          </NavigationMenuLink>
                        </li>
                      ))}
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
                    <a href={link("/learn")}>{learnLabel}</a>
                  </NavigationMenuLink>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
                    <a href={link("/about")}>{aboutLabel}</a>
                  </NavigationMenuLink>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>
          </nav>

          <LanguageToggle size="sm" />

          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <button
                type="button"
                aria-label={tx("open_menu")}
                className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-border md:hidden"
              >
                <Menu className="h-5 w-5" />
              </button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[85vw] max-w-sm overflow-y-auto">
              <SheetHeader>
                <SheetTitle>{siteConfig.brandName}</SheetTitle>
              </SheetHeader>

              <div className="mt-6 flex flex-col gap-6 text-sm">
                <MobileLink
                  href={link("/")}
                  onSelect={() => setMobileOpen(false)}
                  className="border border-border"
                >
                  {homeLabel}
                </MobileLink>

                <MobileSection title={servicesLabel}>
                  {visibleServices.map((s) => (
                    <MobileLink
                      key={s.slug}
                      href={link(`/services/${s.slug}`)}
                      onSelect={() => setMobileOpen(false)}
                    >
                      {serviceLabel(s.slug, s.shortName)}
                    </MobileLink>
                  ))}
                </MobileSection>

                <MobileSection title={locationsLabel}>
                  {cities.map((c) => (
                    <MobileLink
                      key={c.slug}
                      href={link(`/locations/${c.slug}`)}
                      onSelect={() => setMobileOpen(false)}
                    >
                      {c.name}, TX
                    </MobileLink>
                  ))}
                </MobileSection>

                <MobileSection title={moreLabel}>
                  <MobileLink
                    href={link("/learn")}
                    onSelect={() => setMobileOpen(false)}
                  >
                    {learnLabel}
                  </MobileLink>
                  <MobileLink
                    href={link("/about")}
                    onSelect={() => setMobileOpen(false)}
                  >
                    {aboutLabel}
                  </MobileLink>
                </MobileSection>

                <a
                  href={`tel:${siteConfig.phone.tel}`}
                  className="mt-2 inline-flex items-center justify-center gap-2 rounded-md bg-primary px-4 py-3 font-semibold text-primary-foreground shadow"
                >
                  <Phone className="h-4 w-4" />
                  {tx("call_prefix")} {siteConfig.phone.display}
                </a>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}

function MobileSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
        {title}
      </p>
      <div className="flex flex-col">{children}</div>
    </div>
  );
}

function MobileLink({
  href,
  children,
  onSelect,
  className,
}: {
  href: string;
  children: React.ReactNode;
  onSelect?: () => void;
  className?: string;
}) {
  return (
    <a
      href={href}
      onClick={onSelect}
      className={cn(
        "rounded-md px-2 py-2 text-base font-medium hover:bg-accent",
        className,
      )}
    >
      {children}
    </a>
  );
}
