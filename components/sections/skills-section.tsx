import { Card } from "@/components/ui/card";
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
      <div className="grid gap-4 md:grid-cols-2">
        {publishedGroups.map((group) => (
          <Card className="p-5" as="section" key={group.id}>
            <h2 className="text-sm font-semibold text-[var(--text)]">{group.title}</h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {group.skills.map((skill) => (
                <span
                  className="rounded-[6px] border border-[var(--border)] bg-[var(--surface-soft)] px-2.5 py-1 text-xs text-[var(--muted)]"
                  key={skill}
                >
                  {skill}
                </span>
              ))}
            </div>
          </Card>
        ))}
      </div>
    </SectionShell>
  );
}
