"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { DeviceCheck } from "@/components/DeviceCheck";
import { getDevice, type DeviceInfo } from "@/lib/device";
import { deviceCheckedThisLogin, markDeviceChecked } from "@/lib/learn/device-check";
import { loadQuestionVolume } from "@/lib/question-speech";

/**
 * Starts or continues the course from the course map. The first time in a
 * login it does so through the speaker and microphone check; after that it is
 * a plain button, with the check one click away if the student wants it.
 */
export function CourseStart({
  sessionId,
  href,
  label,
}: {
  sessionId: string;
  href: string;
  label: { en: string; ko: string };
}) {
  const router = useRouter();
  // null until read in the browser, so server and client render the same.
  const [showCheck, setShowCheck] = useState<boolean | null>(null);
  const [volume, setVolume] = useState(1);
  const [device, setDevice] = useState<DeviceInfo>({ ios: false, android: false, mobile: false });
  const [whisperAvailable, setWhisperAvailable] = useState<boolean | null>(null);

  useEffect(() => {
    setShowCheck(!deviceCheckedThisLogin(sessionId));
    setVolume(loadQuestionVolume());
    setDevice(getDevice());
    fetch("/api/transcribe")
      .then((r) => (r.ok ? r.json() : { available: false }))
      .then((d: { available?: boolean }) => setWhisperAvailable(Boolean(d.available)))
      .catch(() => setWhisperAvailable(false));
  }, [sessionId]);

  if (showCheck === null) return null;

  if (!showCheck) {
    return (
      <div style={{ display: "flex", gap: "1rem", alignItems: "center", flexWrap: "wrap" }}>
        <Link href={href} className="btn btn-primary" style={{ padding: "0.7rem 1.4rem" }}>
          {label.en} · <span lang="ko">{label.ko}</span>
        </Link>
        <button
          type="button"
          className="btn btn-ghost"
          onClick={() => setShowCheck(true)}
          style={{ fontSize: "0.875rem" }}
        >
          Check speaker and microphone again · <span lang="ko">다시 확인</span>
        </button>
      </div>
    );
  }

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
          markDeviceChecked(sessionId);
          router.push(href);
        }}
      />
    </div>
  );
}
