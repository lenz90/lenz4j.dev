import Link from "next/link";
import { ThemeToggle } from "@/components/ui/theme-toggle";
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
    <header className="sticky top-0 z-20 px-3 py-3">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-[12px] border border-[var(--border)] bg-[var(--surface)] px-3 py-2 shadow-[0_18px_48px_var(--shadow)] sm:px-4">
        <Link className="flex items-center gap-2 font-semibold text-[var(--text)]" href={getLocalePath(locale)}>
          <span className="grid size-8 place-items-center rounded-[8px] bg-[var(--accent)] text-xs font-bold text-[var(--accent-contrast)]">
            L4J
          </span>
          <span className="hidden sm:inline">lenz4j.dev</span>
        </Link>
        <nav aria-label="Main navigation" className="hidden items-center gap-4 text-sm text-[var(--muted)] md:flex">
          <a className="transition hover:text-[var(--accent)]" href="#snapshot">
            {navigation.snapshot}
          </a>
          <a className="transition hover:text-[var(--accent)]" href="#experience">
            {navigation.experience}
          </a>
          <a className="transition hover:text-[var(--accent)]" href="#skills">
            {navigation.skills}
          </a>
          <a className="transition hover:text-[var(--accent)]" href="#focus">
            {navigation.focus}
          </a>
          <Link className="font-semibold text-[var(--accent)] transition hover:text-[var(--accent-strong)]" href={`${getLocalePath(locale)}/cv`}>
            CV
          </Link>
        </nav>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Link
            aria-label={toggleLabel}
            className="grid size-10 place-items-center rounded-[8px] border border-[var(--border)] bg-[var(--surface-elevated)] text-sm font-semibold text-[var(--text)] transition hover:border-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
            href={getLocalePath(alternateLocale)}
          >
            {locale === "en" ? "ES" : "EN"}
          </Link>
        </div>
      </div>
    </header>
  );
}
