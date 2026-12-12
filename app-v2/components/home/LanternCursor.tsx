"use client";

import { useEffect, useRef } from "react";
import "./lantern.css";

/**
 * The cursor, rethought: a lantern. A small warm core sits exactly on the
 * pointer; a soft ring trails a beat behind it. Over anything clickable the
 * ring opens up and fills with light, on press it contracts, and it fades
 * out over text fields (which keep the normal I-beam). The fireflies on the
 * homepage (Fireflies.tsx) are pushed away by the same pointer.
 *
 * Mouse only. Touch, and visitors who prefer reduced motion, keep their own
 * cursor. Nothing here takes pointer events.
 */
const INTERACTIVE = "a, button, [role='button'], summary, label, [tabindex]:not([tabindex='-1'])";
const TEXT = "input, textarea, select, [contenteditable='true']";

export default function LanternCursor() {
  const core = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    const c = core.current;
    const r = ring.current;
    if (!fine.matches || calm.matches || !c || !r) return;

    const root = document.documentElement;
    root.classList.add("lantern-cursor");
    let x = -100, y = -100, rx = -100, ry = -100, raf = 0;

    const frame = () => {
      rx += (x - rx) * 0.18;
      ry += (y - ry) * 0.18;
      c.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      r.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      raf = Math.abs(x - rx) + Math.abs(y - ry) > 0.3 ? requestAnimationFrame(frame) : 0;
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(frame); };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x = e.clientX; y = e.clientY;
      const t = e.target as Element | null;
      const text = !!t?.closest?.(TEXT);
      r.classList.toggle("is-link", !text && !!t?.closest?.(INTERACTIVE));
      c.classList.toggle("is-hidden", text);
      r.classList.toggle("is-hidden", text);
      c.classList.remove("is-out"); r.classList.remove("is-out");
      kick();
    };
    const onDown = () => r.classList.add("is-down");
    const onUp = () => r.classList.remove("is-down");
    const onLeave = () => { c.classList.add("is-out"); r.classList.add("is-out"); };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      root.classList.remove("lantern-cursor");
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div aria-hidden="true">
      <div ref={ring} className="lc-ring is-out" />
      <div ref={core} className="lc-core is-out" />
    </div>
  );
}
