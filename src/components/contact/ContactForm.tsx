"use client";

// Contact form (spec §2 PAGE 5 + C5): RHF + Zod, focus/error/valid states (M8),
// success panel replaces form on submit.
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Check, AlertTriangle } from "lucide-react";
import { services } from "@/lib/content";

const schema = z.object({
  name: z.string().min(2, "Enter your full name."),
  email: z.string().email("Enter a valid work email."),
  company: z.string().min(2, "Enter your company name."),
  teamSize: z.enum(["1–50", "51–250", "251–1000", "1000+"], {
    message: "Select a team size.",
  }),
  services: z.array(z.string()).optional(),
  message: z.string().min(10, "Tell us a bit more — 10 characters minimum."),
  consent: z.literal(true, {
    message: "Consent is required to submit.",
  }),
});

type FormValues = z.infer<typeof schema>;

const fieldBase =
  "w-full rounded-xl border bg-surface px-4 py-3.5 text-base text-ink placeholder:text-ink-3 transition-[border-color,box-shadow] duration-200 outline-none focus:border-accent focus:shadow-[0_0_0_3px_rgba(0,166,255,0.15)]";

export function ContactForm() {
  const [submitted, setSubmitted] = useState<string | null>(null);
  const [selected, setSelected] = useState<string[]>([]);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, touchedFields },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    mode: "onBlur",
    defaultValues: { services: [] },
  });

  const toggleService = (id: string) => {
    const next = selected.includes(id)
      ? selected.filter((s) => s !== id)
      : [...selected, id];
    setSelected(next);
    setValue("services", next, { shouldValidate: true });
  };

  const err = (name: keyof FormValues) =>
    errors[name] ? errors[name]!.message : undefined;

  const inputState = (name: keyof FormValues) =>
    errors[name]
      ? "border-bad focus:border-bad focus:shadow-[0_0_0_3px_rgba(248,113,113,0.15)]"
      : touchedFields[name]
        ? "border-ok/50"
        : "border-hairline";

  if (submitted) {
    return (
      <div
        role="status"
        className="flex flex-col items-start gap-5 rounded-xl border border-hairline bg-elevated p-10"
      >
        <span className="flex size-12 items-center justify-center rounded-full border border-accent/40 bg-[rgba(0,166,255,0.08)]">
          <Check className="size-5 text-accent" aria-hidden />
        </span>
        <h3 className="text-2xl font-semibold text-ink">Request received.</h3>
        <p className="max-w-[46ch] leading-relaxed text-ink-2">
          Ticket <samp className="font-mono text-accent">{submitted}</samp>{" "}
          created — check your inbox for confirmation. A senior engineer, not a
          sales rep, replies within one business day.
        </p>
      </div>
    );
  }

  return (
    <form
      noValidate
      onSubmit={handleSubmit(() =>
        setSubmitted(`CX-${Math.floor(100000 + Math.random() * 900000)}`)
      )}
      className="flex flex-col gap-6 rounded-xl border border-hairline bg-elevated p-7 sm:p-9"
    >
      <div className="flex flex-col gap-5">
        {/* Full name */}
        <div className="flex flex-col gap-2">
          <label htmlFor="name" className="text-sm font-medium text-ink">
            Full name <span className="text-accent">*</span>
          </label>
          <input
            id="name"
            autoComplete="name"
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "name-error" : undefined}
            {...register("name")}
            className={`${fieldBase} ${inputState("name")}`}
            placeholder="Jordan Chen"
          />
          {errors.name && (
            <FieldError id="name-error">{errors.name.message}</FieldError>
          )}
        </div>

        {/* Work email */}
        <div className="flex flex-col gap-2">
          <label htmlFor="email" className="text-sm font-medium text-ink">
            Work email <span className="text-accent">*</span>
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "email-error" : undefined}
            {...register("email")}
            className={`${fieldBase} ${inputState("email")}`}
            placeholder="jordan@company.com"
          />
          {errors.email && (
            <FieldError id="email-error">{errors.email.message}</FieldError>
          )}
        </div>

        {/* Company */}
        <div className="flex flex-col gap-2">
          <label htmlFor="company" className="text-sm font-medium text-ink">
            Company <span className="text-accent">*</span>
          </label>
          <input
            id="company"
            autoComplete="organization"
            aria-invalid={!!errors.company}
            aria-describedby={errors.company ? "company-error" : undefined}
            {...register("company")}
            className={`${fieldBase} ${inputState("company")}`}
            placeholder="Company name"
          />
          {errors.company && (
            <FieldError id="company-error">{errors.company.message}</FieldError>
          )}
        </div>

        {/* Team size */}
        <div className="flex flex-col gap-2">
          <label htmlFor="teamSize" className="text-sm font-medium text-ink">
            Team size <span className="text-accent">*</span>
          </label>
          <select
            id="teamSize"
            aria-invalid={!!errors.teamSize}
            aria-describedby={errors.teamSize ? "team-error" : undefined}
            {...register("teamSize")}
            className={`${fieldBase} ${inputState("teamSize")}`}
          >
            <option value="">Select a range…</option>
            <option value="1–50">1–50</option>
            <option value="51–250">51–250</option>
            <option value="251–1000">251–1000</option>
            <option value="1000+">1000+</option>
          </select>
          {errors.teamSize && (
            <FieldError id="team-error">{errors.teamSize.message}</FieldError>
          )}
        </div>

        {/* Service interest — chips */}
        <fieldset className="flex flex-col gap-3">
          <legend className="text-sm font-medium text-ink">
            Service interest{" "}
            <span className="mono-label ml-1 text-ink-3">OPTIONAL</span>
          </legend>
          <div className="flex flex-wrap gap-2" role="group">
            {[...services.map((s) => s.title), "Not sure yet"].map((t) => {
              const on = selected.includes(t);
              return (
                <button
                  key={t}
                  type="button"
                  aria-pressed={on}
                  onClick={() => toggleService(t)}
                  className={`rounded-full border px-4 py-2 text-xs font-medium transition-all duration-200 ${
                    on
                      ? "border-accent bg-[rgba(0,166,255,0.08)] text-accent"
                      : "border-hairline bg-surface text-ink-2 hover:border-ink-3"
                  }`}
                >
                  {t}
                </button>
              );
            })}
          </div>
        </fieldset>

        {/* Message */}
        <div className="flex flex-col gap-2">
          <label htmlFor="message" className="text-sm font-medium text-ink">
            How can we help? <span className="text-accent">*</span>
          </label>
          <textarea
            id="message"
            rows={4}
            aria-invalid={!!errors.message}
            aria-describedby={errors.message ? "message-error" : undefined}
            {...register("message")}
            className={`${fieldBase} resize-y ${inputState("message")}`}
            placeholder="Brief context on your environment, timeline, and what you're protecting…"
          />
          {errors.message && (
            <FieldError id="message-error">
              {errors.message.message}
            </FieldError>
          )}
        </div>

        {/* Consent */}
        <div className="flex items-start gap-3">
          <input
            id="consent"
            type="checkbox"
            aria-invalid={!!errors.consent}
            aria-describedby={errors.consent ? "consent-error" : undefined}
            {...register("consent")}
            className="mt-1 size-4 shrink-0 accent-[#00A6FF]"
          />
          <label htmlFor="consent" className="text-sm leading-snug text-ink-2">
            I agree to the{" "}
            <a href="/privacy" className="text-accent underline underline-offset-2">
              privacy policy
            </a>{" "}
            and consent to CX Network processing this request.
            <span className="text-accent"> *</span>
          </label>
        </div>
        {errors.consent && (
          <FieldError id="consent-error">{errors.consent.message}</FieldError>
        )}
      </div>

      <button
        type="submit"
        className="mt-1 w-full rounded-full bg-accent px-7 py-3.5 text-sm font-semibold text-deep transition-all duration-200 hover:bg-accent-dim hover:shadow-[0_0_24px_rgba(0,166,255,0.35)] active:scale-[0.98] sm:w-auto sm:self-start"
      >
        Request a Quote
      </button>
    </form>
  );
}

function FieldError({
  id,
  children,
}: {
  id: string;
  children: React.ReactNode;
}) {
  return (
    <p
      id={id}
      className="mono-label flex items-center gap-1.5 text-bad"
      style={{ animation: "fadeIn 0.25s ease" }}
    >
      <AlertTriangle className="size-3.5" aria-hidden />
      {children}
    </p>
  );
}
