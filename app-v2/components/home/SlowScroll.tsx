"use client";

import { useEffect } from "react";

const DURATION = 15000;

/**
 * "Scroll to explore" glides down slowly, so the map's fade-in can be watched
 * as it happens. Any wheel, touch or key press hands control straight back.
 */
export default function SlowScroll() {
  useEffect(() => {
    let raf = 0;
    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };
    const onClick = (e: MouseEvent) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey) return;
      if (!(e.target as Element).closest('a[href$="#journey"]')) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const stage = document.querySelector<HTMLElement>("#journey .jm-stage");
      if (!stage) return;
      e.preventDefault();
      stop();
      const from = window.scrollY;
      const box = stage.getBoundingClientRect();
      // Land with the map in the middle of the screen, fully faded in.
      const centred = from + box.top - (window.innerHeight - box.height) / 2;
      const to = Math.min(centred, document.documentElement.scrollHeight - window.innerHeight);
      const start = performance.now();
      const step = (now: number) => {
        const t = Math.min(1, (now - start) / DURATION);
        const eased = -(Math.cos(Math.PI * t) - 1) / 2;
        window.scrollTo({ top: from + (to - from) * eased, behavior: "instant" });
        raf = t < 1 ? requestAnimationFrame(step) : 0;
      };
      raf = requestAnimationFrame(step);
    };
    const cancels = ["wheel", "touchstart", "keydown"] as const;
    cancels.forEach((n) => window.addEventListener(n, stop, { passive: true }));
    document.addEventListener("click", onClick, true);
    return () => {
      stop();
      cancels.forEach((n) => window.removeEventListener(n, stop));
      document.removeEventListener("click", onClick, true);
    };
  }, []);
  return null;
}
