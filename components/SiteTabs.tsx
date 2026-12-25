"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";

import { confirmLeave } from "@/lib/nav-guard";
import { ADMIN_NAV, NAV_ITEMS, currentHref, groupActive, isGroup, linkActive } from "@/lib/nav";

/**
 * Tabs under the header with every page in the menu. A section with sub-pages
 * (practice types, results) shows them as a second row while it is open.
 */
export function SiteTabs({ isAdmin = false }: { isAdmin?: boolean }) {
  const pathname = usePathname();
  const current = currentHref(pathname, useSearchParams().get("mode"));
  const items = isAdmin ? [...ADMIN_NAV, ...NAV_ITEMS] : NAV_ITEMS;
  const openGroup = items.filter(isGroup).find((g) => groupActive(g, current, pathname));

  return (
    <div className="site-tabs no-print">
      <nav className="site-tabs-row" aria-label="Sections">
        {items.map((item) => {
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
      {openGroup && (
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
