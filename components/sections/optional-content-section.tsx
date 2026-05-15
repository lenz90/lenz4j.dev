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
