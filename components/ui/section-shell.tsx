import type { ReactNode } from "react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";

type SectionShellProps = {
  id: string;
  title: string;
  children: ReactNode;
  intro?: string;
};

export function SectionShell({ id, title, children, intro }: SectionShellProps) {
  return (
    <section className="py-8 sm:py-10" id={id}>
      <Container>
        <div className="border-t border-[var(--border)] pt-7">
          <SectionHeading intro={intro} title={title} />
          {children}
        </div>
      </Container>
    </section>
  );
}
