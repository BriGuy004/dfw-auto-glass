import { useLocation } from "@tanstack/react-router";

export type Locale = "en" | "es";

export function detectLocale(pathname: string): Locale {
  return pathname === "/es" || pathname.startsWith("/es/") ? "es" : "en";
}

export function useLocale(): Locale {
  const location = useLocation();
  return detectLocale(location.pathname);
}

// Compute the equivalent of the current path in the other language.
// /es/services/x  -> /services/x       (when target = en)
// /services/x    -> /es/services/x     (when target = es)
// /es            -> /                  (when target = en)
// /              -> /es                (when target = es)
export function getAlternatePath(
  currentPath: string,
  targetLocale: Locale,
): string {
  const isEs = currentPath === "/es" || currentPath.startsWith("/es/");
  if (targetLocale === "es") {
    if (isEs) return currentPath;
    return currentPath === "/" ? "/es" : `/es${currentPath}`;
  }
  if (!isEs) return currentPath;
  const stripped = currentPath.replace(/^\/es/, "");
  return stripped === "" ? "/" : stripped;
}

// Prefix a path with /es when locale is es. Used to localize internal links
// inside shared chrome components.
export function localizedHref(path: string, locale: Locale): string {
  if (locale === "en") return path;
  if (path === "/") return "/es";
  if (path.startsWith("/es")) return path;
  if (path.startsWith("/")) return `/es${path}`;
  return path;
}

// Centralized string table for the bilingual chrome and forms. Long-form page
// copy lives inside each /es/* route file — only shared chrome strings live
// here. Keep new keys grouped by component.
export const T = {
  en: {
    // Header nav
    nav_home: "Home",
    nav_services: "Services",
    nav_locations: "Service Areas",
    nav_learn: "Learn",
    nav_about: "About",
    nav_more: "More",
    open_menu: "Open menu",
    // Header / sticky CTA
    call_prefix: "Call",
    call_now: "Call Now",
    // Footer
    footer_service_area: "Service Area",
    footer_service_area_note: "Service area: Dallas Metroplex — 10 cities",
    footer_brand_tagline: "Same-day mobile auto glass service across the Dallas Metroplex",
    footer_privacy: "Privacy Policy",
    footer_terms: "Terms of Service",
    footer_serving: "Serving the Dallas Metroplex",
    footer_serving_prefix: "SERVING:",
    footer_quick_links: "Quick Links",
    footer_home: "Home",
    footer_services: "Services",
    footer_locations: "Service Areas",
    footer_learn: "Learn",
    footer_contact: "Contact",
    footer_about: "About",
    footer_disclosure:
      "Operated by Jumpstart. Dallas Windshield and Auto Glass Pros shares information with local, licensed, and insured auto glass vendors who will reach out and contact you the consumer with the information provided here.",
    footer_rights: "All rights reserved.",
    // Quote form
    form_required: "indicates required",
    form_first_name: "First name",
    form_last_name: "Last name",
    form_phone: "Phone",
    form_phone_placeholder: "(972) 833-8883",
    form_vehicle: "Vehicle",
    form_vehicle_placeholder: "Year, Make, Model (e.g. 2018 Honda Civic)",
    form_zip: "ZIP code",
    form_zip_placeholder: "75201",
    form_damage: "Damage description",
    form_damage_placeholder:
      "Where on the windshield? Chip, crack, or full break? Approximate size?",
    form_submit: "Get My Quote",
    form_submitting: "Sending…",
    form_routing_note:
      "We connect you with a vetted local Dallas auto glass operator.",
    form_prefer_call: "Prefer to call?",
    form_success_heading: "Thanks — we got it.",
    form_success_body_pre:
      "A local Dallas auto glass operator will text you within 5 minutes. Please keep your phone handy. If urgent, call ",
    form_success_body_post: " directly.",
    // Toggle
    toggle_aria_en: "Switch to English",
    toggle_aria_es: "Switch to Spanish",
    // Free instant quote banner
    quote_banner_headline: "FREE INSTANT QUOTE",
    quote_banner_subhead: "ENTER YOUR INFO BELOW",
    quote_banner_aria: "Free instant quote — enter your info below",
  },
  es: {
    // Header nav
    nav_home: "Inicio",
    nav_services: "Servicios",
    nav_locations: "Áreas de Servicio",
    nav_learn: "Información",
    nav_about: "Acerca de",
    nav_more: "Más",
    open_menu: "Abrir menú",
    // Header / sticky CTA
    call_prefix: "Llame",
    call_now: "Llame Ahora",
    // Footer
    footer_service_area: "Área de Servicio",
    footer_service_area_note: "Área de servicio: Metroplex de Dallas — 10 ciudades",
    footer_brand_tagline:
      "Servicio móvil de vidrio automotriz el mismo día en todo el Metroplex de Dallas",
    footer_privacy: "Política de Privacidad",
    footer_terms: "Términos de Servicio",
    footer_serving: "Sirviendo el Metroplex de Dallas",
    footer_serving_prefix: "SIRVIENDO:",
    footer_quick_links: "Enlaces Rápidos",
    footer_home: "Inicio",
    footer_services: "Servicios",
    footer_locations: "Áreas de Servicio",
    footer_learn: "Información",
    footer_contact: "Contáctenos",
    footer_about: "Acerca de",
    footer_disclosure:
      "Operado por Jumpstart. Este sitio web comparte información con proveedores locales con licencia y asegurados, quienes se comunicarán con usted el consumidor con la información proporcionada aquí.",
    footer_rights: "Todos los derechos reservados.",
    // Quote form
    form_required: "indica obligatorio",
    form_first_name: "Nombre",
    form_last_name: "Apellido",
    form_phone: "Teléfono",
    form_phone_placeholder: "(972) 833-8883",
    form_vehicle: "Vehículo",
    form_vehicle_placeholder:
      "Año, Marca, Modelo (ej. 2018 Honda Civic)",
    form_zip: "Código postal",
    form_zip_placeholder: "75201",
    form_damage: "Descripción del daño",
    form_damage_placeholder:
      "¿En qué parte del parabrisas? ¿Astilla, grieta o rotura completa? ¿Tamaño aproximado?",
    form_submit: "Obtenga Mi Cotización",
    form_submitting: "Enviando…",
    form_routing_note:
      "Lo conectamos con un operador local de vidrio automotriz en Dallas verificado.",
    form_prefer_call: "¿Prefiere llamar?",
    form_success_heading: "Gracias — recibimos su información.",
    form_success_body_pre:
      "Un operador local de vidrio automotriz en Dallas le enviará un mensaje en menos de 5 minutos. Por favor mantenga su teléfono a la mano. Si es urgente, llame al ",
    form_success_body_post: " directamente.",
    // Toggle
    toggle_aria_en: "Switch to English",
    toggle_aria_es: "Cambiar a Español",
    // Free instant quote banner
    quote_banner_headline: "COTIZACIÓN GRATIS AL INSTANTE",
    quote_banner_subhead: "INGRESE SU INFORMACIÓN ABAJO",
    quote_banner_aria:
      "Cotización gratis al instante — ingrese su información abajo",
  },
} as const;

export function t(locale: Locale, key: keyof typeof T.en): string {
  return T[locale][key];
}
