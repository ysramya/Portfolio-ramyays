"use client";

import { useRef, type ReactNode } from "react";

/**
 * Wraps the Work grid and tells CSS where the pointer is, in each card's own
 * coordinates (--mx / --my), so a soft gold light can follow it across the
 * glass. Pure decoration: with no mouse (phones) or reduced motion, nothing
 * is set and the cards simply sit still.
 */
export default function WorkGlow({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  function move(e: React.PointerEvent) {
    if (e.pointerType !== "mouse") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const root = ref.current;
    if (!root) return;
    root.querySelectorAll<HTMLElement>(".wk-card, .wk-intro, .wk-more").forEach((el) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - r.left}px`);
      el.style.setProperty("--my", `${e.clientY - r.top}px`);
    });
  }

  return (
    <div ref={ref} onPointerMove={move}>
      {children}
    </div>
  );
}
