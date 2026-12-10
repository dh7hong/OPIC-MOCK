import type { Metadata } from "next";
import Link from "next/link";

import "./globals.css";
import { ThemeToggle } from "@/components/ThemeToggle";

export const metadata: Metadata = {
  title: "OPIc Mock Exam — Difficulty 6",
  description:
    "A full-length OPIc mock exam at the highest standard difficulty, with microphone answering, a 40-minute clock, and a certified-rater evaluation.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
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
          <nav
            style={{
              maxWidth: 1040,
              margin: "0 auto",
              padding: "0.75rem 1.25rem",
              display: "flex",
              alignItems: "center",
              gap: "1.25rem",
            }}
          >
            <Link
              href="/"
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
              style={{
                fontSize: "0.6875rem",
                padding: "0.15rem 0.45rem",
                borderRadius: 999,
                background: "var(--seq-100)",
                color: "var(--seq-650)",
                fontWeight: 650,
              }}
            >
              Difficulty 6 / 6
            </span>

            <div style={{ flex: 1 }} />

            <Link
              href="/history"
              style={{
                fontSize: "0.875rem",
                textDecoration: "none",
                color: "var(--text-secondary)",
              }}
            >
              History
            </Link>
            <Link
              href="/exam"
              className="btn btn-primary"
              style={{ padding: "0.4rem 0.85rem" }}
            >
              Take the exam
            </Link>
            <ThemeToggle />
          </nav>
        </header>
        {children}
      </body>
    </html>
  );
}
