type SectionHeadingProps = {
  title: string;
  intro?: string;
};

export function SectionHeading({ title, intro }: SectionHeadingProps) {
  return (
    <div className="mb-5 grid gap-3 md:grid-cols-[0.25fr_1fr] md:items-start">
      <div className="flex items-center gap-3">
        <span className="h-px w-8 bg-[var(--accent)]" aria-hidden="true" />
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">{title}</p>
      </div>
      {intro ? <p className="max-w-3xl text-sm leading-6 text-[var(--muted)]">{intro}</p> : null}
    </div>
  );
}
