import type { ReactNode } from "react";

type BadgeTone = "neutral" | "warning" | "critical" | "highlight" | "success";

const toneClassName: Record<BadgeTone, string> = {
  neutral: "bg-surface-hover text-text-secondary",
  warning: "bg-warning/15 text-warning",
  critical: "bg-critical/15 text-critical",
  highlight: "bg-highlight/50 text-text",
  success: "bg-success/15 text-success",
};

type BadgeProps = {
  children: ReactNode;
  tone?: BadgeTone;
};

export function Badge({ children, tone = "neutral" }: BadgeProps) {
  return (
    <span
      className={[
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium",
        toneClassName[tone],
      ].join(" ")}
    >
      {children}
    </span>
  );
}
