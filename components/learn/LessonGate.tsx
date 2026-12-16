"use client";

import { useEffect, useState } from "react";

import { DeviceCheck } from "@/components/DeviceCheck";
import { getDevice, type DeviceInfo } from "@/lib/device";
import { deviceCheckedThisLogin, markDeviceChecked } from "@/lib/learn/device-check";
import { loadQuestionVolume } from "@/lib/question-speech";

/**
 * Shows the speaker and microphone check before a lesson only if it has not
 * been done during this login. Once done, every lesson opens straight away
 * and plays at the volume chosen then.
 */
export function LessonGate({ sessionId, children }: { sessionId: string; children: React.ReactNode }) {
  // null until read in the browser, so server and client render the same.
  const [checked, setChecked] = useState<boolean | null>(null);
  const [volume, setVolume] = useState(1);
  const [device, setDevice] = useState<DeviceInfo>({ ios: false, android: false, mobile: false });
  const [whisperAvailable, setWhisperAvailable] = useState<boolean | null>(null);

  useEffect(() => {
    const done = deviceCheckedThisLogin(sessionId);
    setChecked(done);
    if (done) return;
    setVolume(loadQuestionVolume());
    setDevice(getDevice());
    fetch("/api/transcribe")
      .then((r) => (r.ok ? r.json() : { available: false }))
      .then((d: { available?: boolean }) => setWhisperAvailable(Boolean(d.available)))
      .catch(() => setWhisperAvailable(false));
  }, [sessionId]);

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
          markDeviceChecked(sessionId);
          setChecked(true);
          window.scrollTo({ top: 0 });
        }}
      />
    </div>
  );
}
