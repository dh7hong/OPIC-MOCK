"use client";

import { useState } from "react";

import {
  SURVEY_SECTIONS,
  type Survey,
  type SurveyLanguage,
  surveyComplete,
  DEFAULT_SURVEY,
  localizedSection,
} from "@/lib/survey";

interface Props {
  value: Survey;
  onChange: (next: Survey) => void;
  onContinue: () => void;
}

/** Options that cannot be combined with any other choice in their question. */
const EXCLUSIVE: Partial<Record<keyof Survey, string>> = { sports: "none", english: "rarely" };

const TEXT = {
  en: {
    heading: "Background survey",
    intro: (n: number) =>
      `The real OPIc builds your question set from this survey, and so does this mock. Answer all ${n} questions honestly — you will be asked to speak at length about whatever you select here.`,
    min: (n: number) => `Select at least ${n}.`,
    continue: "Continue",
    sample: "Use a sample profile",
    done: (n: number) => `All ${n} questions answered.`,
    progress: (a: number, n: number) =>
      `${a} of ${n} answered — every question needs an answer before the exam can be built.`,
  },
  ko: {
    heading: "배경 설문",
    intro: (n: number) =>
      `실제 OPIc처럼 이 모의고사도 설문 답변을 바탕으로 질문을 만들어요. ${n}개 질문에 모두 솔직하게 답하세요. 여기서 고른 주제에 대해 길게 말하게 돼요. 설문은 한국어로 보여도 시험 질문은 영어로 나와요.`,
    min: (n: number) => `${n}개 이상 고르세요.`,
    continue: "계속",
    sample: "예시 프로필 사용하기",
    done: (n: number) => `${n}개 질문에 모두 답했어요.`,
    progress: (a: number, n: number) =>
      `${n}개 중 ${a}개 답변 완료 — 모든 질문에 답해야 시험을 만들 수 있어요.`,
  },
} as const;

export function SurveyForm({ value, onChange, onContinue }: Props) {
  const [lang, setLang] = useState<SurveyLanguage>("en");
  const t = TEXT[lang];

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
      <header style={{ marginBottom: "1.75rem" }} lang={lang}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "1rem",
            flexWrap: "wrap",
            marginBottom: "0.5rem",
          }}
        >
          <h1 style={{ fontSize: "1.5rem", fontWeight: 600, margin: 0 }}>{t.heading}</h1>
          <div role="group" aria-label="Survey language / 설문 언어" style={{ display: "flex", gap: "0.4rem" }}>
            <button type="button" className="chip" lang="en" aria-pressed={lang === "en"} onClick={() => setLang("en")}>
              English
            </button>
            <button type="button" className="chip" lang="ko" aria-pressed={lang === "ko"} onClick={() => setLang("ko")}>
              한국어
            </button>
          </div>
        </div>
        <p style={{ margin: 0, color: "var(--text-secondary)", maxWidth: "62ch" }}>
          {t.intro(SURVEY_SECTIONS.length)}
        </p>
      </header>

      <div style={{ display: "grid", gap: "1rem" }} lang={lang}>
        {SURVEY_SECTIONS.map((base) => {
          const section = localizedSection(base, lang);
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
                  {t.min(section.min)}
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
          {t.continue}
        </button>
        <button type="button" className="btn btn-ghost" onClick={() => onChange(DEFAULT_SURVEY)}>
          {t.sample}
        </button>
        <span style={{ fontSize: "0.8125rem", color: "var(--text-muted)" }} aria-live="polite">
          {ready ? t.done(SURVEY_SECTIONS.length) : t.progress(answered, SURVEY_SECTIONS.length)}
        </span>
      </div>
    </div>
  );
}
