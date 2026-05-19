import { useForm, ValidationError } from "@formspree/react";
import { Phone } from "lucide-react";
import { useLocation } from "@tanstack/react-router";

import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import { detectLocale, t } from "@/lib/i18n";
import { FreeInstantQuoteBanner } from "@/components/FreeInstantQuoteBanner";

interface QuoteFormProps {
  source: string;
  compact?: boolean;
}

export function QuoteForm({ source, compact = false }: QuoteFormProps) {
  const [state, handleSubmit] = useForm(siteConfig.formspree.formId);
  const location = useLocation();
  const locale = detectLocale(location.pathname);
  const tx = (k: Parameters<typeof t>[1]) => t(locale, k);

  if (state.succeeded) {
    return (
      <div
        className={cn(
          "rounded-2xl border border-border bg-card shadow-sm",
          compact ? "p-5" : "p-6 md:p-8",
        )}
      >
        <h3 className="text-xl font-bold">{tx("form_success_heading")}</h3>
        <p className="mt-3 text-sm text-muted-foreground">
          {tx("form_success_body_pre")}
          <a
            href={`tel:${siteConfig.phone.tel}`}
            className="font-semibold text-foreground underline"
          >
            {siteConfig.phone.display}
          </a>
          {tx("form_success_body_post")}
        </p>
      </div>
    );
  }

  // Subject prefix stays English so the lead-routing inbox keeps a consistent
  // searchable subject across both languages; locale is appended for triage.
  const subject = `New Lead - Dallas Windshield and Auto Glass Pros - ${source} [${locale}]`;

  return (
    <div
      className={cn(
        "rounded-2xl border border-border bg-card shadow-sm",
        compact ? "p-5" : "p-6 md:p-8",
      )}
    >
      <FreeInstantQuoteBanner className="mx-auto mb-5 block w-full max-w-sm" />

      <p className="text-xs italic text-muted-foreground">
        <span className="text-red-500">*</span> {tx("form_required")}
      </p>

      <form onSubmit={handleSubmit} className="mt-3 grid gap-3">
        <input type="hidden" name="source" value={source} />
        <input type="hidden" name="locale" value={locale} />
        <input type="hidden" name="_subject" value={subject} />
        {/* Honeypot — hidden from real users, often filled in by bots */}
        <input
          type="text"
          name="_gotcha"
          tabIndex={-1}
          autoComplete="off"
          style={{ display: "none" }}
          aria-hidden="true"
        />

        <div className="grid gap-3 sm:grid-cols-2">
          <Field>
            <Label htmlFor={`firstName-${source}`} required>
              {tx("form_first_name")}
            </Label>
            <input
              id={`firstName-${source}`}
              name="firstName"
              type="text"
              required
              autoComplete="given-name"
              className={inputClass}
            />
            <ValidationError
              prefix={tx("form_first_name")}
              field="firstName"
              errors={state.errors}
              className="text-xs text-destructive"
            />
          </Field>
          <Field>
            <Label htmlFor={`lastName-${source}`}>{tx("form_last_name")}</Label>
            <input
              id={`lastName-${source}`}
              name="lastName"
              type="text"
              autoComplete="family-name"
              className={inputClass}
            />
            <ValidationError
              prefix={tx("form_last_name")}
              field="lastName"
              errors={state.errors}
              className="text-xs text-destructive"
            />
          </Field>
        </div>

        <Field>
          <Label htmlFor={`phone-${source}`} required>
            {tx("form_phone")}
          </Label>
          <input
            id={`phone-${source}`}
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            placeholder={tx("form_phone_placeholder")}
            className={inputClass}
          />
          <ValidationError
            prefix={tx("form_phone")}
            field="phone"
            errors={state.errors}
            className="text-xs text-destructive"
          />
        </Field>

        <Field>
          <Label htmlFor={`vehicle-${source}`} required>
            {tx("form_vehicle")}
          </Label>
          <input
            id={`vehicle-${source}`}
            name="vehicle"
            type="text"
            required
            placeholder={tx("form_vehicle_placeholder")}
            className={inputClass}
          />
          <ValidationError
            prefix={tx("form_vehicle")}
            field="vehicle"
            errors={state.errors}
            className="text-xs text-destructive"
          />
        </Field>

        <Field>
          <Label htmlFor={`zip-${source}`} required>
            {tx("form_zip")}
          </Label>
          <input
            id={`zip-${source}`}
            name="zip"
            type="text"
            required
            inputMode="numeric"
            pattern="[0-9]{5}"
            maxLength={5}
            placeholder={tx("form_zip_placeholder")}
            autoComplete="postal-code"
            className={inputClass}
          />
          <ValidationError
            prefix="ZIP"
            field="zip"
            errors={state.errors}
            className="text-xs text-destructive"
          />
        </Field>

        <Field>
          <Label htmlFor={`damage-${source}`} required>
            {tx("form_damage")}
          </Label>
          <textarea
            id={`damage-${source}`}
            name="damage"
            required
            rows={3}
            placeholder={tx("form_damage_placeholder")}
            className={cn(inputClass, "resize-y")}
          />
          <ValidationError
            prefix={tx("form_damage")}
            field="damage"
            errors={state.errors}
            className="text-xs text-destructive"
          />
        </Field>

        <ValidationError errors={state.errors} className="text-sm text-destructive" />

        <button
          type="submit"
          disabled={state.submitting}
          className="mt-1 w-full rounded-md bg-primary px-4 py-3 text-base font-semibold text-primary-foreground shadow transition hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {state.submitting ? tx("form_submitting") : tx("form_submit")}
        </button>

        <p className="mt-1 text-center text-xs text-muted-foreground">
          {tx("form_routing_note")}
        </p>

        <a
          href={`tel:${siteConfig.phone.tel}`}
          className="mt-2 inline-flex items-center justify-center gap-2 rounded-md border border-border bg-background px-4 py-2 text-sm font-semibold text-foreground hover:bg-accent"
        >
          <Phone className="h-4 w-4" />
          {tx("form_prefer_call")} {siteConfig.phone.display}
        </a>
      </form>
    </div>
  );
}

const inputClass =
  "w-full rounded-md border border-input bg-background px-3 py-2 text-base shadow-sm focus:outline-none focus:ring-2 focus:ring-primary/40";

function Field({ children }: { children: React.ReactNode }) {
  return <div className="flex flex-col gap-1">{children}</div>;
}

function Label({
  htmlFor,
  required,
  children,
}: {
  htmlFor: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label htmlFor={htmlFor} className="text-sm font-medium">
      {children}
      {required && <span className="ml-0.5 text-red-500">*</span>}
    </label>
  );
}
