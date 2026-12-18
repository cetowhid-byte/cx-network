import type { ReactNode } from "react";

// C6 — Eyebrow label: [ 01 — SERVICES ] with cyan rule (spec §3)
export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <div className="flex items-center gap-3 text-accent">
      <span className="h-px w-6 bg-accent" aria-hidden />
      <span className="mono-label">{children}</span>
    </div>
  );
}

// Section heading: eyebrow + H2 + optional dek (spec §2 pattern)
export function SectionHeading({
  eyebrow,
  title,
  dek,
  align = "left",
  className = "",
}: {
  eyebrow: string;
  title: string;
  dek?: string;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div
      className={`flex flex-col gap-6 ${
        align === "center" ? "items-center text-center" : ""
      } ${className}`}
    >
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="max-w-3xl text-[clamp(2rem,4vw,3.5rem)] font-bold leading-[1.05] tracking-[-0.02em] text-ink">
        {title}
      </h2>
      {dek && (
        <p className="max-w-[68ch] text-lg leading-relaxed text-ink-2">{dek}</p>
      )}
    </div>
  );
}

// C4 — Stat chip (spec §3)
export function StatChip({
  value,
  label,
  accent = false,
}: {
  value: string;
  label: string;
  accent?: boolean;
}) {
  return (
    <div className="flex flex-col gap-2">
      <span
        className={`font-mono text-[clamp(2rem,4vw,3.5rem)] leading-none tabular ${
          accent ? "text-accent" : "text-ink"
        }`}
      >
        {value}
      </span>
      <span className="flex items-center gap-2">
        <span className="h-2.5 w-px bg-accent" aria-hidden />
        <span className="mono-label text-ink-3">{label}</span>
      </span>
    </div>
  );
}
