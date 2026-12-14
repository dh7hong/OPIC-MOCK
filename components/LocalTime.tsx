"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/** True once running in the browser, where the reader's own time zone is known. */
export function useIsClient(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
}

export const DATE_TIME: Intl.DateTimeFormatOptions = { dateStyle: "medium", timeStyle: "short" };

/**
 * Formats a timestamp in the reader's own time zone and locale. The server
 * renders in UTC (Vercel's clock), so the server pass shows a neutral date
 * and the browser fills in the local wording.
 */
export function formatLocal(iso: string, opts: Intl.DateTimeFormatOptions, isClient: boolean): string {
  if (!isClient) return iso.slice(0, 10);
  return new Date(iso).toLocaleString(undefined, opts);
}

export function LocalTime({
  iso,
  options = DATE_TIME,
}: {
  iso: string;
  options?: Intl.DateTimeFormatOptions;
}) {
  const isClient = useIsClient();
  return <time dateTime={iso}>{formatLocal(iso, options, isClient)}</time>;
}
