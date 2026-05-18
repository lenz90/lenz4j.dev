import { notFound } from "next/navigation";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { CurrentFocusSection } from "@/components/sections/current-focus-section";
import { ExperienceSection } from "@/components/sections/experience-section";
import { ExperienceSearchSection } from "@/components/sections/experience-search-section";
import { HeroSection } from "@/components/sections/hero-section";
import { OptionalContentSection } from "@/components/sections/optional-content-section";
import { SkillsSection } from "@/components/sections/skills-section";
import { SnapshotSection } from "@/components/sections/snapshot-section";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

type PageProps = {
  params: Promise<{ locale: string }>;
};

export default async function HomePage({ params }: PageProps) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  const dictionary = getDictionary(locale);

  return (
    <main>
      <SiteHeader locale={locale} navigation={dictionary.navigation} />
      <HeroSection contact={dictionary.contact} labels={dictionary.labels} profile={dictionary.profile} />
      <ExperienceSearchSection search={dictionary.experienceSearch} />
      <SnapshotSection items={dictionary.snapshot} labels={dictionary.labels} />
      <ExperienceSection entries={dictionary.experience} labels={dictionary.labels} />
      <SkillsSection groups={dictionary.skills} labels={dictionary.labels} />
      <CurrentFocusSection items={dictionary.focus} labels={dictionary.labels} />
      <OptionalContentSection
        id="projects"
        items={dictionary.projects}
        title={dictionary.labels.projects}
      />
      <OptionalContentSection
        id="case-studies"
        items={dictionary.caseStudies}
        title={dictionary.labels.caseStudies}
      />
      <OptionalContentSection id="labs" items={dictionary.labs} title={dictionary.labels.labs} />
      <OptionalContentSection
        id="architecture-notes"
        items={dictionary.architectureNotes}
        title={dictionary.labels.architectureNotes}
      />
      <SiteFooter contact={dictionary.contact} labels={dictionary.labels} />
    </main>
  );
}
