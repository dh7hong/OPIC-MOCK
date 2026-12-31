"use client";

import Link from "next/link";
import { useState } from "react";

import { REMINDER_COOKIE } from "@/lib/reviews";

const HIDE_SECONDS = 30 * 24 * 60 * 60;

export function ReminderBanner({ userId, instructorId, instructorName }: { userId: string; instructorId: string; instructorName: string }) {
  const [hidden, setHidden] = useState(false);
  if (hidden) return null;

  const close = () => {
    document.cookie = `${REMINDER_COOKIE}=${userId}; path=/; max-age=${HIDE_SECONDS}; samesite=lax`;
    setHidden(true);
  };

  return (
    <aside lang="ko" className="card review-reminder no-print" aria-label="수강 후기 안내">
      <p>
        <strong>{instructorName} 선생님 수업은 어떠셨나요?</strong> 솔직한 후기를 남겨 주세요.
      </p>
      <Link href={`/reviews?instructor=${instructorId}`} className="btn btn-primary">후기 쓰기</Link>
      <button type="button" className="btn btn-ghost" onClick={close}>닫기</button>
    </aside>
  );
}
