import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Quote } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { Eyebrow } from "@/components/ui/Heading";
import { CTABand } from "@/components/sections/HomeSections";
import { caseStudies } from "@/lib/content";

// Next 16: this route reads `params` directly — with static export the
// page is fully rendered at build time via generateStaticParams below.

export function generateStaticParams() {
  return caseStudies.map((cs) => ({ slug: cs.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const cs = caseStudies.find((c) => c.slug === slug);
  if (!cs) return {};
  return { title: `${cs.client} — CX Network Case Study`, description: cs.summary };
}

function H3({ children, id }: { children: string; id?: string }) {
  return (
    <h2
      id={id}
      className="text-[clamp(1.5rem,3vw,2.5rem)] font-bold leading-[1.1] tracking-[-0.02em] text-ink"
    >
      {children}
    </h2>
  );
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cs = caseStudies.find((c) => c.slug === slug);
  if (!cs) notFound();

  const idx = caseStudies.indexOf(cs);
  const next = caseStudies[(idx + 1) % caseStudies.length];

  return (
    <>
      {/* Header */}
      <header className="mx-auto max-w-[1280px] px-[clamp(1.25rem,5vw,4rem)] pb-[clamp(3rem,6vh,5rem)] pt-[clamp(8rem,16vh,11rem)]">
        <Reveal className="flex flex-col gap-6">
          <Eyebrow>[ CASE STUDY / {cs.industry.split(" · ")[0]} ]</Eyebrow>
          <h1 className="max-w-[18ch] text-[clamp(2.5rem,6vw,5rem)] font-bold leading-[1.02] tracking-[-0.03em] text-ink">
            {cs.headline}
          </h1>
          <div className="flex flex-wrap items-center gap-6">
            <span className="font-mono text-sm tracking-[0.14em] text-ink-2">
              {cs.client}
            </span>
            <span className="mono-label text-ink-3">{cs.industry}</span>
          </div>
        </Reveal>
      </header>

      {/* Stat bar */}
      <div className="border-y border-hairline bg-surface">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-px bg-hairline sm:grid-cols-3">
          {cs.metrics.map((m) => (
            <div
              key={m.label}
              className="flex flex-col items-center gap-3 bg-surface px-6 py-10 text-center"
            >
              <span className="font-mono text-[clamp(2rem,4vw,3.5rem)] leading-none tabular text-accent">
                {m.value}
              </span>
              <span className="mono-label text-ink-3">{m.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Narrative */}
      <article className="mx-auto max-w-[1280px] px-[clamp(1.25rem,5vw,4rem)] py-[clamp(4rem,10vh,8rem)]">
        <div className="flex flex-col gap-16">
          {/* THE PROBLEM */}
          <Reveal className="flex flex-col gap-6">
            <span className="mono-label text-accent">THE PROBLEM</span>
            <H3 id="problem">What was broken.</H3>
            <div className="flex max-w-[68ch] flex-col gap-5 text-lg leading-relaxed text-ink-2">
              {cs.problem.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
            <aside className="max-w-[68ch] border-l-2 border-accent bg-[rgba(0,166,255,0.05)] p-6">
              <p className="mono-label mb-3 text-accent">STAKES</p>
              <p className="leading-relaxed text-ink">{cs.stakes}</p>
            </aside>
          </Reveal>

          {/* THE APPROACH */}
          <Reveal className="flex flex-col gap-8">
            <span className="mono-label text-accent">THE APPROACH</span>
            <H3 id="approach">How we worked.</H3>
            <ol className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-hairline bg-hairline md:grid-cols-3">
              {cs.approach.map((a) => (
                <li key={a.step} className="flex flex-col gap-3 bg-elevated p-7">
                  <span className="mono-label text-accent">{a.step}</span>
                  <h3 className="font-semibold text-ink">{a.title}</h3>
                  <p className="text-sm leading-relaxed text-ink-2">{a.body}</p>
                </li>
              ))}
            </ol>
          </Reveal>

          {/* THE SOLUTION */}
          <Reveal className="flex flex-col gap-6">
            <span className="mono-label text-accent">THE SOLUTION</span>
            <H3 id="solution">What we built.</H3>
            {cs.solution.map((s) => (
              <div key={s.title} className="flex flex-col gap-5">
                <h3 className="text-xl font-semibold text-ink">{s.title}</h3>
                <div className="flex max-w-[68ch] flex-col gap-5 text-lg leading-relaxed text-ink-2">
                  {s.body.map((p) => (
                    <p key={p.slice(0, 24)}>{p}</p>
                  ))}
                </div>
                {/* Architecture labels — samp/data styled */}
                <div className="flex max-w-[68ch] flex-wrap gap-3">
                  {s.labels.map((l) => (
                    <samp
                      key={l}
                      className="mono-label border border-hairline bg-surface px-3 py-2 text-ink-2"
                    >
                      {l}
                    </samp>
                  ))}
                </div>
              </div>
            ))}
          </Reveal>

          {/* THE RESULT */}
          <Reveal className="flex flex-col gap-6">
            <span className="mono-label text-accent">THE RESULT</span>
            <H3 id="result">What changed.</H3>
            <ul className="grid max-w-[68ch] grid-cols-1 gap-px overflow-hidden rounded-xl border border-hairline bg-hairline sm:grid-cols-2">
              {cs.result.map((r) => (
                <li
                  key={r}
                  className="flex items-start gap-3 bg-elevated p-6 text-sm leading-snug text-ink"
                >
                  <span className="mt-1.5 size-1.5 shrink-0 bg-accent" aria-hidden />
                  {r}
                </li>
              ))}
            </ul>

            <figure className="mt-6 flex max-w-[900px] flex-col gap-6 rounded-xl border border-hairline bg-surface p-8 sm:p-10">
              <Quote className="size-7 fill-accent text-accent" aria-hidden />
              <blockquote className="text-[clamp(1.25rem,2.4vw,1.75rem)] font-medium leading-[1.3] text-ink">
                &ldquo;{cs.quote.text}&rdquo;
              </blockquote>
              <figcaption className="flex items-center gap-3">
                <span
                  className="flex size-10 items-center justify-center rounded-full border border-hairline bg-elevated font-mono text-xs text-ink-2"
                  aria-hidden
                >
                  {cs.quote.author
                    .split(" ")
                    .map((w) => w[0])
                    .join("")}
                </span>
                <span className="flex flex-col gap-1">
                  <span className="text-sm font-semibold text-ink">
                    {cs.quote.author}
                  </span>
                  <span className="mono-label text-ink-3">{cs.quote.role}</span>
                </span>
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </article>

      {/* Next case study */}
      <section className="border-t border-hairline bg-surface">
        <Link
          href={`/case-studies/${next.slug}`}
          className="group mx-auto flex max-w-[1280px] flex-col gap-4 px-[clamp(1.25rem,5vw,4rem)] py-14"
        >
          <span className="mono-label text-accent">NEXT CASE STUDY →</span>
          <span className="flex items-center justify-between gap-6">
            <span className="text-[clamp(1.5rem,3vw,2.5rem)] font-bold tracking-[-0.02em] text-ink">
              {next.headline}
            </span>
            <ArrowRight
              className="size-8 shrink-0 text-ink-3 transition-transform duration-300 group-hover:translate-x-2 group-hover:text-accent"
              aria-hidden
            />
          </span>
        </Link>
      </section>

      <CTABand />
    </>
  );
}
