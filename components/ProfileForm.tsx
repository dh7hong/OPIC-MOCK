"use client";

import { useActionState } from "react";

import { saveProfile, type ProfileFormState } from "@/app/auth-actions";

export function ProfileForm({ email, name, firstTime }: { email: string; name: string; firstTime: boolean }) {
  const [state, action, pending] = useActionState<ProfileFormState, FormData>(saveProfile, undefined);

  return (
    <main className="auth-shell">
      <div className="card auth-card">
        <h1 style={{ fontSize: "1.375rem", fontWeight: 650, margin: "0 0 0.35rem" }}>Profile</h1>
        <p style={{ margin: "0 0 1.5rem", color: "var(--text-secondary)", fontSize: "0.9375rem" }}>
          {firstTime
            ? "Enter the student name before you begin. It is used to label each exam attempt."
            : "The student name is used to label each exam attempt."}
        </p>

        {state?.error && (
          <p role="alert" className="auth-error">
            {state.error}
          </p>
        )}

        <form action={action} noValidate>
          <div style={{ marginBottom: "1rem" }}>
            <label htmlFor="name" style={{ display: "block", fontWeight: 550, fontSize: "0.875rem", marginBottom: "0.35rem" }}>
              Student name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              required
              maxLength={80}
              defaultValue={state?.name ?? name}
              aria-invalid={Boolean(state?.error)}
              className="field-input"
              autoFocus={firstTime}
            />
          </div>

          <div style={{ marginBottom: "1.25rem" }}>
            <label htmlFor="email" style={{ display: "block", fontWeight: 550, fontSize: "0.875rem", marginBottom: "0.35rem" }}>
              Email address
            </label>
            <input
              id="email"
              type="email"
              value={email}
              readOnly
              className="field-input"
              style={{ color: "var(--text-secondary)", background: "var(--surface-2)" }}
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary"
            disabled={pending}
            style={{ width: "100%", padding: "0.75rem 1rem", fontSize: "0.9375rem" }}
          >
            {pending ? "Saving…" : firstTime ? "Save and continue" : "Save"}
          </button>

          {state?.saved && (
            <p role="status" style={{ margin: "0.85rem 0 0", fontSize: "0.875rem", color: "var(--success-text)", textAlign: "center" }}>
              ✓ Saved
            </p>
          )}
        </form>
      </div>
    </main>
  );
}
