import { Card } from "@/components/ui/card";
import { SectionShell } from "@/components/ui/section-shell";
import { getPublishedItems } from "@/lib/content";
import type { Labels, PublishableItem } from "@/types/content";

type SnapshotSectionProps = {
  items: PublishableItem[];
  labels: Labels;
};

export function SnapshotSection({ items, labels }: SnapshotSectionProps) {
  const publishedItems = getPublishedItems(items);

  if (publishedItems.length === 0) {
    return null;
  }

  return (
    <SectionShell id="snapshot" title={labels.professionalSnapshot}>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {publishedItems.map((item) => (
          <Card className="p-5" key={item.id}>
            <h2 className="text-sm font-semibold text-[var(--text)]">{item.title}</h2>
            <p className="mt-2 text-sm leading-6 text-[var(--muted)]">{item.summary}</p>
          </Card>
        ))}
      </div>
    </SectionShell>
  );
}
