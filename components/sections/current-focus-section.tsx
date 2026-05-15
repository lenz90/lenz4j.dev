import { SectionShell } from "@/components/ui/section-shell";
import { getPublishedItems } from "@/lib/content";
import type { Labels, PublishableItem } from "@/types/content";

type CurrentFocusSectionProps = {
  items: PublishableItem[];
  labels: Labels;
};

export function CurrentFocusSection({ items, labels }: CurrentFocusSectionProps) {
  const publishedItems = getPublishedItems(items);

  if (publishedItems.length === 0) {
    return null;
  }

  return (
    <SectionShell id="focus" title={labels.currentFocus}>
      <ul className="grid gap-x-8 gap-y-2 md:grid-cols-2">
        {publishedItems.map((item) => (
          <li className="border-b border-slate-100 pb-3" key={item.id}>
            <p className="text-sm font-semibold text-slate-950">{item.title}</p>
            <p className="mt-1 text-sm leading-6 text-slate-600">{item.summary}</p>
          </li>
        ))}
      </ul>
    </SectionShell>
  );
}
