import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import type { ContactContent, Labels, ProfileContent } from "@/types/content";

type HeroSectionProps = {
  profile: ProfileContent;
  contact: ContactContent;
  labels: Labels;
};

export function HeroSection({ profile, contact, labels }: HeroSectionProps) {
  const showCv = profile.cv.enabled && Boolean(profile.cv.href);

  return (
    <section className="relative overflow-hidden pb-10 pt-10 sm:pb-14 sm:pt-14">
      <Container>
        <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
          <div className="relative mb-6">
            <div className="absolute inset-[-14px] rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] blur-sm" aria-hidden="true" />
            <div className="relative size-36 overflow-hidden rounded-full border border-[var(--border)] bg-[var(--surface)] shadow-[0_24px_70px_var(--shadow)] sm:size-44">
              <Image
                alt={`Portrait of ${profile.displayName}`}
                className="object-cover"
                fill
                priority
                sizes="(min-width: 640px) 176px, 144px"
                src="/profile/lizardo-mamani.webp"
              />
            </div>
          </div>
          <div className="mb-4 flex flex-wrap justify-center gap-2">
            <Badge tone="accent">Senior Java Backend Engineer</Badge>
            <Badge>Payments / fintech</Badge>
            <Badge>Cloud-oriented systems</Badge>
          </div>
          <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-[var(--text)] sm:text-5xl">
            {profile.displayName}
          </h1>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-[var(--text)]">{profile.headline}</p>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-[var(--muted)] sm:text-base">{profile.summary}</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            {showCv ? <Button href={profile.cv.href}>{labels.downloadCv}</Button> : null}
            <Button href={contact.linkedin} rel="noreferrer" target="_blank" variant="secondary">
              {labels.linkedin}
            </Button>
            <Button href={contact.github} rel="noreferrer" target="_blank" variant="secondary">
              {labels.github}
            </Button>
            <Button href={`mailto:${contact.email}`} variant="ghost">
              {labels.contact}
            </Button>
          </div>
          <aside className="mt-7 flex max-w-3xl flex-wrap justify-center gap-2 text-sm" aria-label={labels.badges}>
            <Badge tone="success">{profile.role}</Badge>
            {profile.badges.map((badge) => (
              <Badge key={badge}>{badge}</Badge>
            ))}
          </aside>
        </div>
      </Container>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-[var(--border)]" aria-hidden="true" />
    </section>
  );
}
