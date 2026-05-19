import { useLocation } from "@tanstack/react-router";
import { cn } from "@/lib/utils";
import { detectLocale, getAlternatePath } from "@/lib/i18n";

interface LanguageToggleProps {
  className?: string;
  size?: "sm" | "md";
}

export function LanguageToggle({ className, size = "md" }: LanguageToggleProps) {
  const location = useLocation();
  const locale = detectLocale(location.pathname);
  const enHref = getAlternatePath(location.pathname, "en");
  const esHref = getAlternatePath(location.pathname, "es");

  const dims =
    size === "sm" ? "h-5 w-7" : "h-6 w-9";

  return (
    <div
      className={cn(
        "inline-flex items-center gap-1.5 rounded-md border border-border bg-background p-1",
        className,
      )}
      role="group"
      aria-label="Language selector"
    >
      <a
        href={enHref}
        aria-label="Switch to English"
        aria-current={locale === "en" ? "true" : undefined}
        className={cn(
          "inline-flex items-center justify-center rounded-sm transition-opacity",
          locale === "en" ? "opacity-100" : "opacity-50 hover:opacity-80",
        )}
      >
        <UsFlag className={dims} />
        <span className="sr-only">English</span>
      </a>
      <a
        href={esHref}
        aria-label="Cambiar a Español"
        aria-current={locale === "es" ? "true" : undefined}
        className={cn(
          "inline-flex items-center justify-center rounded-sm transition-opacity",
          locale === "es" ? "opacity-100" : "opacity-50 hover:opacity-80",
        )}
      >
        <MxFlag className={dims} />
        <span className="sr-only">Español</span>
      </a>
    </div>
  );
}

function UsFlag({ className }: { className?: string }) {
  // 19-star simplified US flag — 13 stripes, blue canton with white stars
  const stripe = 10 / 13; // viewBox y unit per stripe
  return (
    <svg
      role="img"
      aria-hidden="true"
      viewBox="0 0 19 10"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      preserveAspectRatio="xMidYMid meet"
    >
      <rect width="19" height="10" fill="#B22234" />
      {/* 6 white stripes (stripes 2, 4, 6, 8, 10, 12 are white) */}
      {[1, 3, 5, 7, 9, 11].map((i) => (
        <rect
          key={i}
          x="0"
          y={i * stripe}
          width="19"
          height={stripe}
          fill="#FFFFFF"
        />
      ))}
      {/* Canton */}
      <rect x="0" y="0" width="7.6" height={stripe * 7} fill="#3C3B6E" />
      {/* Stars (simplified: a 5x4 grid of dots) */}
      <g fill="#FFFFFF">
        {Array.from({ length: 4 }).map((_, row) =>
          Array.from({ length: 5 }).map((__, col) => (
            <circle
              key={`s-${row}-${col}`}
              cx={0.9 + col * 1.4}
              cy={0.55 + row * 1.05}
              r="0.28"
            />
          )),
        )}
      </g>
    </svg>
  );
}

function MxFlag({ className }: { className?: string }) {
  // Mexican flag — green/white/red vertical tricolor with simplified coat of arms
  return (
    <svg
      role="img"
      aria-hidden="true"
      viewBox="0 0 12 8"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      preserveAspectRatio="xMidYMid meet"
    >
      <rect width="4" height="8" x="0" fill="#006847" />
      <rect width="4" height="8" x="4" fill="#FFFFFF" />
      <rect width="4" height="8" x="8" fill="#CE1126" />
      {/* Coat of arms — simplified: a brown ring with a green branch */}
      <g transform="translate(6 4)">
        <ellipse rx="1.05" ry="0.8" fill="none" stroke="#8B4513" strokeWidth="0.15" />
        <path
          d="M -0.9 0 Q -0.5 -0.35 0 -0.35 Q 0.5 -0.35 0.9 0"
          fill="none"
          stroke="#006847"
          strokeWidth="0.18"
          strokeLinecap="round"
        />
        <path
          d="M -0.9 0 Q -0.5 0.35 0 0.35 Q 0.5 0.35 0.9 0"
          fill="none"
          stroke="#006847"
          strokeWidth="0.18"
          strokeLinecap="round"
        />
        <circle r="0.18" fill="#8B4513" />
      </g>
    </svg>
  );
}
