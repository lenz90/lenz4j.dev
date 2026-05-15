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
      <div className="divide-y divide-slate-200">
        {publishedEntries.map((entry) => (
          <article className="grid gap-3 py-4 first:pt-0 lg:grid-cols-[220px_1fr]" key={entry.id}>
            <div className="text-sm">
              <p className="font-semibold text-slate-950">{entry.period}</p>
              <p className="mt-1 text-slate-500">{entry.location}</p>
            </div>
            <div>
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <h2 className="text-base font-semibold text-slate-950">{entry.company}</h2>
                <p className="text-sm font-semibold text-blue-700">{entry.role}</p>
              </div>
              <h3 className="mt-1 text-sm font-semibold text-slate-800">{entry.title}</h3>
              {entry.highlights && entry.highlights.length > 0 ? (
                <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6 text-slate-600">
                  {entry.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              ) : (
                <p className="mt-2 text-sm leading-6 text-slate-600">{entry.summary}</p>
              )}
              <div className="mt-3">
                <TagList tags={entry.tags} />
              </div>
            </div>
          </article>
        ))}
      </div>
    </SectionShell>
  );
}
