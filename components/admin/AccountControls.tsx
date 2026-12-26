"use client";

import { useActionState, useState, useTransition } from "react";

import {
  addInstructor,
  assignInstructor,
  removeInstructor,
  resetPassword,
  revealPassword,
  type InstructorFormState,
} from "@/app/admin/actions";
import { FLAGS } from "@/components/Flag";

const small = { padding: "0.25rem 0.55rem", fontSize: "0.75rem" } as const;
const failed = "Something went wrong. Try again.";

/** One student's password: hidden until asked for, with a way to set a new one. */
export function PasswordCell({ userId, who, onFile }: { userId: string; who: string; onFile: boolean }) {
  const [password, setPassword] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [confirming, setConfirming] = useState(false);
  const [pending, start] = useTransition();

  const run = (action: typeof revealPassword) =>
    start(async () => {
      setMessage(null);
      try {
        const r = await action(userId);
        if (r.password !== undefined) setPassword(r.password);
        else setMessage(r.error ?? failed);
      } catch {
        setMessage(failed);
      }
      setConfirming(false);
    });

  return (
    <div style={{ display: "flex", gap: "0.5rem", alignItems: "center", flexWrap: "wrap" }}>
      <span className="mono" style={{ minWidth: "7.5rem", overflowWrap: "anywhere" }}>
        {password ?? (onFile ? "••••••••" : <span style={{ color: "var(--text-muted)" }}>not on file</span>)}
      </span>
      {password !== null ? (
        <button type="button" className="btn btn-ghost" style={small} onClick={() => setPassword(null)}>Hide</button>
      ) : (
        onFile && (
          <button type="button" className="btn btn-secondary" style={small} disabled={pending} onClick={() => run(revealPassword)} aria-label={`Show the password of ${who}`}>
            Show
          </button>
        )
      )}
      {confirming ? (
        <>
          <button type="button" className="btn btn-danger" style={small} disabled={pending} onClick={() => run(resetPassword)}>
            {pending ? "Setting…" : "Replace their password"}
          </button>
          <button type="button" className="btn btn-ghost" style={small} onClick={() => setConfirming(false)}>Cancel</button>
        </>
      ) : (
        <button type="button" className="btn btn-ghost" style={small} onClick={() => setConfirming(true)} aria-label={`Set a new password for ${who}`}>
          Set new
        </button>
      )}
      {message && <span role="alert" style={{ fontSize: "0.75rem", color: "var(--critical)" }}>{message}</span>}
    </div>
  );
}

export function InstructorSelect({ studentId, who, value, options }: { studentId: string; who: string; value: string; options: { id: string; name: string }[] }) {
  const [pending, start] = useTransition();
  const [error, setError] = useState<string | null>(null);
  return (
    <>
      <select
        className="field-input"
        style={{ minHeight: 36, padding: "0.3rem 0.5rem", fontSize: "0.875rem", minWidth: 140 }}
        aria-label={`Instructor of ${who}`}
        value={value}
        disabled={pending}
        onChange={(e) => {
          const id = e.target.value;
          start(async () => {
            const r = await assignInstructor(studentId, id).catch(() => ({ error: failed }));
            setError(r.error ?? null);
          });
        }}
      >
        {!value && <option value="">Not assigned</option>}
        {options.map((o) => (
          <option key={o.id} value={o.id}>{o.name}</option>
        ))}
      </select>
      {error && <div role="alert" style={{ fontSize: "0.75rem", color: "var(--critical)" }}>{error}</div>}
    </>
  );
}

export function AddInstructorForm() {
  const [state, action, pending] = useActionState<InstructorFormState, FormData>(addInstructor, undefined);
  const label = { display: "block", fontWeight: 550, fontSize: "0.875rem", marginBottom: "0.35rem" } as const;
  return (
    <form action={action}>
      <div style={{ display: "grid", gap: "0.875rem", gridTemplateColumns: "repeat(auto-fit, minmax(min(200px, 100%), 1fr))", alignItems: "end" }}>
        <div>
          <label htmlFor="ins-name" style={label}>Name</label>
          <input id="ins-name" name="name" className="field-input" required maxLength={80} defaultValue={state?.name ?? ""} autoComplete="off" />
        </div>
        <div>
          <label htmlFor="ins-email" style={label}>Email</label>
          <input id="ins-email" name="email" type="email" className="field-input" required defaultValue={state?.email ?? ""} autoComplete="off" />
        </div>
        <div>
          <label htmlFor="ins-flag" style={label}>Flag</label>
          <select id="ins-flag" name="flag" className="field-input" key={state?.flag ?? "none"} defaultValue={state?.flag ?? ""}>
            <option value="">None</option>
            {Object.entries(FLAGS).map(([code, name]) => (
              <option key={code} value={code}>{name}</option>
            ))}
          </select>
        </div>
        <button type="submit" className="btn btn-primary" disabled={pending} style={{ minHeight: 44 }}>
          {pending ? "Adding…" : "Add instructor"}
        </button>
      </div>
      {state?.error && <p role="alert" className="auth-error" style={{ margin: "0.875rem 0 0" }}>{state.error}</p>}
      {state?.done && (
        <p role="status" style={{ margin: "0.875rem 0 0", fontSize: "0.875rem" }}>
          {state.done}{" "}
          {state.password && <strong className="mono" style={{ userSelect: "all" }}>{state.password}</strong>}
        </p>
      )}
    </form>
  );
}

export function InstructorActions({ id, name }: { id: string; name: string }) {
  const [ask, setAsk] = useState<"reset" | "remove" | null>(null);
  const [password, setPassword] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [pending, start] = useTransition();

  const confirm = () =>
    start(async () => {
      setError(null);
      try {
        if (ask === "reset") {
          const r = await resetPassword(id);
          if (r.password) setPassword(r.password);
          else setError(r.error ?? failed);
        } else {
          const r = await removeInstructor(id);
          if (r.error) setError(r.error);
        }
      } catch {
        setError(failed);
      }
      setAsk(null);
    });

  return (
    <div style={{ display: "flex", gap: "0.4rem", flexWrap: "wrap", alignItems: "center" }}>
      {password && <span style={{ fontSize: "0.8125rem" }}>New password (shown once): <strong className="mono" style={{ userSelect: "all" }}>{password}</strong></span>}
      {ask ? (
        <>
          <span style={{ fontSize: "0.8125rem", color: "var(--text-secondary)" }}>
            {ask === "reset" ? `Replace ${name}'s password and sign them out?` : `Remove ${name} as an instructor? Their students move to you.`}
          </span>
          <button type="button" className="btn btn-danger" style={small} disabled={pending} onClick={confirm}>{pending ? "Working…" : "Confirm"}</button>
          <button type="button" className="btn btn-ghost" style={small} onClick={() => setAsk(null)}>Cancel</button>
        </>
      ) : (
        <>
          <button type="button" className="btn btn-secondary" style={small} onClick={() => setAsk("reset")}>Set new password</button>
          <button type="button" className="btn btn-ghost" style={small} onClick={() => setAsk("remove")}>Remove</button>
        </>
      )}
      {error && <span role="alert" style={{ fontSize: "0.75rem", color: "var(--critical)" }}>{error}</span>}
    </div>
  );
}
