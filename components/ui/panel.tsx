import type { ReactNode } from "react";

type PanelProps = {
  children: ReactNode;
  className?: string;
  as?: "article" | "div" | "aside";
};

export function Panel({ children, className = "", as: Component = "article" }: PanelProps) {
  return <Component className={`console-panel rounded-[10px] ${className}`}>{children}</Component>;
}
