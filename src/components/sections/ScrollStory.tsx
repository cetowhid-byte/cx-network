"use client";

// Scroll story — pinned three-step narrative (ref images 4–6):
// 01/03 · DISCOVER → 02/03 · EXPOSURE → 03/03 · CONTAIN.
// Left: crossfading copy + progress rail. Right: node-flow SVG and
// terminal card per step. All accents in logo azure (#00A6FF family).
import { useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import type { MotionValue } from "framer-motion";

type Step = {
  index: string;
  label: string;
  headline: string;
  body: string;
  bullets: string[];
  terminal: Array<{ tone: "cmd" | "ok" | "warn"; text: string }>;
};

const STEPS: Step[] = [
  {
    index: "01/03",
    label: "DISCOVER",
    headline: "See everything, everywhere.",
    body: "Continuous discovery maps every asset, identity, and workload across your estate — 27 regions, one live inventory, no blind spots.",
    bullets: [
      "Agentless cloud & endpoint sweep",
      "Shadow-IT and unknown asset catch",
      "Live inventory in under an hour",
    ],
    terminal: [
      { tone: "cmd", text: "cx discover --all-regions" },
      { tone: "ok", text: "✓ 4,182 assets indexed · 27 regions" },
      { tone: "ok", text: "✓ 0 unknown endpoints" },
    ],
  },
  {
    index: "02/03",
    label: "EXPOSURE",
    headline: "Rank what can actually hurt you.",
    body: "Correlated exposure analysis finds the paths an attacker would take to your crown jewels — then scores them continuously, in real time.",
    bullets: [
      "Attack-path correlation end-to-end",
      "Crown-jewel prioritization",
      "Continuous re-scoring as you change",
    ],
    terminal: [
      { tone: "cmd", text: "cx exposure --correlate" },
      { tone: "warn", text: "△ 3 critical paths → crown jewels" },
      { tone: "ok", text: "✓ exposure score 72 → 41" },
    ],
  },
  {
    index: "03/03",
    label: "CONTAIN",
    headline: "Shut it down in seconds.",
    body: "When an attack starts, automated containment isolates the blast radius while our analysts run the hunt — around the clock, in every time zone.",
    bullets: [
      "Sub-minute isolation, zero downtime",
      "Human-verified containment decisions",
      "24/7 global SOC handoff",
    ],
    terminal: [
      { tone: "cmd", text: "cx contain --auto --verify" },
      { tone: "ok", text: "✓ host isolated in 42s" },
      { tone: "ok", text: "✓ downtime: 0 · hunt engaged" },
    ],
  },
];

const AZURE = "#00A6FF";
const DIM = "rgba(0,166,255,0.28)";

/* ── Node-flow diagrams (one per step) ─────────────────────── */

function flowText(
  x: number,
  y: number,
  s: string,
  anchor: "start" | "middle" | "end" = "middle"
) {
  return (
    <text
      x={x}
      y={y}
      textAnchor={anchor}
      fontSize={10}
      letterSpacing="0.1em"
      fill="#8FA3BE"
      fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
    >
      {s}
    </text>
  );
}

function nodeBox(x: number, y: number, w: number, h: number, bright: boolean) {
  return (
    <rect
      x={x}
      y={y}
      width={w}
      height={h}
      rx={8}
      fill={bright ? "rgba(0,166,255,0.12)" : "rgba(5,7,14,0.9)"}
      stroke={bright ? AZURE : DIM}
      strokeWidth={bright ? 1.6 : 1}
    />
  );
}

function DiscoverFlow() {
  const sources = [
    ["ENDPOINTS", 24],
    ["CLOUD", 116],
    ["IDENTITY", 208],
  ] as const;
  return (
    <svg viewBox="0 0 520 280" className="w-full" role="img" aria-label="Discovery sweep: endpoints, cloud, and identity feeding the SOC core">
      {sources.map(([name, y]) => (
        <g key={name}>
          {nodeBox(20, y, 130, 48, false)}
          {flowText(85, y + 28, name)}
          <path
            d={`M150 ${y + 24} C 230 ${y + 24}, 250 140, 330 140`}
            fill="none"
            stroke={AZURE}
            strokeWidth={1.4}
            strokeDasharray="6 10"
            className="dash-flow"
            opacity={0.85}
          />
        </g>
      ))}
      {nodeBox(330, 108, 160, 64, true)}
      {flowText(410, 136, "SOC CORE")}
      {flowText(410, 154, "SWEEPING", "middle")}
      <circle cx={410} cy={136} r={44} fill="none" stroke={AZURE} strokeWidth={1} opacity={0.35} strokeDasharray="4 8" className="dash-flow" />
      {flowText(260, 264, "AGENTLESS DISCOVERY · 27 REGIONS")}
    </svg>
  );
}

function ExposureFlow() {
  const findings = [
    ["PATH A", 40, false],
    ["PATH B", 130, true],
    ["PATH C", 220, false],
  ] as const;
  return (
    <svg viewBox="0 0 520 280" className="w-full" role="img" aria-label="Exposure map: correlated attack paths ranked by risk">
      {nodeBox(20, 108, 150, 64, true)}
      {flowText(95, 136, "ATTACK GRAPH")}
      {flowText(95, 154, "CORRELATED", "middle")}
      {findings.map(([name, y, hot]) => (
        <g key={name}>
          <path
            d={`M170 140 C 240 140, 250 ${y + 24}, 330 ${y + 24}`}
            fill="none"
            stroke={hot ? "#CFEBFF" : AZURE}
            strokeWidth={hot ? 2 : 1.2}
            strokeDasharray={hot ? undefined : "6 10"}
            className={hot ? undefined : "dash-flow"}
            opacity={hot ? 1 : 0.55}
          />
          {nodeBox(330, y, 170, 48, hot)}
          {flowText(415, y + 22, name)}
          {flowText(415, y + 37, hot ? "CRITICAL" : "SCORED", "middle")}
          {hot && (
            <circle cx={344} cy={y + 24} r={4} fill="#CFEBFF" className="blink" />
          )}
        </g>
      ))}
      {flowText(260, 264, "CONTINUOUS RE-SCORING")}
    </svg>
  );
}

function ContainFlow() {
  return (
    <svg viewBox="0 0 520 280" className="w-full" role="img" aria-label="Containment: telemetry contained behind a formed shield">
      {nodeBox(20, 108, 140, 64, false)}
      {flowText(90, 136, "THREAT")}
      {flowText(90, 154, "DETECTED", "middle")}
      <path
        d="M160 140 C 230 140, 250 140, 300 140"
        fill="none"
        stroke={AZURE}
        strokeWidth={1.6}
        strokeDasharray="6 10"
        className="dash-flow"
      />
      {nodeBox(300, 108, 140, 64, true)}
      {flowText(370, 136, "ISOLATED")}
      {flowText(370, 154, "IN 42s", "middle")}
      {/* containment shield outline */}
      <path
        d="M458 96 L510 96 L510 136 C 510 162, 492 176, 484 186 C 476 176, 458 162, 458 136 Z"
        fill="rgba(0,166,255,0.1)"
        stroke={AZURE}
        strokeWidth={1.8}
        className="dash-draw"
      />
      {flowText(260, 246, "BLAST RADIUS: CONTAINED")}
    </svg>
  );
}

const FLOWS = [DiscoverFlow, ExposureFlow, ContainFlow];

/* Crossfade windows per step: input ranges → opacity / y offsets.
   Bands are separated by a short gap so two headings are never
   visible at the same time (old exits up, new enters from below). */
const WINDOWS: Array<{ input: number[]; opacity: number[]; y: number[] }> = [
  { input: [0, 0.3, 0.35], opacity: [1, 1, 0], y: [0, 0, -40] },
  { input: [0.37, 0.42, 0.62, 0.67], opacity: [0, 1, 1, 0], y: [40, 0, 0, -40] },
  { input: [0.69, 0.74, 1], opacity: [0, 1, 1], y: [40, 0, 0] },
];

/* ── Terminal card ──────────────────────────────────────────── */

function Terminal({ lines, stepKey }: { lines: Step["terminal"]; stepKey: number }) {
  const tone = {
    cmd: "text-ink",
    ok: "text-accent",
    warn: "text-[#CFEBFF]",
  } as const;
  return (
    <div className="overflow-hidden rounded-xl border border-hairline bg-[rgba(5,7,14,0.88)] backdrop-blur-sm">
      <div className="flex items-center gap-2 border-b border-hairline px-4 py-2.5">
        <span className="size-2 rounded-full bg-[rgba(0,166,255,0.7)]" />
        <span className="size-2 rounded-full bg-hairline" />
        <span className="size-2 rounded-full bg-hairline" />
        <span className="mono-label ml-2 text-ink-3">
          cx-shield — ops@soc
        </span>
      </div>
      <div key={stepKey} className="flex flex-col gap-2 px-4 py-4">
        {lines.map((l, i) => (
          <p
            key={l.text}
            className={`fade-up font-mono text-[13px] leading-relaxed ${tone[l.tone]}`}
            style={{ animationDelay: `${0.12 + i * 0.14}s` }}
          >
            {l.tone === "cmd" && (
              <span className="mr-2 text-accent">›</span>
            )}
            {l.text}
          </p>
        ))}
        <p
          className="fade-up font-mono text-[13px] text-accent"
          style={{ animationDelay: `${0.12 + lines.length * 0.14}s` }}
        >
          <span className="inline-block size-3.5 translate-y-0.5 bg-accent/70 blink" />
        </p>
      </div>
    </div>
  );
}

/* ── Section ────────────────────────────────────────────────── */

function StepCopy({
  step,
  progress,
  index,
}: {
  step: Step;
  progress: MotionValue<number>;
  index: number;
}) {
  const ranges = WINDOWS[index];
  const opacity = useTransform(progress, ranges.input, ranges.opacity);
  const y = useTransform(progress, ranges.input, ranges.y);

  return (
    <motion.div
      style={{ opacity, y }}
      className="absolute inset-0 flex flex-col justify-center gap-5"
    >
      <span className="mono-label text-accent">
        {step.index} · {step.label}
      </span>
      <h3 className="max-w-[14ch] text-[clamp(1.9rem,4vw,3.25rem)] font-bold uppercase leading-[1.04] tracking-[-0.03em] text-ink">
        {step.headline}
      </h3>
      <p className="max-w-[46ch] text-base leading-relaxed text-ink-2 sm:text-lg">
        {step.body}
      </p>
      <ul className="flex flex-col gap-2.5">
        {step.bullets.map((b) => (
          <li key={b} className="flex items-start gap-3 text-sm text-ink-2">
            <span
              className="mt-1.5 size-1.5 shrink-0 rounded-full bg-accent"
              aria-hidden
            />
            {b}
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

function StepVisual({
  step,
  progress,
  index,
}: {
  step: Step;
  progress: MotionValue<number>;
  index: number;
}) {
  const ranges = WINDOWS[index];
  const opacity = useTransform(progress, ranges.input, ranges.opacity);
  const y = useTransform(progress, ranges.input, ranges.y);
  const Flow = FLOWS[index];

  return (
    <motion.div
      style={{ opacity, y }}
      className="absolute inset-0 flex flex-col justify-center gap-5"
    >
      <div className="rounded-xl border border-hairline bg-[rgba(5,7,14,0.6)] p-4 backdrop-blur-sm sm:p-5">
        <Flow />
      </div>
      <Terminal lines={step.terminal} stepKey={index} />
    </motion.div>
  );
}

export function ScrollStory() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const i = v < 0.36 ? 0 : v < 0.68 ? 1 : 2;
    setActive((prev) => (prev === i ? prev : i));
  });

  return (
    <section
      ref={sectionRef}
      aria-label="How the CX Network team defends against attacks"
      className={`relative border-y border-hairline bg-[rgba(8,11,20,0.6)] ${
        reduce ? "h-auto" : "h-[340vh]"
      }`}
    >
      <div
        className={`${
          reduce ? "static h-auto py-16" : "sticky top-0 h-[100dvh] py-10"
        } flex flex-col justify-center overflow-hidden lg:py-24`}
      >
        <div className="mx-auto grid w-full max-w-[1280px] grid-cols-1 gap-10 px-[clamp(1.25rem,5vw,4rem)] lg:grid-cols-12 lg:gap-14">
          {/* Left: progress rail + crossfading copy */}
          <div className="lg:col-span-6">
            <div className="mb-8 flex items-center gap-4">
              <span className="mono-label text-accent">
                [ HOW THE TEAM DEFENDS ]
              </span>
              <span className="h-px flex-1 bg-hairline" aria-hidden />
            </div>

            <div className="mb-8 flex gap-6" aria-hidden>
              {STEPS.map((s, i) => (
                <span
                  key={s.label}
                  className={`mono-label transition-colors duration-300 ${
                    i === active ? "text-accent" : "text-ink-3"
                  }`}
                >
                  {s.index} · {s.label}
                </span>
              ))}
            </div>

            <div className="relative h-[clamp(300px,38vh,430px)] lg:h-[clamp(340px,44vh,430px)]">
              {STEPS.map((s, i) => (
                <StepCopy
                  key={s.label}
                  step={s}
                  progress={scrollYProgress}
                  index={i}
                />
              ))}
            </div>

            {/* Mobile: terminal card only (SVG flow is desktop-only) */}
            <div className="mt-6 lg:hidden">
              <Terminal lines={STEPS[active].terminal} stepKey={active} />
            </div>

            {/* Scroll rail */}
            <div className="mt-6 h-px w-full bg-hairline" aria-hidden>
              <motion.div
                className="h-px origin-left bg-accent"
                style={{ scaleX: scrollYProgress }}
              />
            </div>
          </div>

          {/* Right: node-flow + terminal per step */}
          <div className="relative hidden lg:col-span-6 lg:block">
            <div className="relative h-[clamp(430px,54vh,540px)]">
              {STEPS.map((s, i) => (
                <StepVisual
                  key={s.label}
                  step={s}
                  progress={scrollYProgress}
                  index={i}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
