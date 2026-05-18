import { Card } from "@/components/ui/card";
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
      <ul className="grid gap-4 md:grid-cols-2">
        {publishedItems.map((item) => (
          <li key={item.id}>
            <Card className="h-full p-5" as="div">
              <p className="text-sm font-semibold text-[var(--text)]">{item.title}</p>
              <p className="mt-2 text-sm leading-6 text-[var(--muted)]">{item.summary}</p>
            </Card>
          </li>
        ))}
      </ul>
    </SectionShell>
  );
}
