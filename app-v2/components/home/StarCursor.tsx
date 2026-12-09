"use client";

import { useEffect, useRef } from "react";

/**
 * Site-wide cursor (mounted in the root layout): a small warm-gold four-point star with long, slim points and
 * a soft glow, trailed by a short stream of fading gold sparks as it moves. It
 * grows a little over links and buttons and gives a brief starburst on click.
 *
 * Only for a real mouse with motion welcome; touch devices and reduced-motion
 * visitors keep their normal cursor. Text fields, selects and editable text keep
 * the standard cursor (the star hides over them). Nothing here takes pointer
 * events, so it can't get in the way of a click or a text selection.
 */
const INTERACTIVE = "a, button, [role='button'], summary, label, [tabindex]:not([tabindex='-1'])";
const TEXT = "input, textarea, select, [contenteditable='true']";
const TRAIL = 14;

export default function StarCursor() {
  const star = useRef<HTMLDivElement>(null);
  const trail = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!fine.matches || calm.matches) return;
    const el = star.current;
    const dots = Array.from(trail.current?.children ?? []) as HTMLElement[];
    if (!el) return;

    const root = document.documentElement;
    root.classList.add("star-cursor");
    let x = -100;
    let y = -100;
    let raf = 0;
    let lastMove = 0;
    // Each spark chases the one in front of it, so the trail stretches out
    // behind fast movement and gathers back in when the star stops.
    const pts = dots.map(() => ({ x: -100, y: -100 }));

    const frame = () => {
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      let px = x;
      let py = y;
      let moving = false;
      pts.forEach((p, i) => {
        p.x += (px - p.x) * 0.42;
        p.y += (py - p.y) * 0.42;
        if (Math.abs(px - p.x) + Math.abs(py - p.y) > 0.4) moving = true;
        const d = dots[i];
        const k = 1 - i / pts.length;
        d.style.transform = `translate3d(${p.x}px, ${p.y}px, 0) scale(${0.35 + k * 0.65})`;
        d.style.opacity = String(k * 0.75);
        px = p.x;
        py = p.y;
      });
      raf = moving || performance.now() - lastMove < 120 ? requestAnimationFrame(frame) : 0;
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x = e.clientX;
      y = e.clientY;
      lastMove = performance.now();
      const t = e.target as Element | null;
      el.classList.toggle("is-hover", !!t?.closest?.(INTERACTIVE));
      const hidden = !!t?.closest?.(TEXT);
      el.classList.toggle("is-hidden", hidden);
      trail.current?.classList.toggle("is-hidden", hidden);
      el.classList.remove("is-out");
      trail.current?.classList.remove("is-out");
      if (!raf) raf = requestAnimationFrame(frame);
    };
    const onLeave = () => {
      el.classList.add("is-out");
      trail.current?.classList.add("is-out");
    };
    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const burst = document.createElement("span");
      burst.className = "star-burst";
      burst.style.left = `${e.clientX}px`;
      burst.style.top = `${e.clientY}px`;
      document.body.appendChild(burst);
      window.setTimeout(() => burst.remove(), 600);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    return () => {
      root.classList.remove("star-cursor");
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      document.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <div ref={trail} className="star-trail is-out" aria-hidden="true">
        {Array.from({ length: TRAIL }, (_, i) => (
          <span key={i} />
        ))}
      </div>
      <div ref={star} className="star-cursor-dot is-out" aria-hidden="true">
        <svg viewBox="0 0 32 32" width="30" height="30">
          <path d="M16 0C16.7 10.2 18.6 14 32 16C18.6 18 16.7 21.8 16 32C15.3 21.8 13.4 18 0 16C13.4 14 15.3 10.2 16 0Z" fill="#e8bc58" />
        </svg>
      </div>
    </>
  );
}
