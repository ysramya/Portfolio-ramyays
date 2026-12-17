"use client";

import { useEffect, useRef } from "react";

/**
 * The hero's drifting dots, as soft yellowish-white stars. Each wanders on
 * its own slow path and is nudged out of the way when the cursor comes close,
 * then floats back. Reduced motion: still dots, no push.
 */
const DOTS = [
  [8, 18, 6],
  [38, 12, 5],
  [84, 16, 6],
  [92, 56, 5],
  [12, 86, 6],
  [3, 44, 5],
  [96, 88, 5],
  [27, 66, 5],
  [71, 74, 6],
  [58, 92, 5],
  [80, 46, 4],
  [20, 36, 4],
] as const;
const R = 140;

export default function HeroDots() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const box = root.current;
    if (!box) return;
    const els = Array.from(box.children) as HTMLElement[];
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const st = els.map((_, i) => ({ ox: 0, oy: 0, vx: 0, vy: 0, ph: i * 1.7, sp: 0.0002 + (i % 5) * 0.00005 }));
    let mx = -9999, my = -9999, raf = 0;
    // No dots over the Work grid.
    const work = document.getElementById("work");
    const io = work ? new IntersectionObserver(([e]) => { box.style.opacity = e.isIntersecting ? "0" : "1"; }, { threshold: 0.05 }) : null;
    // Fewer dots around the contact section.
    const contact = document.getElementById("contact");
    const io2 = contact ? new IntersectionObserver(([e]) => box.classList.toggle("hm-fewer", e.isIntersecting), { threshold: 0.05 }) : null;
    if (contact && io2) io2.observe(contact);
    if (work && io) { io.observe(work); box.style.transition = "opacity .4s"; }

    const frame = (t: number) => {
      const paused = document.documentElement.classList.contains("hm-paused");
      const b = box.getBoundingClientRect();
      els.forEach((el, i) => {
        const s = st[i];
        if (!paused) {
          const wx = Math.sin(t * s.sp + s.ph) * 22, wy = Math.cos(t * s.sp * 1.3 + s.ph) * 18;
          const cx = b.left + (DOTS[i][0] / 100) * b.width + s.ox, cy = b.top + (DOTS[i][1] / 100) * b.height + s.oy;
          const dx = cx - mx, dy = cy - my, d = Math.hypot(dx, dy);
          if (d < R) { const k = (1 - d / R) ** 2; s.vx += (dx / (d || 1)) * k * 3; s.vy += (dy / (d || 1)) * k * 3; }
          s.vx += (wx - s.ox) * 0.01; s.vy += (wy - s.oy) * 0.01;
          s.vx *= 0.9; s.vy *= 0.9;
          s.ox += s.vx; s.oy += s.vy;
        }
        el.style.transform = `translate3d(${s.ox}px, ${s.oy}px, 0)`;
      });
      raf = requestAnimationFrame(frame);
    };
    const move = (e: PointerEvent) => { if (e.pointerType === "mouse") { mx = e.clientX; my = e.clientY; } };
    const leave = () => { mx = my = -9999; };
    if (!calm) {
      raf = requestAnimationFrame(frame);
      window.addEventListener("pointermove", move, { passive: true });
      document.documentElement.addEventListener("pointerleave", leave);
    }
    return () => {
      io?.disconnect();
      io2?.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <div ref={root} className="hm-flies" aria-hidden="true">
      {DOTS.map(([x, y, s], i) => (
        <span key={i} className="hm-fly" style={{ left: `${x}%`, top: `${y}%`, width: s, height: s, ["--d" as string]: `${(i % 6) * 0.5}s` }} />
      ))}
    </div>
  );
}
