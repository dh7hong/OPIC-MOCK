/**
 * Client-side platform sniffing for the few places where mobile browsers
 * genuinely behave differently (audio routing, speech recognition). Layout
 * never depends on this — that is handled with CSS.
 */

export interface DeviceInfo {
  /** iPhone, iPod, or iPad (including iPadOS, which reports itself as a Mac). */
  ios: boolean;
  /** Any Android device, phone or tablet (Samsung Galaxy included). */
  android: boolean;
  /** Phone or tablet of either platform. */
  mobile: boolean;
}

const DESKTOP: DeviceInfo = { ios: false, android: false, mobile: false };

export function getDevice(): DeviceInfo {
  if (typeof navigator === "undefined") return DESKTOP;
  const ua = navigator.userAgent || "";
  const ios =
    /iPad|iPhone|iPod/.test(ua) ||
    // iPadOS 13+ sends a desktop Safari user agent.
    (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  const android = /Android/i.test(ua);
  return { ios, android, mobile: ios || android || /Mobi/i.test(ua) };
}
