import type { ContactContent, Labels } from "@/types/content";

type SiteFooterProps = {
  contact: ContactContent;
  labels: Labels;
};

export function SiteFooter({ contact, labels }: SiteFooterProps) {
  return (
    <footer className="mt-6 border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-6 text-sm text-slate-500 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <p>{contact.brand} / Lizardo Enrique Mamani Sanchez</p>
        <div className="flex flex-wrap gap-4">
          <a className="transition hover:text-blue-700" href={contact.github} rel="noreferrer" target="_blank">
            {labels.github}
          </a>
          <a className="transition hover:text-blue-700" href={contact.linkedin} rel="noreferrer" target="_blank">
            {labels.linkedin}
          </a>
          <a className="transition hover:text-blue-700" href={`mailto:${contact.email}`}>
            {contact.email}
          </a>
        </div>
      </div>
    </footer>
  );
}
