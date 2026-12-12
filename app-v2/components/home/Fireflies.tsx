"use client";

import { useEffect, useRef } from "react";

/**
 * Floating four-point stars that drift across the whole homepage like fireflies. Each one
 * wanders on its own slow path and is pushed gently out of the way when the
 * cursor comes near, then drifts back. A single fixed canvas, pointer-events
 * off, paused when the tab is hidden. Reduced motion: still dots, no wander,
 * no push. Touch: they wander but are not pushed.
 */
const COLORS = ["255,214,140", "255,214,140", "255,236,200", "150,226,216", "245,182,206"];
const N = 26;
const PUSH_R = 150;

type Fly = { bx: number; by: number; x: number; y: number; vx: number; vy: number; s: number; ph: number; sp: number; c: string };

function sprite(rgb: string) {
  const S = 96, c = S / 2;
  const s = document.createElement("canvas");
  s.width = s.height = S;
  const g = s.getContext("2d")!;
  // soft halo
  const halo = g.createRadialGradient(c, c, 0, c, c, c);
  halo.addColorStop(0, `rgba(${rgb},.5)`);
  halo.addColorStop(0.3, `rgba(${rgb},.14)`);
  halo.addColorStop(1, `rgba(${rgb},0)`);
  g.fillStyle = halo;
  g.fillRect(0, 0, S, S);
  // four-point star with long, slim points
  const L = c * 0.95, w = c * 0.1;
  g.beginPath();
  g.moveTo(c, c - L);
  g.quadraticCurveTo(c + w, c - w, c + L, c);
  g.quadraticCurveTo(c + w, c + w, c, c + L);
  g.quadraticCurveTo(c - w, c + w, c - L, c);
  g.quadraticCurveTo(c - w, c - w, c, c - L);
  g.closePath();
  g.fillStyle = `rgba(${rgb},.95)`;
  g.fill();
  // bright core
  g.beginPath();
  g.arc(c, c, c * 0.1, 0, Math.PI * 2);
  g.fillStyle = "rgba(255,255,255,.95)";
  g.fill();
  return s;
}

export default function Fireflies() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const sprites = Object.fromEntries(COLORS.map((c) => [c, sprite(c)]));
    let w = 0, h = 0, raf = 0;
    let mx = -9999, my = -9999;
    let flies: Fly[] = [];

    const size = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth; h = window.innerHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (!flies.length) {
        flies = Array.from({ length: N }, (_, i) => {
          const bx = Math.random() * w, by = Math.random() * h;
          return { bx, by, x: bx, y: by, vx: 0, vy: 0, s: 7 + Math.random() * 10, ph: Math.random() * 6.28, sp: 0.00018 + Math.random() * 0.00028, c: COLORS[i % COLORS.length] };
        });
      } else flies.forEach((f) => { f.bx = Math.min(f.bx, w); f.by = Math.min(f.by, h); });
    };

    const frame = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      const paused = document.documentElement.classList.contains("hm-paused");
      for (const f of flies) {
        if (paused) { ctx.globalAlpha = 0.7; ctx.drawImage(sprites[f.c], f.x - f.s, f.y - f.s, f.s * 2, f.s * 2); continue; }
        // Each firefly wanders around its own spot.
        const tx = f.bx + Math.sin(t * f.sp + f.ph) * 70 + Math.sin(t * f.sp * 2.3 + f.ph) * 24;
        const ty = f.by + Math.cos(t * f.sp * 1.3 + f.ph) * 56 + Math.cos(t * f.sp * 2.7 + f.ph) * 18;
        f.vx += (tx - f.x) * 0.012;
        f.vy += (ty - f.y) * 0.012;
        // The cursor pushes it away, harder the closer it gets.
        const dx = f.x - mx, dy = f.y - my;
        const d = Math.hypot(dx, dy);
        let glow = 0.55 + Math.sin(t * 0.0021 + f.ph) * 0.25;
        if (d < PUSH_R) {
          const k = (1 - d / PUSH_R) ** 2;
          f.vx += (dx / (d || 1)) * k * 2.6;
          f.vy += (dy / (d || 1)) * k * 2.6;
          glow = Math.min(1, glow + k * 0.5);
        }
        f.vx *= 0.9; f.vy *= 0.9;
        f.x += f.vx; f.y += f.vy;
        // Twinkle: the star breathes in size as well as light.
        const tw = 0.8 + Math.sin(t * 0.003 + f.ph * 3) * 0.2;
        ctx.globalAlpha = glow;
        ctx.drawImage(sprites[f.c], f.x - f.s * tw, f.y - f.s * tw, f.s * 2 * tw, f.s * 2 * tw);
      }
      raf = requestAnimationFrame(frame);
    };

    const onMove = (e: PointerEvent) => { if (e.pointerType === "mouse") { mx = e.clientX; my = e.clientY; } };
    const onLeave = () => { mx = my = -9999; };
    const onVis = () => {
      cancelAnimationFrame(raf);
      if (!document.hidden && !calm) raf = requestAnimationFrame(frame);
    };

    size();
    if (calm) {
      flies.forEach((f) => { ctx.globalAlpha = 0.6; ctx.drawImage(sprites[f.c], f.x - f.s, f.y - f.s, f.s * 2, f.s * 2); });
    } else raf = requestAnimationFrame(frame);

    window.addEventListener("resize", size);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    document.addEventListener("visibilitychange", onVis);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", size);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" style={{ position: "fixed", inset: 0, width: "100%", height: "100%", pointerEvents: "none", zIndex: 5 }} />;
}
