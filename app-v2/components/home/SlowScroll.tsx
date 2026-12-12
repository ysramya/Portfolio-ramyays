"use client";

import { useEffect } from "react";

const DURATION = 6000;

/**
 * "Scroll to explore" glides slowly down to the projects section, so the
 * cards can be watched arriving. Any wheel, touch or key press hands control straight back.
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
      if (!(e.target as Element).closest('a[href$="#case-studies"]')) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const stage = document.querySelector<HTMLElement>("#case-studies");
      if (!stage) return;
      e.preventDefault();
      stop();
      const from = window.scrollY;
      const box = stage.getBoundingClientRect();
      // Land with the section's heading just under the nav.
      const centred = from + box.top - 76;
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
