import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/sections/PageHeader";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { CTABand } from "@/components/sections/HomeSections";
import { caseStudies } from "@/lib/content";

export const metadata: Metadata = {
  title: "Case Studies — CX Network",
  description:
    "Real incidents, real numbers: how CX Network cut detection from days to minutes and contained ransomware without downtime.",
};

export default function CaseStudiesPage() {
  return (
    <>
      <PageHeader
        eyebrow="[ CASE STUDIES ]"
        title="Problems, solutions, numbers."
        dek="Three engagements, written the way we run them — what was broken, what we did, and what changed."
      />

      <section className="mx-auto max-w-[1280px] px-[clamp(1.25rem,5vw,4rem)] pb-[clamp(5rem,12vh,10rem)]">
        <Stagger className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {caseStudies.map((cs) => (
            <StaggerItem key={cs.slug}>
              <Link
                href={`/case-studies/${cs.slug}`}
                className="group flex h-full flex-col gap-5 rounded-xl border border-hairline bg-elevated p-8 transition-[transform,border-color,box-shadow] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:border-[rgba(0,166,255,0.4)] hover:shadow-[0_0_32px_rgba(0,166,255,0.15),0_8px_40px_rgba(0,0,0,0.5)]"
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="mono-label text-ink-3">{cs.client}</span>
                  <span className="mono-label text-accent">
                    {cs.metrics[0].value}
                  </span>
                </div>
                <h2 className="text-xl font-semibold leading-snug tracking-[-0.01em] text-ink">
                  {cs.headline}
                </h2>
                <p className="text-sm leading-relaxed text-ink-2">
                  {cs.summary}
                </p>
                <span className="mt-auto flex items-center gap-2 pt-2 text-sm font-semibold text-ink-3 transition-colors group-hover:text-accent">
                  Read
                  <ArrowRight
                    className="size-4 -translate-x-1 opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100"
                    aria-hidden
                  />
                </span>
                <span className="mono-label text-ink-3">
                  {cs.industry}
                </span>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>

        <Reveal delay={0.2} className="mt-14">
          <p className="max-w-[60ch] text-sm leading-relaxed text-ink-3">
            Client names and figures are representative of engagements we run.
            References available under NDA on request.
          </p>
        </Reveal>
      </section>

      <CTABand />
    </>
  );
}
