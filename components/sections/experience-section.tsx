import { Card } from "@/components/ui/card";
import { SectionShell } from "@/components/ui/section-shell";
import { TagList } from "@/components/ui/tag-list";
import { getPublishedItems } from "@/lib/content";
import type { ExperienceEntry, Labels } from "@/types/content";

type ExperienceSectionProps = {
  entries: ExperienceEntry[];
  labels: Labels;
  title?: string;
};

export function ExperienceSection({ entries, labels, title = labels.experience }: ExperienceSectionProps) {
  const publishedEntries = getPublishedItems(entries);

  if (publishedEntries.length === 0) {
    return null;
  }

  return (
    <SectionShell id={title === labels.experience ? "experience" : "earlier-experience"} title={title}>
      <div className="grid gap-4">
        {publishedEntries.map((entry, index) => (
          <Card
            className={`grid gap-5 p-5 sm:p-6 lg:grid-cols-[230px_1fr] ${index % 2 === 1 ? "lg:ml-10" : "lg:mr-10"}`}
            key={entry.id}
          >
            <div className="border-l border-[var(--accent-border)] pl-4 text-sm lg:border-l-0 lg:border-r lg:pl-0 lg:pr-5">
              <p className="font-semibold text-[var(--text)]">{entry.period}</p>
              <p className="mt-1 text-[var(--muted)]">{entry.location}</p>
            </div>
            <div>
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <h2 className="text-lg font-semibold text-[var(--text)]">{entry.company}</h2>
                <p className="text-sm font-semibold text-[var(--accent)]">{entry.role}</p>
              </div>
              <h3 className="mt-1 text-sm font-semibold text-[var(--text)]">{entry.title}</h3>
              {entry.highlights && entry.highlights.length > 0 ? (
                <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-6 text-[var(--muted)]">
                  {entry.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              ) : (
                <p className="mt-3 text-sm leading-6 text-[var(--muted)]">{entry.summary}</p>
              )}
              <div className="mt-3">
                <TagList tags={entry.tags} />
              </div>
            </div>
          </Card>
        ))}
      </div>
    </SectionShell>
  );
}
