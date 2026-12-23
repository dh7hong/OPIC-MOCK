"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const ITEMS = [
  { href: "/exam", label: "OPIc Mock Exam (ENG)" },
  { href: "/exam/korean", label: "OPIc Mock Exam (KOR)" },
  { href: "/learn", label: "OPIc English Full Course" },
  { href: "/history", label: "View Results (ENG)" },
  { href: "/history?mode=ko", label: "View Results (KOR)" },
  { href: "/profile", label: "Profile" },
];

/** The three-bar menu at the left of the site title. */
export function SiteMenu() {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const search = useSearchParams();

  // Close after navigating.
  useEffect(() => setOpen(false), [pathname, search]);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const current = `${pathname}${search.get("mode") === "ko" ? "?mode=ko" : ""}`;

  return (
    <div ref={rootRef} className="site-menu">
      <button
        type="button"
        className="site-menu-button"
        aria-label="Menu"
        aria-expanded={open}
        aria-controls="site-menu-panel"
        onClick={() => setOpen((o) => !o)}
      >
        <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden>
          <path d="M3 5h14M3 10h14M3 15h14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      </button>
      {open && (
        <nav id="site-menu-panel" className="site-menu-panel card" aria-label="Main menu">
          {ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="site-menu-item"
              aria-current={current === item.href ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      )}
    </div>
  );
}
