import { Card } from "@/components/ui/card";
import { SectionShell } from "@/components/ui/section-shell";
import { getPublishedItems } from "@/lib/content";
import type { PublishableItem } from "@/types/content";

type OptionalContentSectionProps = {
  id: string;
  title: string;
  items: PublishableItem[];
};

export function OptionalContentSection({ id, title, items }: OptionalContentSectionProps) {
  const publishedItems = getPublishedItems(items);

  if (publishedItems.length === 0) {
    return null;
  }

  return (
    <SectionShell id={id} title={title}>
      <div className="grid gap-4 md:grid-cols-2">
        {publishedItems.map((item) => (
          <Card className="p-5" key={item.id}>
            <h2 className="text-sm font-semibold text-[var(--text)]">{item.title}</h2>
            <p className="mt-2 text-sm leading-6 text-[var(--muted)]">{item.summary}</p>
            {item.tags.length > 0 ? (
              <div className="mt-3 flex flex-wrap gap-2">
                {item.tags.map((tag) => (
                  <span
                    className="rounded-[6px] border border-[var(--border)] bg-[var(--surface-soft)] px-2.5 py-1 text-xs text-[var(--muted)]"
                    key={tag}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            ) : null}
          </Card>
        ))}
      </div>
    </SectionShell>
  );
}
