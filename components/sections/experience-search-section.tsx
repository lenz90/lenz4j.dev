import { Container } from "@/components/ui/container";
import type { ExperienceSearchPreviewContent } from "@/types/content";

type ExperienceSearchSectionProps = {
  search: ExperienceSearchPreviewContent;
};

export function ExperienceSearchSection({ search }: ExperienceSearchSectionProps) {
  return (
    <section className="py-4" id="experience-search">
      <Container>
        <div className="flex justify-center">
          <div
            aria-describedby="experience-search-tooltip"
            aria-label={search.label}
            className="group relative inline-flex max-w-full items-center gap-2 rounded-[999px] border border-[var(--accent-border)] bg-[var(--accent-soft)] px-4 py-2 text-sm font-semibold text-[var(--accent)] shadow-[0_12px_34px_var(--shadow)] outline-none transition hover:border-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
            role="note"
            tabIndex={0}
          >
            <span className="size-2 rounded-full bg-[var(--success)]" aria-hidden="true" />
            <span>{search.label}</span>
            <span
              className="pointer-events-none absolute left-1/2 top-full z-10 mt-3 w-[min(22rem,calc(100vw-2rem))] -translate-x-1/2 rounded-[8px] border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-left text-xs font-medium leading-5 text-[var(--muted)] opacity-0 shadow-[0_18px_48px_var(--shadow)] transition group-hover:opacity-100 group-focus-visible:opacity-100"
              id="experience-search-tooltip"
              role="tooltip"
            >
              {search.message}
            </span>
          </div>
        </div>
      </Container>
    </section>
  );
}
