import type { ReactNode } from "react";

type CardProps = {
  children: ReactNode;
  className?: string;
  as?: "article" | "div" | "section" | "aside";
};

export function Card({ children, className = "", as: Component = "article" }: CardProps) {
  return (
    <Component
      className={`rounded-[8px] border border-[var(--border)] bg-[var(--surface)] shadow-[0_18px_48px_var(--shadow)] ${className}`}
    >
      {children}
    </Component>
  );
}
