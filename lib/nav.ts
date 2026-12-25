import { PRACTICE_TYPES } from "./practice";

/** The site's pages, shared by the three-bar menu and the tab bar. */
export type NavLink = { href: string; label: string; short?: string };
export type NavGroup = { label: string; short?: string; href: string; children: NavLink[] };
export type NavItem = NavLink | NavGroup;

export const NAV_ITEMS: NavItem[] = [
  { href: "/exam", label: "OPIc Mock Exam (ENG)", short: "Mock Exam (ENG)" },
  { href: "/exam/korean", label: "OPIc Mock Exam (KOR)", short: "Mock Exam (KOR)" },
  {
    label: "Practice by Question Type",
    short: "Practice by Type",
    href: "/practice",
    children: [
      { href: "/practice", label: "All question types", short: "All types" },
      ...PRACTICE_TYPES.map((p) => ({ href: `/practice/${p.slug}`, label: p.label })),
    ],
  },
  { href: "/learn", label: "OPIc English Full Course", short: "Full Course" },
  {
    label: "View Results",
    short: "Results",
    href: "/history",
    children: [
      { href: "/history", label: "View Results (ENG)", short: "English exam" },
      { href: "/history?mode=ko", label: "View Results (KOR)", short: "Korean exam" },
      { href: "/history?mode=practice", label: "View Results (Practice)", short: "Practice" },
    ],
  },
  { href: "/profile", label: "Profile" },
];

export const ADMIN_NAV: NavItem[] = [{ href: "/admin", label: "Admin Dashboard", short: "Admin" }];

export function isGroup(item: NavItem): item is NavGroup {
  return "children" in item;
}

/** The current location as nav hrefs spell it: path plus a meaningful ?mode=. */
export function currentHref(pathname: string, mode: string | null): string {
  return `${pathname}${mode === "ko" || mode === "practice" ? `?mode=${mode}` : ""}`;
}

/** Whether a link is the current page, or (for a section) contains it. */
export function linkActive(href: string, current: string, pathname: string): boolean {
  if (href === current) return true;
  // Sections own their sub-pages: /admin/students/x is under Admin, /learn/3 under the course.
  return (href === "/admin" || href === "/learn") && pathname.startsWith(`${href}/`);
}

export function groupActive(group: NavGroup, current: string, pathname: string): boolean {
  return group.children.some((c) => linkActive(c.href, current, pathname)) ||
    (group.href === "/practice" && pathname.startsWith("/practice/")) ||
    (group.href === "/history" && pathname.startsWith("/results/"));
}
