import type { ReactNode } from "react";
import { PrintButton } from "@/components/cv/print-button";
import { getPublishedItems } from "@/lib/content";
import type { Locale } from "@/i18n/config";
import type { SiteDictionary } from "@/types/content";

type CvPageProps = {
  dictionary: SiteDictionary;
  locale: Locale;
};

export function CvPage({ dictionary, locale }: CvPageProps) {
  const experience = getPublishedItems(dictionary.experience);
  const earlierExperience = getPublishedItems(dictionary.earlierExperience);
  const skills = getPublishedItems(dictionary.skills);
  const education = getPublishedItems(dictionary.education);
  const languages = getPublishedItems(dictionary.languages);
  const volunteer = getPublishedItems(dictionary.volunteer);
  const certifications = getPublishedItems(dictionary.certifications);
  const printLabel = dictionary.labels.printCv;

  return (
    <main className="cv-page mx-auto max-w-[860px] bg-white px-6 py-6 text-slate-950 print:max-w-none print:px-0 print:py-0">
      <div className="no-print mb-4 flex justify-between gap-3 text-sm">
        <a className="font-semibold text-blue-700" href={`/${locale}`}>
          {locale === "en" ? "Back to portfolio" : "Volver al portfolio"}
        </a>
        <PrintButton label={printLabel} />
      </div>

      <header className="border-b border-slate-300 pb-3 print:pb-2">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">{dictionary.profile.name}</h1>
            <p className="mt-1 text-base font-semibold text-slate-700">{dictionary.profile.role}</p>
            <p className="mt-2 max-w-3xl text-sm leading-5 text-slate-700 print:mt-1">{dictionary.profile.headline}</p>
            <p className="mt-2 max-w-3xl text-xs leading-5 text-slate-600 print:mt-1 print:text-[11px] print:leading-4">
              {dictionary.profile.summary}
            </p>
          </div>
          <address className="not-italic text-sm leading-5 text-slate-600 sm:text-right">
            <a href={dictionary.contact.linkedin}>{dictionary.contact.linkedin.replace("https://www.", "")}</a>
            <br />
            <a href={dictionary.contact.github}>{dictionary.contact.github.replace("https://", "")}</a>
            <br />
            <a href={`mailto:${dictionary.contact.email}`}>{dictionary.contact.email}</a>
            <br />
            {dictionary.contact.phone && dictionary.contact.phoneLabel ? (
              <>
                <a href={`tel:${dictionary.contact.phone.replace(/\s/g, "")}`}>
                  {dictionary.contact.phoneLabel}: {dictionary.contact.phone}
                </a>
                <br />
              </>
            ) : null}
            <span>{dictionary.contact.brand}</span>
          </address>
        </div>
      </header>

      <CvSection title={dictionary.labels.experience}>
        <div className="space-y-3">
          {experience.map((entry) => (
            <article className="break-inside-avoid" key={entry.id}>
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <h2 className="text-sm font-bold text-slate-950">
                  {entry.company} · {entry.role}
                </h2>
                <p className="text-xs font-semibold text-slate-600">
                  {entry.period} · {entry.location}
                </p>
              </div>
              <p className="mt-1 text-xs font-semibold text-slate-800">{entry.title}</p>
              {entry.highlights && entry.highlights.length > 0 ? (
                <ul className="mt-1 list-disc space-y-0.5 pl-4 text-xs leading-5 text-slate-700">
                  {entry.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              ) : (
                <p className="mt-1 text-xs leading-5 text-slate-700">{entry.summary}</p>
              )}
              <p className="mt-1 text-[11px] leading-4 text-slate-600">{entry.tags.join(", ")}</p>
            </article>
          ))}
        </div>
      </CvSection>

      {earlierExperience.length > 0 ? (
        <CvSection title={dictionary.labels.earlierExperience}>
          <div className="space-y-2">
            {earlierExperience.map((entry) => (
              <article className="break-inside-avoid" key={entry.id}>
                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                  <h2 className="text-sm font-bold text-slate-950">
                    {entry.company} · {entry.role}
                  </h2>
                  <p className="text-xs font-semibold text-slate-600">
                    {entry.period} · {entry.location}
                  </p>
                </div>
                <p className="mt-1 text-xs leading-5 text-slate-700">{entry.summary}</p>
              </article>
            ))}
          </div>
        </CvSection>
      ) : null}

      <div className="grid gap-5 md:grid-cols-[1fr_0.75fr] print:grid-cols-[1fr_0.75fr]">
        <CvSection title={dictionary.labels.skills}>
          <div className="space-y-2">
            {skills.map((group) => (
              <p className="text-xs leading-5" key={group.id}>
                <strong>{group.title}:</strong> <span className="text-slate-700">{group.skills.join(", ")}</span>
              </p>
            ))}
          </div>
        </CvSection>

        <div>
          <CvFacts title={dictionary.labels.education} facts={education} />
          <CvFacts title={dictionary.labels.languages} facts={languages} />
          <CvFacts title={dictionary.labels.volunteer} facts={volunteer} />
          <CvCertifications title={dictionary.labels.certifications} certifications={certifications} locale={locale} />
        </div>
      </div>
    </main>
  );
}

function CvCertifications({
  certifications,
  locale,
  title,
}: {
  certifications: Array<{ id: string; title: string; issuer: string; meta?: string; url?: string }>;
  locale: Locale;
  title: string;
}) {
  if (certifications.length === 0) {
    return null;
  }

  return (
    <CvSection title={title} avoidBreak>
      <ul className="space-y-2">
        {certifications.map((certification) => (
          <li className="text-xs leading-5" key={certification.id}>
            <p className="font-semibold text-slate-950">
              {certification.url ? <a href={certification.url}>{certification.title}</a> : certification.title}
            </p>
            <p className="text-slate-700">
              {certification.issuer}
              {certification.meta ? <span className="text-slate-500"> / {certification.meta}</span> : null}
            </p>
          </li>
        ))}
      </ul>
      <p className="mt-2 text-[11px] leading-4 text-slate-600">
        {locale === "en" ? "Verify all: " : "Verificar: "}
        <a href="https://www.credly.com/users/lenz90">credly.com/users/lenz90</a>
      </p>
    </CvSection>
  );
}

function CvSection({
  avoidBreak = false,
  children,
  title,
}: {
  avoidBreak?: boolean;
  children: ReactNode;
  title: string;
}) {
  return (
    <section className={`mt-4 print:mt-2 ${avoidBreak ? "break-inside-avoid" : ""}`}>
      <h2 className="mb-2 border-b border-slate-200 pb-1 text-xs font-bold uppercase tracking-[0.14em] text-blue-700">
        {title}
      </h2>
      {children}
    </section>
  );
}

function CvFacts({
  facts,
  title,
}: {
  facts: Array<{ id: string; title: string; detail?: string; meta?: string }>;
  title: string;
}) {
  if (facts.length === 0) {
    return null;
  }

  return (
    <CvSection title={title} avoidBreak>
      <ul className="space-y-2">
        {facts.map((fact) => (
          <li className="text-xs leading-5" key={fact.id}>
            <p className="font-semibold text-slate-950">{fact.title}</p>
            {fact.detail ? <p className="text-slate-700">{fact.detail}</p> : null}
            {fact.meta ? <p className="text-slate-500">{fact.meta}</p> : null}
          </li>
        ))}
      </ul>
    </CvSection>
  );
}
