"use client";

import { useSyncExternalStore } from "react";

const DARK = "(prefers-color-scheme: dark)";

/** Reports changes to the chosen theme and to the device's own setting. */
function subscribe(onChange: () => void): () => void {
  const media = window.matchMedia(DARK);
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  media.addEventListener("change", onChange);
  return () => {
    observer.disconnect();
    media.removeEventListener("change", onChange);
  };
}

/** The theme on screen: the one chosen here, or the device's if none was. */
function isDarkNow(): boolean {
  const chosen = document.documentElement.getAttribute("data-theme");
  return chosen ? chosen === "dark" : window.matchMedia(DARK).matches;
}

/**
 * Stamps `data-theme` on <html>, which both the media query and the explicit
 * theme scopes in globals.css are written to respect. Without it, the page
 * follows the OS. The layout's inline script restores a stored choice.
 */
export function ThemeToggle() {
  // The server cannot know the theme, so the first render assumes light on both
  // sides and React corrects it straight after hydration.
  const isDark = useSyncExternalStore(subscribe, isDarkNow, () => false);

  const apply = (next: "light" | "dark") => {
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("opic-theme", next);
  };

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
