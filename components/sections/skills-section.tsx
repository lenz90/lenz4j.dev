import { SectionShell } from "@/components/ui/section-shell";
import { getPublishedItems } from "@/lib/content";
import type { Labels, SkillGroup } from "@/types/content";

type SkillsSectionProps = {
  groups: SkillGroup[];
  labels: Labels;
};

export function SkillsSection({ groups, labels }: SkillsSectionProps) {
  const publishedGroups = getPublishedItems(groups).filter((group) => group.skills.length > 0);

  if (publishedGroups.length === 0) {
    return null;
  }

  return (
    <SectionShell id="skills" title={labels.skills}>
      <div className="grid gap-x-8 gap-y-4 md:grid-cols-2">
        {publishedGroups.map((group) => (
          <section className="border-b border-slate-100 pb-3" key={group.id}>
            <h2 className="text-sm font-semibold text-slate-950">{group.title}</h2>
            <p className="mt-1 text-sm leading-6 text-slate-600">{group.skills.join(", ")}</p>
          </section>
        ))}
      </div>
    </SectionShell>
  );
}
