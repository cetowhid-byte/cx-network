import type { Metadata } from "next";
import { Check } from "lucide-react";
import { PageHeader } from "@/components/sections/PageHeader";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { StatChip } from "@/components/ui/Heading";
import { ButtonLink } from "@/components/ui/Button";
import { CTABand } from "@/components/sections/HomeSections";
import { services, engagementModels } from "@/lib/content";

export const metadata: Metadata = {
  title: "Cybersecurity Services — CX Network",
  description:
    "Five security disciplines: managed detection & response, zero-trust, cloud posture, compliance, and IR retainers.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="[ SERVICES ]"
        title="Five disciplines. One operating picture."
        dek="Every engagement starts with discovery and ends with measurable outcomes. Start with one service — they compound into full coverage."
      />

      {/* Sticky sub-nav (desktop) */}
      <div className="sticky top-[72px] z-30 border-y border-hairline bg-[rgba(5,7,14,0.85)] backdrop-blur-xl">
        <nav
          aria-label="Services"
          className="no-scrollbar mx-auto flex max-w-[1280px] gap-8 overflow-x-auto px-[clamp(1.25rem,5vw,4rem)] py-4"
        >
          {services.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="mono-label shrink-0 text-ink-3 transition-colors duration-200 hover:text-accent"
            >
              {s.index} {s.title.toUpperCase()}
            </a>
          ))}
        </nav>
      </div>

      {/* Alternating service rows (spec §2 PAGE 2) */}
      <div className="mx-auto max-w-[1280px] px-[clamp(1.25rem,5vw,4rem)]">
        {services.map((s, i) => {
          const Icon = s.icon;
          const flip = i % 2 === 1;
          return (
            <section
              key={s.id}
              id={s.id}
              className="scroll-mt-40 border-b border-hairline py-[clamp(4rem,10vh,8rem)] last:border-b-0"
            >
              <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
                <Reveal
                  className={`flex flex-col gap-6 md:col-span-7 ${
                    flip ? "md:order-2 md:col-start-6" : ""
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <span className="flex size-12 items-center justify-center border border-hairline bg-elevated">
                      <Icon className="size-5 text-accent" strokeWidth={1.5} aria-hidden />
                    </span>
                    <span className="mono-label text-accent">{s.index}</span>
                  </div>
                  <h2 className="text-[clamp(1.75rem,3.5vw,3rem)] font-bold leading-[1.05] tracking-[-0.02em] text-ink">
                    {s.title}
                  </h2>
                  {s.description.map((p) => (
                    <p key={p.slice(0, 24)} className="max-w-[60ch] leading-relaxed text-ink-2">
                      {p}
                    </p>
                  ))}
                  <ButtonLink href="/contact" variant="ghost" className="mt-2 w-fit">
                    Discuss this service →
                  </ButtonLink>
                </Reveal>

                <Reveal
                  delay={0.15}
                  className={`flex flex-col gap-8 md:col-span-4 ${
                    flip ? "md:order-1 md:col-start-1" : "md:col-start-9"
                  }`}
                >
                  <div className="rounded-xl border border-hairline bg-elevated p-7">
                    <h3 className="mono-label mb-5 text-ink-3">
                      WHAT&apos;S INCLUDED
                    </h3>
                    <ul className="flex flex-col gap-3.5">
                      {s.included.map((item) => (
                        <li key={item} className="flex items-start gap-3 text-sm leading-snug text-ink-2">
                          <Check className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <StatChip value={s.metric.value} label={s.metric.label.toUpperCase()} accent />
                </Reveal>
              </div>
            </section>
          );
        })}
      </div>

      {/* Engagement models */}
      <section className="border-t border-hairline bg-surface py-[clamp(5rem,12vh,10rem)]">
        <div className="mx-auto max-w-[1280px] px-[clamp(1.25rem,5vw,4rem)]">
          <Reveal className="mb-12 flex flex-col gap-4">
            <span className="mono-label text-accent">[ ENGAGEMENT MODELS ]</span>
            <h2 className="text-[clamp(1.75rem,3.5vw,3rem)] font-bold leading-[1.05] tracking-[-0.02em] text-ink">
              Three ways to work with us.
            </h2>
          </Reveal>
          <Stagger className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {engagementModels.map((m) => (
              <StaggerItem
                key={m.name}
                className="flex flex-col gap-5 rounded-xl border border-hairline bg-elevated p-8"
              >
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-xl font-bold text-ink">{m.name}</h3>
                  <span className="mono-label text-accent">{m.price}</span>
                </div>
                <p className="text-sm leading-relaxed text-ink-2">{m.body}</p>
                <ul className="mt-auto flex flex-col gap-2.5 border-t border-hairline pt-5">
                  {m.items.map((item) => (
                    <li key={item} className="mono-label text-ink-3">
                      · {item}
                    </li>
                  ))}
                </ul>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <CTABand />
    </>
  );
}
