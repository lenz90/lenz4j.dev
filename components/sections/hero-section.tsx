import { StatusPill } from "@/components/ui/status-pill";
import { TagList } from "@/components/ui/tag-list";
import type { ContactContent, Labels, ProfileContent } from "@/types/content";

type HeroSectionProps = {
  profile: ProfileContent;
  contact: ContactContent;
  labels: Labels;
};

export function HeroSection({ profile, contact, labels }: HeroSectionProps) {
  const showCv = profile.cv.enabled && Boolean(profile.cv.href);

  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-7 sm:px-6 lg:px-8">
      <div className="grid gap-5 border-b border-slate-200 pb-6 lg:grid-cols-[1fr_280px]">
        <div className="min-w-0">
          <div className="mb-3 flex flex-wrap gap-2">
            <StatusPill label="Senior Java Backend Engineer" tone="primary" />
            <StatusPill label="Payments / fintech" />
            <StatusPill label="Cloud-oriented systems" />
          </div>
          <h1 className="text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">{profile.name}</h1>
          <p className="mt-3 max-w-3xl text-base leading-7 text-slate-800">{profile.headline}</p>
          <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-600">{profile.summary}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {showCv ? (
              <a className="rounded-[6px] bg-blue-600 px-3 py-2 text-sm font-semibold text-white" href={profile.cv.href}>
                {labels.downloadCv}
              </a>
            ) : null}
            <a className="text-sm font-semibold text-blue-700 hover:text-blue-800" href={contact.linkedin} rel="noreferrer" target="_blank">
              {labels.linkedin}
            </a>
            <span className="text-slate-300" aria-hidden="true">/</span>
            <a className="text-sm font-semibold text-blue-700 hover:text-blue-800" href={contact.github} rel="noreferrer" target="_blank">
              {labels.github}
            </a>
            <span className="text-slate-300" aria-hidden="true">/</span>
            <a className="text-sm font-semibold text-blue-700 hover:text-blue-800" href={`mailto:${contact.email}`}>
              {labels.contact}
            </a>
          </div>
        </div>
        <aside className="text-sm">
          <p className="font-semibold text-slate-950">{profile.role}</p>
          <p className="mt-1 text-slate-500">{profile.brand}</p>
          <div className="mt-3">
            <TagList ariaLabel={labels.badges} tags={profile.badges} />
          </div>
        </aside>
      </div>
    </section>
  );
}
