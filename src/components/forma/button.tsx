import type { ComponentProps } from "react";

type Variant = "primary" | "secondary" | "inverse";

const styles: Record<Variant, string> = {
  primary: "bg-ink text-bg hover:bg-ink/90",
  secondary: "border border-ink bg-transparent text-ink hover:bg-ink hover:text-bg",
  inverse: "border border-bg/40 text-bg hover:bg-bg hover:text-ink",
};

const base =
  "press inline-flex min-h-12 items-center justify-center px-5 text-center text-sm font-medium tracking-wide";

export function Button({
  variant = "primary",
  className = "",
  ...props
}: ComponentProps<"button"> & { variant?: Variant }) {
  return <button className={`${base} ${styles[variant]} ${className}`} {...props} />;
}

export function ButtonLink({
  variant = "primary",
  className = "",
  ...props
}: ComponentProps<"a"> & { variant?: Variant }) {
  return <a className={`${base} ${styles[variant]} ${className}`} {...props} />;
}
