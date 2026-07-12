import type { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "danger" | "ghost";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  children: ReactNode;
};

const variantClassName: Record<ButtonVariant, string> = {
  primary:
    "bg-action text-white hover:bg-action-hover focus-visible:ring-action",
  secondary:
    "border border-primary bg-surface text-text hover:bg-surface-hover focus-visible:ring-primary",
  danger:
    "bg-error text-white hover:bg-error-hover focus-visible:ring-error",
  ghost:
    "bg-transparent text-text-secondary hover:bg-surface-hover hover:text-text focus-visible:ring-primary",
};

export function Button({
  variant = "primary",
  className = "",
  type = "button",
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={[
        "inline-flex items-center justify-center rounded-[var(--radius-md)] px-4 py-2 text-sm font-medium transition-colors duration-150",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
        "disabled:cursor-not-allowed disabled:opacity-50",
        variantClassName[variant],
        className,
      ].join(" ")}
      {...props}
    >
      {children}
    </button>
  );
}
