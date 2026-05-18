"use client";

export function ThemeToggle() {
  function toggleTheme() {
    const currentTheme = document.documentElement.dataset.theme === "light" ? "light" : "dark";
    const nextTheme = currentTheme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = nextTheme;
    window.localStorage.setItem("theme", nextTheme);
  }

  return (
    <button
      aria-label="Toggle color theme"
      className="grid size-10 place-items-center rounded-[8px] border border-[var(--border)] bg-[var(--surface-elevated)] text-sm font-semibold text-[var(--text)] transition hover:border-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
      onClick={toggleTheme}
      type="button"
    >
      <span aria-hidden="true">T</span>
    </button>
  );
}
