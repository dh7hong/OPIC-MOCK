"use client";

import Link from "next/link";
import { useActionState, useState } from "react";

import { login, signup, type AuthFormState } from "@/app/auth-actions";
import { Flag } from "@/components/Flag";

export type InstructorOption = { id: string; name: string; flag: string | null };

export function AuthForm({
  mode,
  next,
  instructors = [],
}: {
  mode: "login" | "signup";
  next: string;
  instructors?: InstructorOption[];
}) {
  const [state, action, pending] = useActionState<AuthFormState, FormData>(
    mode === "login" ? login : signup,
    undefined,
  );
  const [showPassword, setShowPassword] = useState(false);
  const [instructor, setInstructor] = useState("");
  const fe = state?.fieldErrors ?? {};
  const isSignup = mode === "signup";
  const otherHref = `${isSignup ? "/login" : "/signup"}${next ? `?next=${encodeURIComponent(next)}` : ""}`;

  return (
    <main className="auth-shell">
      <div className="card auth-card">
        <h1 style={{ fontSize: "1.375rem", fontWeight: 650, margin: "0 0 0.35rem" }}>
          {isSignup ? "Create your account" : "Sign in"}
        </h1>
        <p style={{ margin: "0 0 1.5rem", color: "var(--text-secondary)", fontSize: "0.9375rem" }}>
          {isSignup
            ? "Your attempts, scores, and progress can be seen by you, your instructor, and the administrator."
            : "Sign in to take the exam and see your past results."}
        </p>

        {state?.error && (
          <p role="alert" className="auth-error">
            {state.error}
          </p>
        )}

        <form action={action} noValidate>
          <input type="hidden" name="next" value={next} />

          {isSignup && (
            <Field label="Student name" error={fe.name} htmlFor="name">
              <input
                id="name"
                name="name"
                type="text"
                autoComplete="name"
                required
                maxLength={80}
                defaultValue={state?.name ?? ""}
                aria-invalid={Boolean(fe.name)}
                className="field-input"
              />
            </Field>
          )}

          {isSignup && (
            <fieldset style={{ border: 0, padding: 0, margin: "0 0 1rem" }} aria-describedby={fe.instructor ? "instructor-error" : undefined}>
              <legend style={{ padding: 0, fontWeight: 550, fontSize: "0.875rem", marginBottom: "0.35rem" }}>Instructor</legend>
              <div style={{ display: "grid", gap: "0.5rem" }}>
                {instructors.map((i) => (
                  <label key={i.id} className="instructor-option">
                    <input
                      type="radio"
                      name="instructor"
                      value={i.id}
                      required
                      checked={instructor === i.id}
                      onChange={() => setInstructor(i.id)}
                    />
                    <Flag code={i.flag} />
                    {i.name}
                  </label>
                ))}
              </div>
              {fe.instructor && (
                <p id="instructor-error" style={{ margin: "0.35rem 0 0", fontSize: "0.8125rem", color: "var(--critical)" }}>
                  {fe.instructor}
                </p>
              )}
            </fieldset>
          )}

          <Field label="Email" error={fe.email} htmlFor="email">
            <input
              id="email"
              name="email"
              type="email"
              inputMode="email"
              autoComplete={isSignup ? "email" : "username"}
              autoCapitalize="none"
              autoCorrect="off"
              spellCheck={false}
              required
              defaultValue={state?.email ?? ""}
              aria-invalid={Boolean(fe.email)}
              className="field-input"
            />
          </Field>

          <Field
            label="Password"
            error={fe.password}
            htmlFor="password"
            hint={isSignup ? "At least 8 characters." : undefined}
          >
            <input
              id="password"
              name="password"
              type={showPassword ? "text" : "password"}
              autoComplete={isSignup ? "new-password" : "current-password"}
              autoCapitalize="none"
              autoCorrect="off"
              spellCheck={false}
              required
              minLength={isSignup ? 8 : undefined}
              aria-invalid={Boolean(fe.password)}
              className="field-input"
            />
          </Field>

          {isSignup && (
            <Field label="Confirm password" error={fe.confirm} htmlFor="confirm">
              <input
                id="confirm"
                name="confirm"
                type={showPassword ? "text" : "password"}
                autoComplete="new-password"
                autoCapitalize="none"
                autoCorrect="off"
                spellCheck={false}
                required
                aria-invalid={Boolean(fe.confirm)}
                className="field-input"
              />
            </Field>
          )}

          <label
            style={{
              display: "flex",
              gap: "0.5rem",
              alignItems: "center",
              fontSize: "0.875rem",
              color: "var(--text-secondary)",
              margin: "0.25rem 0 1.25rem",
              cursor: "pointer",
            }}
          >
            <input
              type="checkbox"
              checked={showPassword}
              onChange={(e) => setShowPassword(e.target.checked)}
            />
            Show password
          </label>

          <p style={{ margin: "0 0 1rem", fontSize: "0.8125rem", color: "var(--text-muted)" }}>
            The site administrator can see student passwords. Use one you do not use anywhere else.
          </p>

          <button
            type="submit"
            className="btn btn-primary"
            disabled={pending}
            style={{ width: "100%", padding: "0.75rem 1rem", fontSize: "0.9375rem" }}
          >
            {pending ? (isSignup ? "Creating account…" : "Signing in…") : isSignup ? "Create account" : "Sign in"}
          </button>
        </form>

        <p style={{ margin: "1.25rem 0 0", fontSize: "0.875rem", color: "var(--text-secondary)", textAlign: "center" }}>
          {isSignup ? "Already have an account? " : "New here? "}
          <Link href={otherHref} style={{ color: "var(--seq-550)", fontWeight: 600 }}>
            {isSignup ? "Sign in" : "Create an account"}
          </Link>
        </p>
      </div>
    </main>
  );
}

function Field({
  label,
  error,
  hint,
  htmlFor,
  children,
}: {
  label: string;
  error?: string;
  hint?: string;
  htmlFor: string;
  children: React.ReactNode;
}) {
  return (
    <div style={{ marginBottom: "1rem" }}>
      <label htmlFor={htmlFor} style={{ display: "block", fontWeight: 550, fontSize: "0.875rem", marginBottom: "0.35rem" }}>
        {label}
      </label>
      {children}
      {error ? (
        <p style={{ margin: "0.35rem 0 0", fontSize: "0.8125rem", color: "var(--critical)" }}>{error}</p>
      ) : hint ? (
        <p style={{ margin: "0.35rem 0 0", fontSize: "0.8125rem", color: "var(--text-muted)" }}>{hint}</p>
      ) : null}
    </div>
  );
}
