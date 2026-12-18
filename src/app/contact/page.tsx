import type { Metadata } from "next";
import { Mail, Phone, MapPin } from "lucide-react";
import { PageHeader } from "@/components/sections/PageHeader";
import { Reveal } from "@/components/motion/Reveal";
import { ContactForm } from "@/components/contact/ContactForm";

export const metadata: Metadata = {
  title: "Request a Quote — CX Network",
  description:
    "Talk to a senior security engineer — not a sales rep. Response within one business day.",
};

const channels = [
  { icon: Mail, label: "EMAIL", value: "sales@cxnetwork.io", href: "mailto:sales@cxnetwork.io" },
  { icon: Phone, label: "SOC (24/7)", value: "+1 (555) 014-9900", href: "tel:+15550149900" },
  { icon: MapPin, label: "HQ", value: "400 Harbor St, Suite 1200, Seattle WA" },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="[ CONTACT ]"
        title="Tell us what you're protecting."
      />

      <section className="mx-auto max-w-[1280px] px-[clamp(1.25rem,5vw,4rem)] pb-[clamp(5rem,12vh,10rem)]">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          {/* Direct channels */}
          <Reveal className="flex flex-col gap-8 md:col-span-5">
            <ul className="flex flex-col gap-px overflow-hidden rounded-xl border border-hairline bg-hairline">
              {channels.map((c) => (
                <li
                  key={c.label}
                  className="flex items-start gap-4 bg-elevated p-6"
                >
                  <c.icon className="mt-0.5 size-4.5 shrink-0 text-accent" strokeWidth={1.5} aria-hidden />
                  <div className="flex flex-col gap-1.5">
                    <span className="mono-label text-ink-3">{c.label}</span>
                    {c.href ? (
                      <a
                        href={c.href}
                        className="text-sm text-ink transition-colors hover:text-accent"
                      >
                        {c.value}
                      </a>
                    ) : (
                      <span className="text-sm text-ink">{c.value}</span>
                    )}
                  </div>
                </li>
              ))}
            </ul>

            <aside className="border-l-2 border-accent bg-[rgba(0,166,255,0.05)] p-6">
              <p className="leading-relaxed text-ink">
                A senior engineer — not a sales rep — replies within one
                business day.
              </p>
              <p className="mt-3 leading-relaxed text-ink-2">
                Incident in progress? Call the SOC line; it&apos;s staffed
                right now.
              </p>
            </aside>

            <p className="mono-label text-ink-3">
              PGP KEY AVAILABLE · NO TRACKING PIXELS · DATA RETAINED 24 MONTHS
            </p>
          </Reveal>

          {/* Form */}
          <Reveal delay={0.15} className="md:col-span-7">
            <ContactForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}
