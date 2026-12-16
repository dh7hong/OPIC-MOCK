"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import { DeviceCheck } from "@/components/DeviceCheck";
import { getDevice, type DeviceInfo } from "@/lib/device";
import { loadQuestionVolume } from "@/lib/question-speech";
import { markLessonChecked } from "./LessonGate";

/**
 * The speaker and microphone check on the course map. Its button starts or
 * continues the course, so every visit begins with a check.
 */
export function CourseStart({
  href,
  label,
}: {
  href: string;
  label: { en: string; ko: string };
}) {
  const router = useRouter();
  const [volume, setVolume] = useState(1);
  const [device, setDevice] = useState<DeviceInfo>({ ios: false, android: false, mobile: false });
  const [whisperAvailable, setWhisperAvailable] = useState<boolean | null>(null);

  useEffect(() => {
    setVolume(loadQuestionVolume());
    setDevice(getDevice());
    fetch("/api/transcribe")
      .then((r) => (r.ok ? r.json() : { available: false }))
      .then((d: { available?: boolean }) => setWhisperAvailable(Boolean(d.available)))
      .catch(() => setWhisperAvailable(false));
  }, []);

  return (
    <div className="card" style={{ padding: "1.5rem" }}>
      <DeviceCheck
        context="course"
        headingLevel="h2"
        continueLabel={label}
        volume={volume}
        onVolumeChange={setVolume}
        whisperAvailable={whisperAvailable}
        mobile={device.mobile}
        ios={device.ios}
        onContinue={() => {
          // The lesson page skips its own check when arriving from here.
          markLessonChecked();
          router.push(href);
        }}
      />
    </div>
  );
}
