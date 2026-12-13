export type ButtonVariant = "primary" | "secondary" | "ghost";

export function buttonClass(variant: ButtonVariant = "primary"): string {
  const base =
    "inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 text-sm font-semibold leading-snug transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-50";
  const variants: Record<ButtonVariant, string> = {
    primary: "bg-brand text-on-brand hover:bg-brand-strong",
    secondary: "border border-line bg-surface text-ink hover:border-brand",
    ghost: "text-ink hover:bg-brand-soft",
  };
  return `${base} ${variants[variant]}`;
}
