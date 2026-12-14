"use client";

import { SURVEY_SECTIONS, type Survey, surveyComplete, DEFAULT_SURVEY } from "@/lib/survey";

interface Props {
  value: Survey;
  onChange: (next: Survey) => void;
  onContinue: () => void;
}

/** Options that cannot be combined with any other choice in their question. */
const EXCLUSIVE: Partial<Record<keyof Survey, string>> = { sports: "none", english: "rarely" };

export function SurveyForm({ value, onChange, onContinue }: Props) {
  const toggle = (sectionKey: keyof Survey, option: string, multi: boolean) => {
    const current = value[sectionKey] ?? [];
    let next: string[];
    if (multi) {
      next = current.includes(option)
        ? current.filter((v) => v !== option)
        : [...current, option];
      // e.g. "I do not exercise regularly" rules out every sport.
      const exclusive = EXCLUSIVE[sectionKey];
      if (exclusive) {
        if (option === exclusive && next.includes(exclusive)) next = [exclusive];
        else if (option !== exclusive) next = next.filter((v) => v !== exclusive);
      }
    } else {
      next = [option];
    }
    onChange({ ...value, [sectionKey]: next });
  };

  const ready = surveyComplete(value);
  const answered = SURVEY_SECTIONS.filter((sec) => (value[sec.key] ?? []).length >= sec.min).length;

  return (
    <div>
      <header style={{ marginBottom: "1.75rem" }}>
        <h1 style={{ fontSize: "1.5rem", fontWeight: 600, margin: "0 0 0.5rem" }}>
          Background survey
        </h1>
        <p style={{ margin: 0, color: "var(--text-secondary)", maxWidth: "62ch" }}>
          The real OPIc builds your question set from this survey, and so does this mock. Answer
          all {SURVEY_SECTIONS.length} questions honestly — you will be asked to speak at length about
          whatever you select here.
        </p>
      </header>

      <div style={{ display: "grid", gap: "1rem" }}>
        {SURVEY_SECTIONS.map((section) => {
          const chosen = value[section.key] ?? [];
          const unmet = chosen.length < section.min;
          return (
            <fieldset
              key={section.key}
              className="card"
              style={{ padding: "1.125rem 1.25rem", border: "1px solid var(--border)", margin: 0 }}
            >
              <legend style={{ padding: "0 0.4rem", fontSize: "0.75rem", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.06em" }}>
                {section.title}
              </legend>
              <p style={{ margin: "0 0 0.875rem", fontWeight: 500 }}>{section.prompt}</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                {section.options.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    className="chip"
                    aria-pressed={chosen.includes(opt.value)}
                    onClick={() => toggle(section.key, opt.value, section.multi)}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
              {unmet && (
                <p style={{ margin: "0.75rem 0 0", fontSize: "0.8125rem", color: "var(--text-muted)" }}>
                  Select at least {section.min}.
                </p>
              )}
            </fieldset>
          );
        })}
      </div>

      <div
        style={{
          display: "flex",
          gap: "0.75rem",
          alignItems: "center",
          marginTop: "1.5rem",
          flexWrap: "wrap",
        }}
      >
        <button type="button" className="btn btn-primary" disabled={!ready} onClick={onContinue}>
          Continue
        </button>
        <button type="button" className="btn btn-ghost" onClick={() => onChange(DEFAULT_SURVEY)}>
          Use a sample profile
        </button>
        <span style={{ fontSize: "0.8125rem", color: "var(--text-muted)" }} aria-live="polite">
          {ready
            ? `All ${SURVEY_SECTIONS.length} questions answered.`
            : `${answered} of ${SURVEY_SECTIONS.length} answered — every question needs an answer before the exam can be built.`}
        </span>
      </div>
    </div>
  );
}
