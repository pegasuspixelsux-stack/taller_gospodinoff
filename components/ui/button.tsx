import type { MouseEventHandler, ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "outline" | "outline-light";

const VARIANT_STYLES: Record<ButtonVariant, string> = {
  primary: "bg-steel text-white hover:bg-steel-dark",
  secondary: "bg-ink text-white hover:bg-charcoal",
  outline: "border border-ink text-ink hover:bg-ink hover:text-white",
  "outline-light": "border border-white text-white hover:bg-white hover:text-ink",
};

const BASE_STYLES =
  "inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold tracking-wide transition-colors duration-200";

type ButtonProps = {
  variant?: ButtonVariant;
  href?: string;
  onClick?: MouseEventHandler<HTMLAnchorElement | HTMLButtonElement>;
  className?: string;
  children: ReactNode;
};

export function Button({
  variant = "primary",
  href,
  onClick,
  className = "",
  children,
}: ButtonProps) {
  const classes = [BASE_STYLES, VARIANT_STYLES[variant], className]
    .filter(Boolean)
    .join(" ");

  if (href) {
    return (
      <a href={href} className={classes} onClick={onClick}>
        {children}
      </a>
    );
  }

  return (
    <button type="button" className={classes} onClick={onClick}>
      {children}
    </button>
  );
}
