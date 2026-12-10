"use client";

import { useEffect, useState } from "react";

type Theme = "light" | "dark" | null;

/**
 * Stamps `data-theme` on <html>, which both the media query and the explicit
 * theme scopes in globals.css are written to respect. Null means "follow the OS".
 */
export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>(null);

  useEffect(() => {
    const stored = localStorage.getItem("opic-theme");
    if (stored === "dark" || stored === "light") setTheme(stored);
  }, []);

  const apply = (next: Theme) => {
    setTheme(next);
    if (next) {
      document.documentElement.setAttribute("data-theme", next);
      localStorage.setItem("opic-theme", next);
    } else {
      document.documentElement.removeAttribute("data-theme");
      localStorage.removeItem("opic-theme");
    }
  };

  const prefersDark =
    typeof window !== "undefined" &&
    window.matchMedia?.("(prefers-color-scheme: dark)").matches;
  const isDark = theme === "dark" || (theme === null && prefersDark);

  return (
    <button
      type="button"
      className="btn btn-ghost"
      style={{ padding: "0.4rem 0.5rem" }}
      onClick={() => apply(isDark ? "light" : "dark")}
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      title={isDark ? "Switch to light theme" : "Switch to dark theme"}
    >
      {isDark ? (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
          <circle cx="12" cy="12" r="4.5" stroke="currentColor" strokeWidth="2" />
          <path
            d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5M17.5 17.5 19 19M19 5l-1.5 1.5M6.5 17.5 5 19"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      ) : (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path
            d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </svg>
      )}
    </button>
  );
}
