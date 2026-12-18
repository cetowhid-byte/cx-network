"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Service } from "@/lib/content";

// C2 — Service card: lift + cyan glow on hover (spec §3, M6)
export function ServiceCard({
  service,
  featured = false,
}: {
  service: Service;
  featured?: boolean;
}) {
  const Icon = service.icon;
  return (
    <Link
      href={`/services#${service.id}`}
      className={`group relative flex flex-col justify-between overflow-hidden rounded-xl border border-hairline bg-elevated p-8 transition-[transform,border-color,box-shadow] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:border-[rgba(0,166,255,0.4)] hover:shadow-[0_0_32px_rgba(0,166,255,0.15),0_8px_40px_rgba(0,0,0,0.5)] ${
        featured ? "col-span-1 md:col-span-2 md:flex-row md:items-end md:gap-12" : ""
      }`}
    >
      {/* index */}
      <span className="mono-label absolute right-6 top-7 text-ink-3 transition-colors group-hover:text-accent">
        {service.index}
      </span>

      <div className={featured ? "flex flex-col gap-6" : "flex flex-col gap-6"}>
        <Icon
          className="size-8 text-ink-2 transition-colors duration-300 group-hover:text-accent"
          strokeWidth={1.5}
          aria-hidden
        />
        <div className="flex flex-col gap-3">
          <h3 className="text-[clamp(1.25rem,2vw,1.5rem)] font-semibold leading-tight tracking-[-0.01em] text-ink">
            {service.title}
          </h3>
          <p className="max-w-[46ch] text-base leading-relaxed text-ink-2">
            {service.blurb}
          </p>
        </div>
      </div>

      {featured && (
        <div className="flex shrink-0 flex-col gap-1 md:ml-auto md:text-right">
          <span className="font-mono text-3xl leading-none tabular text-accent">
            {service.metric.value}
          </span>
          <span className="mono-label text-ink-3">{service.metric.label}</span>
        </div>
      )}

      <span
        className={`mt-6 inline-flex items-center gap-2 text-sm font-semibold text-ink-3 transition-all duration-200 group-hover:text-accent ${
          featured ? "md:mt-0 md:w-full" : ""
        }`}
      >
        Learn more
        <ArrowRight
          className="size-4 -translate-x-1 opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100"
          aria-hidden
        />
      </span>
    </Link>
  );
}

// C3 — Testimonial card (spec §3)
export function TestimonialCard({
  quote,
  author,
  role,
  initials,
}: {
  quote: string;
  author: string;
  role: string;
  initials?: string;
}) {
  return (
    <figure className="flex flex-col gap-6 rounded-xl border border-hairline bg-surface p-8">
      <span className="font-display text-4xl leading-none text-accent" aria-hidden>
        &ldquo;
      </span>
      <blockquote className="text-lg leading-relaxed text-ink">
        {quote}
      </blockquote>
      <figcaption className="mt-auto flex items-center gap-3 pt-2">
        <span
          className="flex size-10 items-center justify-center rounded-full border border-hairline bg-elevated font-mono text-xs text-ink-2"
          aria-hidden
        >
          {initials ??
            author
              .split(" ")
              .map((w) => w[0])
              .join("")}
        </span>
        <span className="flex flex-col gap-1">
          <span className="text-sm font-semibold text-ink">{author}</span>
          <span className="mono-label text-ink-3">{role}</span>
        </span>
      </figcaption>
    </figure>
  );
}
