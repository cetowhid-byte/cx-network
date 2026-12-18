"use client";

import { ArrowRight, Quote } from "lucide-react";
import Link from "next/link";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { CountUp } from "@/components/motion/CountUp";
import { SectionHeading, StatChip } from "@/components/ui/Heading";
import { ServiceCard, TestimonialCard } from "@/components/ui/Cards";
import { ButtonLink } from "@/components/ui/Button";
import {
  caseStudies,
  logos,
  metrics,
  services,
  testimonialFeatured,
} from "@/lib/content";

// Logo / social proof bar (spec §1.2)
export function LogoBar() {
  return (
    <section
      aria-label="Clients"
      className="border-y border-hairline bg-surface"
    >
      <div className="mx-auto flex max-w-[1280px] flex-col gap-6 px-[clamp(1.25rem,5vw,4rem)] py-10 md:flex-row md:items-center md:gap-12">
        <span className="mono-label shrink-0 text-ink-3">
          TRUSTED BY SECURITY TEAMS WORLDWIDE
        </span>
        <ul className="flex flex-wrap items-center gap-x-10 gap-y-4">
          {logos.map((logo) => (
            <li
              key={logo}
              className="font-mono text-xs tracking-[0.12em] text-ink-3 opacity-60 transition-opacity duration-200 hover:opacity-100"
            >
              {logo}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

// Services grid (spec §1.3) — featured card spans 2 cols with metric
export function ServicesGrid() {
  return (
    <section
      id="services"
      className="mx-auto max-w-[1280px] px-[clamp(1.25rem,5vw,4rem)] py-[clamp(5rem,12vh,10rem)]"
    >
      <Reveal>
        <SectionHeading
          eyebrow="[ 01 — SERVICES ]"
          title="Coverage across the entire attack surface."
          dek="Five disciplines, one operating picture. Start anywhere — they compound."
        />
      </Reveal>

      <Stagger className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="md:col-span-2">
          <StaggerItem>
            <ServiceCard service={services[0]} featured />
          </StaggerItem>
        </div>
        {services.slice(1).map((s) => (
          <StaggerItem key={s.id}>
            <ServiceCard service={s} />
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}

// Metrics band (spec §1.4)
export function MetricsBand() {
  return (
    <section
      aria-label="Key metrics"
      className="border-y border-hairline bg-surface"
    >
      <div className="mx-auto grid max-w-[1280px] grid-cols-2 px-[clamp(1.25rem,5vw,4rem)] lg:grid-cols-4">
        {metrics.map((m, i) => (
          <div
            key={m.label}
            className={`flex flex-col gap-3 py-12 ${
              i > 0 ? "border-l border-hairline pl-6 lg:pl-10" : "pr-6"
            } ${i === 2 ? "border-l-0 pl-0 lg:border-l lg:pl-10" : ""} ${
              i === 1 ? "border-r-0" : ""
            }`}
          >
            <span className="font-mono text-[clamp(1.75rem,3.5vw,3rem)] leading-none tabular text-ink">
              <CountUp
                value={m.value}
                decimals={"decimals" in m ? (m.decimals as number) : 0}
              />
              {m.suffix}
            </span>
            <span className="mono-label text-ink-3">{m.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

// Featured case study teaser (spec §1.5) — asymmetric 7/5
export function CaseTeaser() {
  const cs = caseStudies[0];
  return (
    <section className="mx-auto max-w-[1280px] px-[clamp(1.25rem,5vw,4rem)] py-[clamp(5rem,12vh,10rem)]">
      <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-12">
        <Reveal className="flex flex-col gap-6 md:col-span-7">
          <span className="mono-label text-accent">
            [ 02 — CASE STUDY / {cs.industry.split(" · ")[0]} ]
          </span>
          <h2 className="text-[clamp(2rem,4vw,3.5rem)] font-bold leading-[1.05] tracking-[-0.02em] text-ink">
            {cs.headline}
          </h2>
          <p className="max-w-[58ch] text-lg leading-relaxed text-ink-2">
            {cs.summary}
          </p>
          <Link
            href={`/case-studies/${cs.slug}`}
            className="group inline-flex w-fit items-center gap-2 text-sm font-semibold text-accent"
          >
            Read the case study
            <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </Reveal>

        <Reveal delay={0.15} className="md:col-span-5">
          <div className="rounded-xl border border-hairline bg-elevated p-10 shadow-[0_8px_40px_rgba(0,0,0,0.5)]">
            <StatChip value="−68%" label="MEAN TIME TO DETECT" accent />
            <div className="mt-8 border-t border-hairline pt-6">
              <p className="mono-label text-ink-3">
                {cs.client} · MDR
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

// Large pull-quote testimonial (spec §1.6)
export function FeaturedTestimonial() {
  const t = testimonialFeatured;
  return (
    <section className="border-y border-hairline bg-surface py-[clamp(5rem,12vh,10rem)]">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-8 px-[clamp(1.25rem,5vw,4rem)]">
        <Reveal>
          <Quote className="size-8 fill-accent text-accent" aria-hidden />
        </Reveal>
        <Reveal delay={0.1}>
          <blockquote className="max-w-[900px] text-[clamp(1.5rem,3vw,2.5rem)] font-medium leading-[1.25] tracking-[-0.01em] text-ink">
            &ldquo;{t.quote}&rdquo;
          </blockquote>
        </Reveal>
        <Reveal delay={0.2} className="flex items-center gap-3">
          <span
            className="flex size-10 items-center justify-center rounded-full border border-hairline bg-elevated font-mono text-xs text-ink-2"
            aria-hidden
          >
            DR
          </span>
          <figcaption className="flex flex-col gap-1">
            <span className="text-sm font-semibold text-ink">{t.author}</span>
            <span className="mono-label text-ink-3">{t.role}</span>
          </figcaption>
        </Reveal>
      </div>
    </section>
  );
}

// Final CTA band (spec §1.7)
export function CTABand() {
  return (
    <section className="relative overflow-hidden py-[clamp(5rem,12vh,10rem)]">
      <div
        className="glow-radial pointer-events-none absolute left-1/2 top-1/2 size-[700px] -translate-x-1/2 -translate-y-1/2"
        aria-hidden
      />
      <div className="relative mx-auto flex max-w-[1280px] flex-col items-center gap-8 px-[clamp(1.25rem,5vw,4rem)] text-center">
        <Reveal>
          <span className="mono-label text-accent">[ READY WHEN YOU ARE ]</span>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="max-w-[18ch] text-[clamp(2rem,5vw,4rem)] font-bold leading-[1.05] tracking-[-0.02em] text-ink">
            Your perimeter shouldn&apos;t be a guess.
          </h2>
        </Reveal>
        <Reveal delay={0.2} className="flex flex-col items-center gap-4">
          <ButtonLink href="/contact">Request a Quote</ButtonLink>
          <span className="mono-label text-ink-3">
            RESPONDING WORLDWIDE · WITHIN ONE BUSINESS DAY
          </span>
        </Reveal>
      </div>
    </section>
  );
}

// Testimonials strip (cards, C3)
export function TestimonialCards({
  items,
}: {
  items: { quote: string; author: string; role: string; initials?: string }[];
}) {
  return (
    <Stagger className="grid grid-cols-1 gap-4 md:grid-cols-3">
      {items.map((t) => (
        <StaggerItem key={t.author}>
          <TestimonialCard {...t} />
        </StaggerItem>
      ))}
    </Stagger>
  );
}
