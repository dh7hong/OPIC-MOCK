"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import { DeviceCheck } from "./DeviceCheck";
import { getDevice, type DeviceInfo } from "@/lib/device";
import { loadQuestionVolume } from "@/lib/question-speech";

/**
 * The speaker and microphone check shown right after signing in. The volume
 * chosen here is saved in the browser and used for every exam question and
 * all lesson audio.
 */
export function SignInCheck() {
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
    <DeviceCheck
      context="signin"
      volume={volume}
      onVolumeChange={setVolume}
      whisperAvailable={whisperAvailable}
      mobile={device.mobile}
      ios={device.ios}
      onContinue={() => router.push("/")}
    />
  );
}
