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
      <div className="grid gap-x-8 gap-y-3 md:grid-cols-2">
        {publishedItems.map((item) => (
          <article className="border-b border-slate-100 pb-3" key={item.id}>
            <h2 className="text-sm font-semibold text-slate-950">{item.title}</h2>
            <p className="mt-1 text-sm leading-6 text-slate-600">{item.summary}</p>
          </article>
        ))}
      </div>
    </SectionShell>
  );
}
