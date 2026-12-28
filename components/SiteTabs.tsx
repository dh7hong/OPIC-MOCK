"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { confirmLeave } from "@/lib/nav-guard";
import { currentHref, groupActive, isGroup, linkActive, navFor, type NavGroup } from "@/lib/nav";

/**
 * Tabs under the header with every page in the menu. A section with sub-pages
 * (practice types, results) shows them as a second row while it is open, or in
 * a dropdown (mock exams, courses).
 */
export function SiteTabs({ role = "user" }: { role?: "user" | "instructor" | "admin" }) {
  const pathname = usePathname();
  const current = currentHref(pathname, useSearchParams().get("mode"));
  const items = navFor(role);
  const openGroup = items.filter(isGroup).find((g) => groupActive(g, current, pathname));

  return (
    <div className="site-tabs no-print">
      <nav className="site-tabs-row" aria-label="Sections">
        {items.map((item) => {
          if (isGroup(item) && item.dropdown) {
            return (
              <TabDropdown
                key={item.label}
                group={item}
                active={item === openGroup}
                current={current}
                pathname={pathname}
              />
            );
          }
          const active = isGroup(item) ? item === openGroup : linkActive(item.href, current, pathname);
          return (
            <Link
              key={item.label}
              href={item.href}
              className="site-tab"
              aria-current={active ? "page" : undefined}
              title={item.label}
              onClick={confirmLeave}
            >
              {item.short ?? item.label}
            </Link>
          );
        })}
      </nav>
      {openGroup && !openGroup.dropdown && (
        <nav className="site-tabs-row site-tabs-sub" aria-label={openGroup.label}>
          {openGroup.children.map((c) => (
            <Link
              key={c.href}
              href={c.href}
              className="site-subtab"
              onClick={confirmLeave}
              aria-current={linkActive(c.href, current, pathname) ? "page" : undefined}
            >
              {c.short ?? c.label}
            </Link>
          ))}
        </nav>
      )}
    </div>
  );
}

/** A tab that opens a list of its pages. */
function TabDropdown({
  group,
  active,
  current,
  pathname,
}: {
  group: NavGroup;
  active: boolean;
  current: string;
  pathname: string;
}) {
  // Where the open list goes. It is fixed to the window because the tab row
  // scrolls sideways on phones and would clip it.
  const [pos, setPos] = useState<{ top: number; left: number } | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const open = pos !== null;
  const panelId = `tab-menu-${group.label.replace(/\W+/g, "-").toLowerCase()}`;

  // Close after navigating.
  useEffect(() => setPos(null), [current]);

  useEffect(() => {
    if (!open) return;
    const close = () => setPos(null);
    const onOutside = (e: Event) => {
      if (!rootRef.current?.contains(e.target as Node)) close();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      close();
      buttonRef.current?.focus();
    };
    document.addEventListener("pointerdown", onOutside);
    document.addEventListener("focusin", onOutside);
    document.addEventListener("keydown", onKey);
    // Capture, so the tab row's own scrolling counts too.
    window.addEventListener("scroll", close, true);
    window.addEventListener("resize", close);
    return () => {
      document.removeEventListener("pointerdown", onOutside);
      document.removeEventListener("focusin", onOutside);
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("scroll", close, true);
      window.removeEventListener("resize", close);
    };
  }, [open]);

  const toggle = () => {
    if (open || !buttonRef.current) return setPos(null);
    const r = buttonRef.current.getBoundingClientRect();
    // Keep the 190px-wide list on the screen.
    const left = Math.max(8, Math.min(r.left, document.documentElement.clientWidth - 198));
    setPos({ top: r.bottom + 4, left });
  };

  return (
    <div ref={rootRef} className="site-tab-group">
      <button
        ref={buttonRef}
        type="button"
        className="site-tab site-tab-toggle"
        aria-expanded={open}
        aria-controls={panelId}
        aria-current={active ? "true" : undefined}
        onClick={toggle}
      >
        {group.short ?? group.label}
        <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden>
          <path d="M2.5 4 6 7.5 9.5 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      {pos && (
        <div id={panelId} className="site-tab-panel card" style={pos}>
          {group.children.map((c) => (
            <Link
              key={c.href}
              href={c.href}
              className="site-menu-item"
              aria-current={linkActive(c.href, current, pathname) ? "page" : undefined}
              onClick={(e) => confirmLeave(e) && setPos(null)}
            >
              {c.short ?? c.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
