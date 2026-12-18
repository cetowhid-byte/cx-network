"use client";

// Reactor Shield — scroll-driven particle animation: a rotating particle
// sphere morphs into a particle shield (logo X-shield silhouette), with the
// brand mark materializing at the core as the morph completes. Logo azure
// throughout; reduced-motion renders the finished shield statically.
import { useEffect, useRef } from "react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";

type Pt = {
  x: number; // sphere offset (centered)
  y: number;
  z: number;
  tx: number; // shield target (absolute)
  ty: number;
  delay: number; // morph stagger 0..1
  seed: number;
};

const TAU = Math.PI * 2;

export function ReactorShield() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const readoutRef = useRef<HTMLSpanElement>(null);
  const progress = useRef(0);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    progress.current = v;
  });
  const markOpacity = useTransform(scrollYProgress, [0.78, 0.96], [0, 1]);
  const markScale = useTransform(scrollYProgress, [0.78, 0.96], [0.86, 1]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    let running = true;
    let w = 0;
    let h = 0;
    let cx = 0;
    let cy = 0;
    let R = 0;
    let pts: Pt[] = [];
    let shieldPath: Path2D | null = null;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const build = () => {
      const rect = canvas.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      if (w === 0 || h === 0) {
        raf = requestAnimationFrame(build);
        return;
      }
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      cx = w / 2;
      cy = h * 0.54;
      R = Math.min(w < 640 ? w * 0.34 : w * 0.24, h * 0.3);

      // Shield silhouette (centered on cx/cy)
      const sw = Math.min(R * 2.7, w * 0.5, 440);
      const sh = sw * 1.16;
      const x0 = cx - sw / 2;
      const x1 = cx + sw / 2;
      const y0 = cy - sh / 2;
      const y1 = cy + sh / 2;
      const p = new Path2D();
      p.moveTo(x0, y0);
      p.lineTo(x1, y0);
      p.lineTo(x1, y0 + sh * 0.42);
      p.bezierCurveTo(x1, y0 + sh * 0.74, cx + sw * 0.27, y1 - sh * 0.05, cx, y1);
      p.bezierCurveTo(cx - sw * 0.27, y1 - sh * 0.05, x0, y0 + sh * 0.74, x0, y0 + sh * 0.42);
      p.closePath();
      shieldPath = p;

      const n = Math.max(
        420,
        Math.min(w < 640 ? 720 : 1300, Math.floor(w * 1.05))
      );

      // Rejection-sample points inside the shield
      const targets: Array<[number, number]> = [];
      let guard = 0;
      while (targets.length < n && guard < n * 80) {
        guard++;
        const x = x0 + Math.random() * sw;
        const y = y0 + Math.random() * sh;
        if (ctx.isPointInPath(p, x, y)) targets.push([x, y]);
      }
      while (targets.length < n) {
        // fallback: outline points so the array is always full
        targets.push([x0 + Math.random() * sw, y0 + Math.random() * sh]);
      }

      // Fibonacci sphere
      const golden = Math.PI * (3 - Math.sqrt(5));
      pts = Array.from({ length: n }, (_, i) => {
        const t = n === 1 ? 0 : i / (n - 1);
        const sy = (1 - t * 2) * R;
        const rr = Math.sqrt(Math.max(0, R * R - sy * sy));
        const th = golden * i;
        const [tx, ty] = targets[i];
        return {
          x: Math.cos(th) * rr,
          y: sy,
          z: Math.sin(th) * rr,
          tx,
          ty,
          delay: t,
          seed: Math.random(),
        };
      });
    };

    const draw = (time: number) => {
      ctx.clearRect(0, 0, w, h);
      const p = reduce ? 1 : Math.min(1, Math.max(0, progress.current));
      const rot = reduce ? 0.65 : time * 0.00018;

      // Reactor core glow
      const gg = ctx.createRadialGradient(cx, cy, 0, cx, cy, R * 2.2);
      const pulse = reduce ? 0.12 : 0.11 + 0.045 * Math.sin(time * 0.0012);
      gg.addColorStop(0, `rgba(0,166,255,${pulse})`);
      gg.addColorStop(1, "rgba(0,166,255,0)");
      ctx.fillStyle = gg;
      ctx.fillRect(0, 0, w, h);

      const cos = Math.cos(rot);
      const sin = Math.sin(rot);
      const shimmer = reduce ? 0 : 2.2 * p;

      for (let i = 0; i < pts.length; i++) {
        const pt = pts[i];

        // Rotated, perspective-scaled sphere position
        const rx = pt.x * cos - pt.z * sin;
        const rz = pt.x * sin + pt.z * cos;
        const depth = (rz + R) / (2 * R); // 0 back → 1 front
        const persp = 0.8 + depth * 0.38;
        const sx = cx + rx * persp;
        const sy = cy + pt.y * persp;

        // Staggered morph with smoothstep easing
        let m = (p - pt.delay * 0.4) / 0.6;
        m = m < 0 ? 0 : m > 1 ? 1 : m;
        m = m * m * (3 - 2 * m);

        const tx =
          pt.tx + (reduce ? 0 : Math.sin(time * 0.0013 + pt.seed * TAU) * shimmer);
        const ty =
          pt.ty + (reduce ? 0 : Math.cos(time * 0.0016 + pt.seed * TAU) * shimmer);

        const x = sx + (tx - sx) * m;
        const y = sy + (ty - sy) * m;
        const d = depth * (1 - m) + 0.72 * m;
        const alpha = 0.2 + d * 0.72;
        const r = (1.05 + d * 1.15) * (w < 640 ? 0.85 : 1);

        ctx.fillStyle =
          pt.seed > 0.94
            ? `rgba(205,238,255,${alpha})`
            : `rgba(0,166,255,${alpha})`;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, TAU);
        ctx.fill();
      }

      // Shield outline ignites as the morph completes
      if (shieldPath && p > 0.45) {
        const a = Math.min(1, (p - 0.45) / 0.4) * 0.6;
        ctx.save();
        ctx.strokeStyle = `rgba(0,166,255,${a})`;
        ctx.lineWidth = 1.5;
        ctx.shadowColor = "rgba(0,166,255,0.9)";
        ctx.shadowBlur = 14;
        ctx.stroke(shieldPath);
        ctx.restore();
      }

      if (readoutRef.current) {
        const pct = Math.round(p * 100);
        readoutRef.current.textContent = `MORPH ${String(pct).padStart(3, "0")}%`;
      }

      if (running && !reduce) raf = requestAnimationFrame(draw);
    };

    const onVis = () => {
      running = !document.hidden;
      if (running && !reduce) raf = requestAnimationFrame(draw);
      else cancelAnimationFrame(raf);
    };

    build();
    draw(0);
    window.addEventListener("resize", build);
    document.addEventListener("visibilitychange", onVis);
    return () => {
      running = false;
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", build);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [reduce]);

  return (
    <section
      ref={sectionRef}
      aria-label="Reactor Shield — how protection forms"
      className={`relative ${reduce ? "h-[100dvh]" : "h-[260vh]"}`}
    >
      <div className="sticky top-0 flex h-[100dvh] flex-col items-center justify-between overflow-hidden pt-28 pb-8">
        <canvas
          ref={canvasRef}
          className="absolute inset-0 size-full"
          aria-hidden
        />

        {/* Brand mark materializing at the shield core */}
        <motion.img
          src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/logo-mark.png`}
          alt=""
          aria-hidden
          style={{ opacity: markOpacity, scale: markScale }}
          className="pointer-events-none absolute left-1/2 top-[54%] w-[min(26vw,150px)] -translate-x-1/2 -translate-y-1/2"
        />

        <header className="relative z-10 mx-auto max-w-[1280px] px-[clamp(1.25rem,5vw,4rem)] text-center [text-shadow:0_2px_18px_rgba(5,7,14,0.95),0_0_44px_rgba(5,7,14,0.8)]">
          <span className="mono-label text-accent">
            [ REACTOR SHIELD — LIVE FORMATION ]
          </span>
          <h2 className="mx-auto mt-4 max-w-[18ch] text-[clamp(2rem,4.5vw,3.75rem)] font-bold uppercase leading-[1.02] tracking-[-0.03em] text-ink">
            From every signal, a shield
          </h2>
          <p className="mx-auto mt-4 max-w-[560px] text-base leading-relaxed text-ink-2 sm:text-lg">
            Telemetry streams in from endpoints, clouds, and identities across
            27 regions — and condenses into one defensive perimeter around your
            business.
          </p>
        </header>

        <footer className="relative z-10 mx-auto flex w-full max-w-[1280px] items-center justify-between gap-4 px-[clamp(1.25rem,5vw,4rem)]">
          <span ref={readoutRef} className="mono-label text-accent">
            MORPH 000%
          </span>
          <span className="mono-label hidden text-ink-3 sm:inline">
            SPHERE → SHIELD · SCROLL TO FORM
          </span>
        </footer>
      </div>
    </section>
  );
}
