import type { ReactNode } from "react";

type BadgeProps = {
  children: ReactNode;
  tone?: "default" | "accent" | "success";
};

const tones = {
  default: "border-[var(--border)] bg-[var(--surface-soft)] text-[var(--muted)]",
  accent: "border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]",
  success: "border-[var(--success-border)] bg-[var(--success-soft)] text-[var(--success)]",
};

export function Badge({ children, tone = "default" }: BadgeProps) {
  return (
    <span className={`inline-flex items-center rounded-[999px] border px-3 py-1 text-xs font-semibold ${tones[tone]}`}>
      {children}
    </span>
  );
}
