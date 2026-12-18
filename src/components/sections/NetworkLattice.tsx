"use client";

// Hero network lattice (spec §1.5, M3): drifting nodes, hairline edges,
// cyan pulses traveling along paths. Respects reduced motion; pauses when tab hidden.
import { useEffect, useRef, useState } from "react";

type Node = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
};
type Edge = { a: number; b: number };
type Pulse = { edge: number; t: number; speed: number };

export function NetworkLattice() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [fine, setFine] = useState(false);

  useEffect(() => {
    setFine(
      window.matchMedia("(hover: hover) and (pointer: fine)").matches
    );
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let running = true;
    let nodes: Node[] = [];
    let edges: Edge[] = [];
    let pulses: Pulse[] = [];
    let w = 0;
    let h = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const build = () => {
      const rect = canvas.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      // Canvas may be display:none on first pass (pointer check not settled yet) — retry next frame.
      if (w === 0 || h === 0) {
        raf = requestAnimationFrame(build);
        return;
      }
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.max(18, Math.min(46, Math.floor((w * h) / 26000)));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.12,
        vy: (Math.random() - 0.5) * 0.12,
        r: Math.random() < 0.18 ? 3 : 1.6,
      }));

      edges = [];
      const maxDist = Math.min(190, w * 0.24);
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const d = Math.hypot(nodes[i].x - nodes[j].x, nodes[i].y - nodes[j].y);
          if (d < maxDist) edges.push({ a: i, b: j });
        }
      }

      pulses = edges
        .filter(() => Math.random() < 0.22)
        .map((edge) => ({
          edge: edges.indexOf(edge),
          t: Math.random(),
          speed: 0.003 + Math.random() * 0.005,
        }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);

      // drift
      if (!reduce) {
        for (const n of nodes) {
          n.x += n.vx;
          n.y += n.vy;
          if (n.x < 0 || n.x > w) n.vx *= -1;
          if (n.y < 0 || n.y > h) n.vy *= -1;
        }
      }

      // edges — hairline, distance-faded
      const maxDist = Math.min(190, w * 0.24);
      ctx.lineWidth = 1;
      for (const e of edges) {
        const a = nodes[e.a];
        const b = nodes[e.b];
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d > maxDist) continue;
        const alpha = (1 - d / maxDist) * 0.28;
        ctx.strokeStyle = `rgba(0,166,255, ${alpha})`;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }

      // nodes
      for (const n of nodes) {
        ctx.fillStyle =
          n.r > 2 ? "rgba(0,166,255, 0.9)" : "rgba(148, 163, 184, 0.55)";
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // pulses traveling along edges
      if (!reduce) {
        for (const p of pulses) {
          const e = edges[p.edge];
          if (!e) continue;
          p.t += p.speed;
          if (p.t > 1) p.t = 0;
          const a = nodes[e.a];
          const b = nodes[e.b];
          const x = a.x + (b.x - a.x) * p.t;
          const y = a.y + (b.y - a.y) * p.t;
          const g = ctx.createRadialGradient(x, y, 0, x, y, 14);
          g.addColorStop(0, "rgba(0,166,255, 0.9)");
          g.addColorStop(1, "rgba(0,166,255, 0)");
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(x, y, 14, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = "#00A6FF";
          ctx.beginPath();
          ctx.arc(x, y, 2, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      if (running && !reduce) raf = requestAnimationFrame(draw);
    };

    const onVis = () => {
      running = !document.hidden;
      if (running && !reduce) raf = requestAnimationFrame(draw);
      else cancelAnimationFrame(raf);
    };

    build();
    draw();
    window.addEventListener("resize", build);
    document.addEventListener("visibilitychange", onVis);
    return () => {
      running = false;
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", build);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  // Canvas only on fine-pointer, motion-safe devices; CSS glow otherwise.
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden>
      <div className="glow-radial breathe absolute inset-0" />
      <canvas
        ref={canvasRef}
        className="absolute inset-0 size-full opacity-80"
        style={{ display: fine ? "block" : "none" }}
      />
      <div
        className="absolute inset-0 md:hidden"
        style={{
          backgroundImage:
            "radial-gradient(rgba(0,166,255,0.25) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
          maskImage:
            "radial-gradient(ellipse at 70% 40%, black, transparent 75%)",
          WebkitMaskImage:
            "radial-gradient(ellipse at 70% 40%, black, transparent 75%)",
        }}
      />
    </div>
  );
}
