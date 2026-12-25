"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { confirmLeave } from "@/lib/nav-guard";
import { ADMIN_NAV, NAV_ITEMS, currentHref, isGroup } from "@/lib/nav";

/** The three-bar menu at the left of the site title. */
export function SiteMenu({ isAdmin = false }: { isAdmin?: boolean }) {
  const [open, setOpen] = useState(false);
  const [subOpen, setSubOpen] = useState<string | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const search = useSearchParams();

  // Close after navigating.
  useEffect(() => {
    setOpen(false);
    setSubOpen(null);
  }, [pathname, search]);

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

  const current = currentHref(pathname, search.get("mode"));
  const items = isAdmin ? [...ADMIN_NAV, ...NAV_ITEMS] : NAV_ITEMS;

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
          {items.map((item) => {
            if (isGroup(item)) {
              // Open by default while on one of its pages.
              const inside = item.children.some((c) => c.href === current);
              const expanded = subOpen === item.label || (subOpen === null && inside);
              const subId = `submenu-${item.label.replace(/\W+/g, "-").toLowerCase()}`;
              return (
                <div key={item.label} className="site-menu-group">
                  <button
                    type="button"
                    className="site-menu-item site-menu-toggle"
                    aria-expanded={expanded}
                    aria-controls={subId}
                    onClick={() => setSubOpen(expanded ? "" : item.label)}
                  >
                    {item.label}
                    <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden>
                      <path d="M4 2.5 7.5 6 4 9.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>
                  {expanded && (
                    <div id={subId} className="site-menu-sub">
                      {item.children.map((c) => (
                        <Link
                          key={c.href}
                          href={c.href}
                          className="site-menu-item"
                          aria-current={current === c.href ? "page" : undefined}
                          onClick={(e) => confirmLeave(e) && setOpen(false)}
                        >
                          {c.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            }
            return (
              <Link
                key={item.href}
                href={item.href}
                className="site-menu-item"
                aria-current={current === item.href ? "page" : undefined}
                onClick={(e) => confirmLeave(e) && setOpen(false)}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      )}
    </div>
  );
}
