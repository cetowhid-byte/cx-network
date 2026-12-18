// CX Network brand marks — built from the official logo assets.
// LogoMark: the X/shield emblem (nav, footer). LogoHero: the full metallic
// wordmark with orbit + "Connected beyond limits" tagline (hero centerpiece).
import Image from "next/image";

const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function LogoMark({
  size = 30,
  className = "",
  glow = false,
}: {
  size?: number;
  className?: string;
  glow?: boolean;
}) {
  return (
    <Image
      src={`${BASE}/logo-mark.png`}
      alt=""
      aria-hidden
      width={size}
      height={size}
      unoptimized
      className={`shrink-0 rounded-[6px] ${glow ? "logo-glow" : ""} ${className}`}
      style={{ width: size, height: size }}
    />
  );
}

/** Nav / footer lockup: emblem + wordmark with a traveling metallic shine. */
export function LogoWordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`flex items-center gap-2.5 ${className}`}>
      <LogoMark size={30} glow />
      <span className="shine-text font-display text-[1.05rem] font-bold uppercase leading-none tracking-[0.08em]">
        CX Network
      </span>
    </span>
  );
}

/** Hero centerpiece: the full logo with breathing glow + periodic light sweep. */
export function LogoHero({ className = "" }: { className?: string }) {
  return (
    <div className={`logo-sweep logo-glow relative isolate ${className}`}>
      <Image
        src={`${BASE}/logo-full.png`}
        alt="CX Network — Connected beyond limits"
        width={1774}
        height={887}
        unoptimized
        priority
        className="h-auto w-full"
        style={{ mixBlendMode: "screen" }}
      />
    </div>
  );
}
