import type { HTMLAttributes, ReactNode } from "react";

export type BadgeVariant = "primary" | "accent" | "neutral" | "navy";

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  children: ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

const variantClasses: Record<BadgeVariant, string> = {
  primary: "bg-blue-50 text-brand-primary border-blue-200",
  accent: "bg-orange-50 text-brand-accent-hover border-orange-200",
  neutral: "bg-surface-muted text-text-muted border-border-subtle",
  navy: "bg-brand-navy text-white border-brand-navy",
};

export function Badge({
  children,
  variant = "primary",
  className = "",
  ...props
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold tracking-wide ${variantClasses[variant]} ${className}`.trim()}
      {...props}
    >
      {children}
    </span>
  );
}
