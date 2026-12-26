"use client";

import { useEffect } from "react";

/** Opens the answer named in the address (/results/x#q3), so a link lands on it unfolded. */
export function OpenLinkedAnswer() {
  useEffect(() => {
    const open = () => {
      const el = /^#q\d+$/.test(location.hash) ? document.getElementById(location.hash.slice(1)) : null;
      if (el instanceof HTMLDetailsElement) {
        el.open = true;
        el.scrollIntoView();
      }
    };
    open();
    window.addEventListener("hashchange", open);
    return () => window.removeEventListener("hashchange", open);
  }, []);
  return null;
}
