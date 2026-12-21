import type { ReactNode } from "react";
import { Badge, type BadgeVariant } from "./Badge";

export interface SectionHeadingProps {
  eyebrow?: string;
  eyebrowVariant?: BadgeVariant;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  theme?: "light" | "dark";
  as?: "h1" | "h2" | "h3";
  className?: string;
  children?: ReactNode;
}

export function SectionHeading({
  eyebrow,
  eyebrowVariant = "primary",
  title,
  subtitle,
  align = "center",
  theme = "light",
  as: HeadingTag = "h2",
  className = "",
  children,
}: SectionHeadingProps) {
  const alignClasses =
    align === "center"
      ? "mx-auto text-center items-center"
      : "text-left items-start";

  const titleColor = theme === "dark" ? "text-white" : "text-brand-navy";
  const subtitleColor =
    theme === "dark" ? "text-slate-300" : "text-text-muted";

  return (
    <div
      className={`flex max-w-3xl flex-col gap-3 ${alignClasses} ${className}`.trim()}
    >
      {eyebrow && <Badge variant={eyebrowVariant}>{eyebrow}</Badge>}
      <HeadingTag
        className={`font-heading text-3xl font-bold tracking-tight sm:text-4xl ${titleColor}`}
      >
        {title}
      </HeadingTag>
      {subtitle && (
        <p className={`text-base leading-relaxed sm:text-lg ${subtitleColor}`}>
          {subtitle}
        </p>
      )}
      {children}
    </div>
  );
}
