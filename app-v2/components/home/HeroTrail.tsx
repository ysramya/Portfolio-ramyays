"use client";

import type { MouseEvent } from "react";

type Stop = { n: number; title: string; go: string; hint: string };

/**
 * Three trail stops, taken from the journey map: numbered gold pins along a
 * dashed path. Each is a real link to the work it stands for. A click scrolls
 * the Work grid so the matching tiles are in view and gives them a brief glow.
 */
export default function HeroTrail({ stops }: { stops: Stop[] }) {
  const go = (e: MouseEvent<HTMLAnchorElement>, slugs: string) => {
    const list = slugs.split(",");
    const first = document.getElementById(`wg-${list[0]}`);
    if (!first) return;
    e.preventDefault();
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    first.scrollIntoView({ behavior: calm ? "auto" : "smooth", block: "start" });
    document.querySelectorAll(".wg-flash").forEach((n) => n.classList.remove("wg-flash"));
    list.forEach((s) => {
      const el = document.getElementById(`wg-${s}`);
      if (!el) return;
      el.classList.add("wg-flash");
      window.setTimeout(() => el.classList.remove("wg-flash"), 2600);
    });
  };

  return (
    <nav className="ht" aria-label="What I work on">
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true" focusable="false">
        <defs>
          <filter id="ht-wc" x="-8%" y="-8%" width="116%" height="116%">
            <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="3" seed="4" result="n" />
            <feDisplacementMap in="SourceGraphic" in2="n" scale="14" xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </defs>
      </svg>
      <svg className="ht-path" viewBox="0 0 600 120" preserveAspectRatio="none" aria-hidden="true">
        <path d="M20 96 C 140 20, 220 14, 300 14 S 460 20, 580 96" />
      </svg>
      {stops.map((s) => (
        <a key={s.n} href={`#wg-${s.go.split(",")[0]}`} className={`ht-stop ht-s${s.n}`} onClick={(e) => go(e, s.go)}>
          <span className="ht-title">{s.title}</span>
        </a>
      ))}
    </nav>
  );
}
