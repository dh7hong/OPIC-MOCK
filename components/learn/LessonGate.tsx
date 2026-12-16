"use client";

import { useEffect, useState } from "react";

import { DeviceCheck } from "@/components/DeviceCheck";
import { getDevice, type DeviceInfo } from "@/lib/device";
import { loadQuestionVolume } from "@/lib/question-speech";

/** Set once the speaker and microphone have been checked this browser session. */
const CHECKED_KEY = "opic-mock:learn-device-checked";

/**
 * Shows the speaker and microphone check before a lesson, once per browser
 * session, so moving on to the next lesson does not ask again.
 */
export function LessonGate({ children }: { children: React.ReactNode }) {
  // null until read in the browser, so server and client render the same.
  const [checked, setChecked] = useState<boolean | null>(null);
  const [volume, setVolume] = useState(1);
  const [device, setDevice] = useState<DeviceInfo>({ ios: false, android: false, mobile: false });
  const [whisperAvailable, setWhisperAvailable] = useState<boolean | null>(null);

  useEffect(() => {
    let done = false;
    try {
      done = sessionStorage.getItem(CHECKED_KEY) === "1";
    } catch {
      /* storage blocked: check every time */
    }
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
    <DeviceCheck
      context="course"
      volume={volume}
      onVolumeChange={setVolume}
      whisperAvailable={whisperAvailable}
      mobile={device.mobile}
      ios={device.ios}
      onContinue={() => {
        try {
          sessionStorage.setItem(CHECKED_KEY, "1");
        } catch {
          /* storage blocked */
        }
        setChecked(true);
        window.scrollTo({ top: 0 });
      }}
    />
  );
}
