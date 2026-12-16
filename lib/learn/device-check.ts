"use client";

/**
 * Remembers that the speaker and microphone were checked during this login,
 * so the course asks once per sign-in rather than on every lesson. Keyed by
 * the sign-in's id: signing in again starts with a fresh check.
 */

const PREFIX = "opic-mock:learn-checked:";

export function deviceCheckedThisLogin(sessionId: string): boolean {
  try {
    return localStorage.getItem(PREFIX + sessionId) === "1";
  } catch {
    return false;
  }
}

export function markDeviceChecked(sessionId: string): void {
  try {
    // Earlier sign-ins' flags are of no further use.
    for (let i = localStorage.length - 1; i >= 0; i--) {
      const key = localStorage.key(i);
      if (key?.startsWith(PREFIX) && key !== PREFIX + sessionId) localStorage.removeItem(key);
    }
    localStorage.setItem(PREFIX + sessionId, "1");
  } catch {
    /* storage blocked: the check will be shown again */
  }
}
