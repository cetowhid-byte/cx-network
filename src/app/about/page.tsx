import type { Metadata } from "next";
import { PageHeader } from "@/components/sections/PageHeader";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { TestimonialCards, CTABand } from "@/components/sections/HomeSections";
import { ButtonLink } from "@/components/ui/Button";
import { certifications, principles, team, testimonials } from "@/lib/content";

export const metadata: Metadata = {
  title: "About CX Network — Built by Operators",
  description:
    "Founded 2019 by incident responders. SOC 2 Type II, ISO 27001, CREST accredited. 140+ organizations protected.",
};

const aboutStats = [
  { value: "140+", label: "CLIENTS PROTECTED" },
  { value: "38", label: "OPERATORS" },
  { value: "6", label: "COUNTRIES" },
  { value: "2019", label: "ESTABLISHED" },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="[ ABOUT ]"
        title="Built by operators, not observers."
      />

      {/* Company story — editorial 2-column */}
      <section className="mx-auto max-w-[1280px] px-[clamp(1.25rem,5vw,4rem)] pb-[clamp(4rem,8vh,7rem)]">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <Reveal className="md:col-span-7">
            <div className="flex flex-col gap-6 text-lg leading-relaxed text-ink-2">
              <p>
                CX Network was founded in 2019 by three incident responders who
                were tired of writing post-mortems that started with
                &ldquo;we should have caught this.&rdquo; We started as a
                two-person IR shop working out of a rented server room. Today we
                run a 24/7 SOC, protect 140+ organizations, and still answer our
                own escalations — no tiered handoffs, no offshore black box.
              </p>
              <p className="text-ink">
                Our thesis is simple:{" "}
                <strong className="font-semibold">
                  security is an engineering discipline, not a subscription.
                </strong>{" "}
                We instrument everything, rehearse under pressure, and tell you
                the truth even when the news is bad.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.15} className="md:col-span-4 md:col-start-9">
            <div className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-hairline bg-hairline">
              {aboutStats.map((s) => (
                <div key={s.label} className="flex flex-col gap-2 bg-elevated p-6">
                  <span className="font-mono text-2xl leading-none tabular text-accent">
                    {s.value}
                  </span>
                  <span className="mono-label text-ink-3">{s.label}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Operating principles */}
      <section className="border-y border-hairline bg-surface py-[clamp(5rem,12vh,10rem)]">
        <div className="mx-auto max-w-[1280px] px-[clamp(1.25rem,5vw,4rem)]">
          <Reveal className="mb-12">
            <span className="mono-label text-accent">[ OPERATING PRINCIPLES ]</span>
          </Reveal>
          <Stagger className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {principles.map((p) => (
              <StaggerItem
                key={p.index}
                className="flex flex-col gap-4 rounded-xl border border-hairline bg-elevated p-8"
              >
                <span className="mono-label text-accent">{p.index}</span>
                <h3 className="text-xl font-semibold leading-tight text-ink">
                  {p.title}
                </h3>
                <p className="text-sm leading-relaxed text-ink-2">{p.body}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Certifications */}
      <section className="mx-auto max-w-[1280px] px-[clamp(1.25rem,5vw,4rem)] py-[clamp(5rem,12vh,10rem)]">
        <Reveal className="mb-10 flex flex-col gap-4">
          <span className="mono-label text-accent">[ CERTIFICATIONS ]</span>
          <h2 className="text-[clamp(1.75rem,3.5vw,3rem)] font-bold leading-[1.05] tracking-[-0.02em] text-ink">
            Audited, accredited, aligned.
          </h2>
        </Reveal>
        <Stagger className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-hairline bg-hairline md:grid-cols-3 lg:grid-cols-6">
          {certifications.map((c) => (
            <StaggerItem
              key={c}
              className="flex min-h-28 items-center justify-center bg-deep p-5 text-center"
            >
              <span className="mono-label text-ink-2">{c}</span>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      {/* Team */}
      <section className="border-t border-hairline bg-surface py-[clamp(5rem,12vh,10rem)]">
        <div className="mx-auto max-w-[1280px] px-[clamp(1.25rem,5vw,4rem)]">
          <Reveal className="mb-12 flex flex-col gap-4">
            <span className="mono-label text-accent">[ THE TEAM ]</span>
            <h2 className="text-[clamp(1.75rem,3.5vw,3rem)] font-bold leading-[1.05] tracking-[-0.02em] text-ink">
              The people who pick up at 3 a.m.
            </h2>
          </Reveal>
          <Stagger className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((m) => (
              <StaggerItem
                key={m.name}
                className="group flex flex-col gap-4 rounded-xl border border-hairline bg-elevated p-7 transition-[border-color,box-shadow] duration-300 hover:border-[rgba(0,166,255,0.4)] hover:shadow-[0_0_32px_rgba(0,166,255,0.15)]"
              >
                <span className="flex size-16 items-center justify-center rounded-full border border-hairline bg-deep font-mono text-lg text-ink-2 transition-colors duration-300 group-hover:border-accent group-hover:text-accent">
                  {m.initials}
                </span>
                <div className="flex flex-col gap-1.5">
                  <h3 className="font-semibold text-ink">{m.name}</h3>
                  <span className="mono-label text-ink-3">{m.role}</span>
                </div>
                <p className="text-sm leading-relaxed text-ink-2">{m.bio}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Testimonials */}
      <section className="mx-auto max-w-[1280px] px-[clamp(1.25rem,5vw,4rem)] py-[clamp(5rem,12vh,10rem)]">
        <Reveal className="mb-12 flex flex-col gap-4">
          <span className="mono-label text-accent">[ WHAT CLIENTS SAY ]</span>
        </Reveal>
        <TestimonialCards items={testimonials} />
        <Reveal delay={0.2} className="mt-12">
          <ButtonLink href="/contact" variant="ghost">
            Work with us →
          </ButtonLink>
        </Reveal>
      </section>

      <CTABand />
    </>
  );
}
