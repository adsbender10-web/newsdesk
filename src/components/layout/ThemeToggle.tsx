"use client";

export function ThemeToggle({ className }: { className?: string }) {
  function toggle() {
    const root = document.documentElement;
    const isDark = root.dataset.theme
      ? root.dataset.theme === "dark"
      : window.matchMedia("(prefers-color-scheme: dark)").matches;
    const next = isDark ? "light" : "dark";
    root.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Private browsing may refuse storage; the choice then lasts for this page.
    }
  }

  // CSS shows whichever label matches, so server and browser render the same markup.
  return (
    <button type="button" onClick={toggle} className={className}>
      <span className="theme-dark-label">
        Dark<span className="max-sm:sr-only"> theme</span>
      </span>
      <span className="theme-light-label">
        Light<span className="max-sm:sr-only"> theme</span>
      </span>
    </button>
  );
}
