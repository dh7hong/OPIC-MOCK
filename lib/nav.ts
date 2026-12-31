import { PRACTICE_TYPES } from "./practice";

/** The site's pages, shared by the three-bar menu and the tab bar. */
export type NavLink = { href: string; label: string; short?: string };
export type NavGroup = {
  label: string;
  short?: string;
  href: string;
  children: NavLink[];
  /** In the tab bar, list the children in a dropdown instead of a second row. */
  dropdown?: boolean;
};
export type NavItem = NavLink | NavGroup;

/** The one tab visitors see without signing in. */
const REVIEWS: NavItem = { href: "/reviews", label: "Reviews" };

export const NAV_ITEMS: NavItem[] = [
  {
    label: "Mock Exam",
    href: "/exam",
    dropdown: true,
    children: [
      { href: "/exam", label: "OPIc Mock Exam (ENG)", short: "Mock Exam (ENG)" },
      { href: "/exam/korean", label: "OPIc Mock Exam (KOR)", short: "Mock Exam (KOR)" },
    ],
  },
  {
    label: "Practice by Question Type",
    short: "Practice by Type",
    href: "/practice",
    children: [
      { href: "/practice", label: "All question types", short: "All types" },
      ...PRACTICE_TYPES.map((p) => ({ href: `/practice/${p.slug}`, label: p.label })),
    ],
  },
  {
    label: "Course",
    href: "/learn",
    dropdown: true,
    children: [
      { href: "/learn", label: "OPIc English Novice Course", short: "Novice Course" },
      { href: "/learn/intermediate", label: "OPIc English Intermediate Course", short: "Intermediate Course" },
      { href: "/learn/advanced", label: "OPIc English Advanced Full Course", short: "Advanced Course" },
    ],
  },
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
  REVIEWS,
  { href: "/profile", label: "Profile" },
];

/** The administrator's pages. Only the master account can open the last two. */
const ADMIN_NAV: NavItem = {
  label: "Admin Dashboard",
  short: "Admin",
  href: "/admin",
  children: [
    { href: "/admin", label: "Students" },
    { href: "/admin/instructors", label: "Instructors" },
    { href: "/admin/accounts", label: "Accounts & Passwords" },
  ],
};
const INSTRUCTOR_NAV: NavItem = { href: "/admin", label: "My Students" };

export type NavRole = "guest" | "user" | "instructor" | "admin";

export function navFor(role: NavRole): NavItem[] {
  if (role === "guest") return [REVIEWS];
  if (role === "admin") return [ADMIN_NAV, ...NAV_ITEMS];
  if (role === "instructor") return [INSTRUCTOR_NAV, ...NAV_ITEMS];
  return NAV_ITEMS;
}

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
  // Sections own their sub-pages: /admin/students/x is under Admin, /learn/3 under the
  // Novice Course, and /learn/advanced/3 under the advanced one only (likewise intermediate).
  if (href === "/admin") return pathname.startsWith("/admin/students/");
  if (href === "/learn/intermediate" || href === "/learn/advanced") return pathname.startsWith(`${href}/`);
  return href === "/learn" && pathname.startsWith("/learn/") && !/^\/learn\/(intermediate|advanced)(\/|$)/.test(pathname);
}

export function groupActive(group: NavGroup, current: string, pathname: string): boolean {
  return group.children.some((c) => linkActive(c.href, current, pathname)) ||
    (group.href === "/practice" && pathname.startsWith("/practice/")) ||
    (group.href === "/history" && pathname.startsWith("/results/"));
}
