import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { Suspense } from "react";

import "./globals.css";
import { ThemeToggle } from "@/components/ThemeToggle";
import { SiteMenu } from "@/components/SiteMenu";
import { SiteTabs } from "@/components/SiteTabs";
import { getCurrentUser } from "@/lib/auth";
import { logout } from "@/app/auth-actions";

export const metadata: Metadata = {
  title: "OPIc Mock Exam",
  description:
    "A full-length OPIc mock exam at difficulty 1–6, chosen before question 1 and again before question 7, with microphone answering, a 40-minute clock, and a certified-rater evaluation.",
  appleWebApp: { capable: true, title: "OPIc Mock", statusBarStyle: "default" },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  // Fill the screen behind notches and rounded corners; globals.css pads
  // content back in with the safe-area insets.
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fcfcfb" },
    { media: "(prefers-color-scheme: dark)", color: "#1a1a19" },
  ],
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const user = await getCurrentUser().catch(() => null);
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Applies the stored theme before first paint so there is no flash. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('opic-theme');if(t==='dark'||t==='light')document.documentElement.setAttribute('data-theme',t)}catch(e){}})()`,
          }}
        />
      </head>
      <body>
        <header
          className="no-print"
          style={{
            borderBottom: "1px solid var(--border)",
            background: "var(--surface-1)",
          }}
        >
          <nav className="site-nav">
            {user && (
              <Suspense fallback={null}>
                <SiteMenu role={user.role} />
              </Suspense>
            )}
            <Link
              href="/"
              className="site-title"
              style={{
                fontWeight: 650,
                textDecoration: "none",
                color: "var(--text-primary)",
                letterSpacing: "-0.01em",
              }}
            >
              OPIc Mock
            </Link>
            <span
              className="hide-narrow"
              style={{
                fontSize: "0.6875rem",
                padding: "0.15rem 0.45rem",
                borderRadius: 999,
                background: "var(--seq-100)",
                color: "var(--seq-650)",
                fontWeight: 650,
              }}
            >
              Difficulty 1–6
            </span>

            <div style={{ flex: 1 }} />

            {user ? (
              <>
                {user.role !== "user" && (
                  <Link href="/admin" className="nav-link hide-narrow">
                    {user.role === "admin" ? "Admin" : "My Students"}
                  </Link>
                )}
                <Link href="/profile" className="nav-user hide-narrow" title={user.email} style={{ textDecoration: "none" }}>
                  {user.name?.trim() || user.email}
                </Link>
                <form action={logout} style={{ display: "contents" }}>
                  <button type="submit" className="nav-link">
                    Sign out
                  </button>
                </form>
              </>
            ) : (
              <>
                <Link href="/login" className="nav-link">
                  Sign in
                </Link>
                <Link
                  href="/signup"
                  className="btn btn-primary"
                  style={{ padding: "0.4rem 0.85rem", whiteSpace: "nowrap" }}
                >
                  Sign up
                </Link>
              </>
            )}
            <ThemeToggle />
          </nav>
        </header>
        {user && (
          <Suspense fallback={null}>
            <SiteTabs role={user.role} />
          </Suspense>
        )}
        {children}
      </body>
    </html>
  );
}
