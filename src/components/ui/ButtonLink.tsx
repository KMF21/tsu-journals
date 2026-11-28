import Link from "next/link";
import type { ComponentProps } from "react";

type Variant = "solid" | "outline" | "outline-light" | "solid-light" | "accent" | "accent-outline";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full px-7 py-3 text-[0.95rem] font-semibold transition duration-200 focus-visible:outline-offset-4";

const variants: Record<Variant, string> = {
  solid: "bg-primary text-white shadow-(--shadow-soft) hover:bg-primary-dark hover:-translate-y-0.5",
  outline: "border-2 border-primary text-primary hover:bg-primary hover:text-white",
  "outline-light": "border border-white/50 text-white hover:bg-white hover:text-primary",
  "solid-light": "bg-white text-primary hover:bg-gold hover:text-ink",
  accent: "bg-accent text-accent-fg shadow-(--shadow-soft) hover:bg-accent-strong hover:-translate-y-0.5",
  "accent-outline": "border-2 border-accent text-accent hover:bg-accent hover:text-accent-fg",
};

export function ButtonLink({
  variant = "solid",
  className = "",
  ...props
}: ComponentProps<typeof Link> & { variant?: Variant }) {
  return <Link className={`${base} ${variants[variant]} ${className}`} {...props} />;
}
