import type { ReactNode } from "react";

type SectionShellProps = {
  id: string;
  title: string;
  children: ReactNode;
  intro?: string;
};

export function SectionShell({ id, title, children, intro }: SectionShellProps) {
  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 lg:px-8" id={id}>
      <div className="mb-4 grid gap-2 border-t border-slate-200 pt-5 md:grid-cols-[0.24fr_1fr] md:items-start">
        <div className="flex items-center gap-3">
          <span className="h-px w-7 bg-blue-600" aria-hidden="true" />
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-700">{title}</p>
        </div>
        {intro ? <p className="max-w-3xl text-sm leading-6 text-slate-600">{intro}</p> : null}
      </div>
      {children}
    </section>
  );
}
