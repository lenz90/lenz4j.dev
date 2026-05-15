import Link from "next/link";
import type { Locale } from "@/i18n/config";
import { getAlternateLocale, getLocalePath } from "@/lib/routes";
import type { NavigationLabels } from "@/types/content";

type SiteHeaderProps = {
  locale: Locale;
  navigation: NavigationLabels;
};

export function SiteHeader({ locale, navigation }: SiteHeaderProps) {
  const alternateLocale = getAlternateLocale(locale);
  const toggleLabel = locale === "en" ? "Switch to Spanish" : "Cambiar a ingles";

  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link className="flex items-center gap-2 font-semibold text-slate-950" href={getLocalePath(locale)}>
          <span className="grid size-7 place-items-center rounded-[6px] bg-blue-600 text-xs font-bold text-white">
            L4J
          </span>
          <span>lenz4j.dev</span>
        </Link>
        <nav aria-label="Main navigation" className="hidden items-center gap-4 text-sm text-slate-600 md:flex">
          <a className="transition hover:text-blue-700" href="#snapshot">
            {navigation.snapshot}
          </a>
          <a className="transition hover:text-blue-700" href="#experience">
            {navigation.experience}
          </a>
          <a className="transition hover:text-blue-700" href="#skills">
            {navigation.skills}
          </a>
          <a className="transition hover:text-blue-700" href="#focus">
            {navigation.focus}
          </a>
          <Link className="font-semibold text-blue-700 transition hover:text-blue-800" href={`${getLocalePath(locale)}/cv`}>
            CV
          </Link>
        </nav>
        <Link
          aria-label={toggleLabel}
          className="rounded-[6px] border border-slate-200 bg-white px-3 py-1.5 text-sm font-semibold text-slate-700 transition hover:border-blue-300 hover:text-blue-700"
          href={getLocalePath(alternateLocale)}
        >
          {locale === "en" ? "ES" : "EN"}
        </Link>
      </div>
    </header>
  );
}
