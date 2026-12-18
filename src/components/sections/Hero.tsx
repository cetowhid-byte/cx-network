"use client";

// Hero (spec §2, PAGE 1 — 1.1) — animated logo centerpiece, brand slogan
// "Connect beyond limits", worldwide-services copy, status ticker.
import { motion, useReducedMotion } from "framer-motion";
import { NetworkLattice } from "./NetworkLattice";
import { SplitWords } from "@/components/motion/SplitWords";
import { ButtonLink } from "@/components/ui/Button";
import { LogoHero } from "@/components/ui/Logo";

const EASE = [0.16, 1, 0.3, 1] as const;

export function Hero() {
  const reduce = useReducedMotion();
  const rise = (delay: number) => ({
    initial: reduce ? { opacity: 1 } : { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, delay, ease: EASE },
  });

  return (
    <section className="relative flex min-h-[100dvh] flex-col items-center justify-center overflow-hidden pt-24">
      <NetworkLattice />

      <div className="relative mx-auto flex w-full max-w-[1280px] flex-col items-center gap-8 px-[clamp(1.25rem,5vw,4rem)] pb-24 text-center">
        <motion.div {...rise(0.1)}>
          <span className="mono-label text-accent">
            [ CX NETWORK — MANAGED SECURITY OPERATIONS · WORLDWIDE ]
          </span>
        </motion.div>

        {/* Animated logo (breathing glow + periodic light sweep) */}
        <motion.div
          initial={reduce ? { opacity: 1 } : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2, ease: EASE }}
          className="w-full max-w-[min(88vw,680px)]"
        >
          <LogoHero />
        </motion.div>

        <SplitWords
          as="h1"
          text="Connect beyond limits"
          delay={0.55}
          className="text-[clamp(2.4rem,6vw,5rem)] font-bold uppercase leading-[1.02] tracking-[-0.03em] text-ink"
        />

        <motion.p
          {...rise(1.0)}
          className="max-w-[600px] text-lg leading-relaxed text-ink-2"
        >
          From Singapore to San Francisco, CX Network delivers 24/7 threat
          detection, zero-trust architecture, and compliance-ready security
          operations — wherever your teams, clouds, and endpoints live.
        </motion.p>

        <motion.div {...rise(1.15)} className="flex flex-wrap justify-center gap-4">
          <ButtonLink href="/contact">Request a Quote</ButtonLink>
          <ButtonLink href="/services" variant="ghost">
            Explore Services
          </ButtonLink>
        </motion.div>
      </div>

      {/* Status ticker (spec §1.1) */}
      <motion.div
        {...rise(1.35)}
        className="absolute inset-x-0 bottom-0 border-t border-hairline bg-[rgba(5,7,14,0.6)] backdrop-blur-sm"
      >
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center gap-x-8 gap-y-2 px-[clamp(1.25rem,5vw,4rem)] py-3.5">
          {[
            "SOC ONLINE",
            "12,847 EVENTS/S",
            "LAST BREACH: NONE",
            "UPTIME 99.99%",
            "27 REGIONS COVERED",
          ].map((item, i) => (
            <span
              key={item}
              className="mono-label flex items-center gap-2 text-ink-3"
            >
              {i === 0 && (
                <span
                  className="size-1.5 rounded-full bg-accent blink"
                  aria-hidden
                />
              )}
              {item}
            </span>
          ))}
          <span className="mono-label ml-auto hidden text-ink-3 lg:inline">
            47.6062° N / 122.3321° W
          </span>
        </div>
      </motion.div>
    </section>
  );
}
