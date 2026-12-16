"use client";

import { useEffect, useState } from "react";

import { DeviceCheck } from "@/components/DeviceCheck";
import { getDevice, type DeviceInfo } from "@/lib/device";
import { loadQuestionVolume } from "@/lib/question-speech";

/**
 * Set by the course map's check just before it opens a lesson, and used up
 * by that lesson, so the student is not asked twice in a row.
 */
const JUST_CHECKED_KEY = "opic-mock:learn-just-checked";
const JUST_CHECKED_MS = 2 * 60 * 1000;

export function markLessonChecked(): void {
  try {
    sessionStorage.setItem(JUST_CHECKED_KEY, String(Date.now()));
  } catch {
    /* storage blocked: the lesson asks again */
  }
}

function consumeJustChecked(): boolean {
  try {
    const at = Number(sessionStorage.getItem(JUST_CHECKED_KEY));
    sessionStorage.removeItem(JUST_CHECKED_KEY);
    return Number.isFinite(at) && at > 0 && Date.now() - at < JUST_CHECKED_MS;
  } catch {
    return false;
  }
}

/**
 * Shows the speaker and microphone check every time a lesson is opened —
 * starting, continuing, or picking a lesson — unless the student has just
 * done it on the course map.
 */
export function LessonGate({ children }: { children: React.ReactNode }) {
  // null until read in the browser, so server and client render the same.
  const [checked, setChecked] = useState<boolean | null>(null);
  const [volume, setVolume] = useState(1);
  const [device, setDevice] = useState<DeviceInfo>({ ios: false, android: false, mobile: false });
  const [whisperAvailable, setWhisperAvailable] = useState<boolean | null>(null);

  useEffect(() => {
    const done = consumeJustChecked();
    setChecked(done);
    setVolume(loadQuestionVolume());
    setDevice(getDevice());
    if (!done) {
      fetch("/api/transcribe")
        .then((r) => (r.ok ? r.json() : { available: false }))
        .then((d: { available?: boolean }) => setWhisperAvailable(Boolean(d.available)))
        .catch(() => setWhisperAvailable(false));
    }
  }, []);

  if (checked === null) return null;
  if (checked) return <>{children}</>;

  return (
    <div className="card" style={{ padding: "1.5rem" }}>
      <DeviceCheck
        context="course"
        headingLevel="h2"
        volume={volume}
        onVolumeChange={setVolume}
        whisperAvailable={whisperAvailable}
        mobile={device.mobile}
        ios={device.ios}
        onContinue={() => {
          setChecked(true);
          window.scrollTo({ top: 0 });
        }}
      />
    </div>
  );
}
