"use client";

import { useEffect } from "react";

/**
 * Records where the visitor clicked before an in-site navigation, so the page transition (`.iris` in globals.css)
 * opens as a circle from that point. Browser back/forward resets the origin to the centre of the screen.
 */
export function IrisTracker() {
  useEffect(() => {
    const root = document.documentElement;
    const set = (x: number, y: number) => {
      const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
      root.style.setProperty("--iris-x", `${x}px`);
      root.style.setProperty("--iris-y", `${y}px`);
      root.style.setProperty("--iris-r", `${Math.ceil(r) + 8}px`);
    };
    const onDown = (e: PointerEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a || a.target === "_blank" || a.origin !== location.origin) return;
      set(e.clientX, e.clientY);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Enter") return;
      const a = (document.activeElement as Element | null)?.closest?.("a[href]");
      if (!a) return;
      const r = a.getBoundingClientRect();
      set(r.left + r.width / 2, r.top + r.height / 2);
    };
    const onPop = () => set(innerWidth / 2, innerHeight / 2);
    onPop();
    document.addEventListener("pointerdown", onDown, true);
    document.addEventListener("keydown", onKey, true);
    window.addEventListener("popstate", onPop);
    return () => {
      document.removeEventListener("pointerdown", onDown, true);
      document.removeEventListener("keydown", onKey, true);
      window.removeEventListener("popstate", onPop);
    };
  }, []);
  return null;
}
