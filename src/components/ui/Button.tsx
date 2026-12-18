import Link from "next/link";
import type { ReactNode } from "react";

// C1 — Buttons (spec §3)
const base =
  "inline-flex items-center justify-center gap-2 rounded-full text-sm font-semibold transition-[transform,box-shadow,background-color,border-color,color] duration-200 active:scale-[0.98] disabled:opacity-60";

const variants = {
  primary:
    "bg-accent text-deep hover:bg-accent-dim hover:shadow-[0_0_24px_rgba(0,166,255,0.35)]",
  ghost:
    "border border-hairline text-ink hover:border-accent hover:text-accent bg-transparent",
} as const;

type Common = {
  children: ReactNode;
  variant?: keyof typeof variants;
  className?: string;
};

export function Button({
  children,
  variant = "primary",
  className = "",
  type = "button",
  disabled,
  onClick,
}: Common & {
  type?: "button" | "submit";
  disabled?: boolean;
  onClick?: () => void;
}) {
  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`${base} ${variants[variant]} ${className} px-7 py-3.5`}
    >
      {children}
    </button>
  );
}

export function ButtonLink({
  children,
  href,
  variant = "primary",
  className = "",
}: Common & { href: string }) {
  return (
    <Link
      href={href}
      className={`${base} ${variants[variant]} ${className} px-7 py-3.5`}
    >
      {children}
    </Link>
  );
}
