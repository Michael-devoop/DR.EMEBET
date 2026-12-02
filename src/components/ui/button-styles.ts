import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary";

const base =
  "inline-flex min-h-11 items-center justify-center rounded-full px-6 text-base font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-60";

const variants: Record<Variant, string> = {
  primary: "bg-primary text-white hover:bg-primary-strong",
  secondary: "border-2 border-ink text-ink hover:bg-ink hover:text-white",
};

/** Shared styles so <button> and <Link> look alike but keep their semantics. */
export function buttonStyles(variant: Variant = "primary", className?: string) {
  return cn(base, variants[variant], className);
}
