"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

export type Step = { tab: string; media: ReactNode; heading: string; body: ReactNode };

/**
 * One pinned, full-screen narrative: the whole stage holds still while the
 * page scrolls one screen per step. The visual on the left cross-fades, the
 * words on the right reveal line by line, and a rail of step names slides in
 * on top. Below 1024px the steps simply stack.
 */
export default function CsStory({ steps }: { steps: Step[] }) {
  const root = useRef<HTMLDivElement>(null);
  const [state, setState] = useState({ active: 0, pinned: false });

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = root.current;
      const sticky = el?.firstElementChild as HTMLElement | null;
      if (!el || !sticky) return;
      const top = parseFloat(getComputedStyle(sticky).top) || 0;
      const length = el.offsetHeight - sticky.offsetHeight;
      const done = Math.min(Math.max(top - el.getBoundingClientRect().top, 0), length);
      const pos = length > 0 ? (done / length) * steps.length : 0;
      const active = Math.min(Math.floor(pos), steps.length - 1);
      el.style.setProperty("--sp", String(Math.min(pos - active, 1)));
      // The gold line fills one tab-width per section, however many steps it has.
      const names = [...new Set(steps.map((x) => x.tab))];
      const tab = steps[active].tab;
      const first = steps.findIndex((x) => x.tab === tab);
      const count = steps.filter((x) => x.tab === tab).length;
      const within = (active - first + Math.min(pos - active, 1)) / count;
      el.style.setProperty("--progress", String((names.indexOf(tab) + within) / names.length));
      const pinned = el.getBoundingClientRect().top <= top + 1;
      setState((s) => (s.active === active && s.pinned === pinned ? s : { active, pinned }));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [steps]);

  // A step's video plays while that step is on screen and pauses when you leave it.
  useEffect(() => {
    if (!window.matchMedia("(min-width: 1024px)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    root.current?.querySelectorAll<HTMLElement>(".es-scene").forEach((scene, i) => {
      scene.querySelectorAll("video").forEach((v) => {
        if (i === state.active && state.pinned) {
          v.muted = true;
          v.play().catch(() => {});
        } else v.pause();
      });
    });
  }, [state.active, state.pinned]);

  const tabs = [...new Set(steps.map((s) => s.tab))];

  const go = (i: number) => {
    const el = root.current;
    const sticky = el?.firstElementChild as HTMLElement | null;
    if (!el || !sticky) return;
    const step = (el.offsetHeight - sticky.offsetHeight) / steps.length;
    const top = parseFloat(getComputedStyle(sticky).top) || 0;
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - top + step * (i + 0.45) });
  };

  return (
    <div ref={root} id="story" className="es-narr" style={{ "--steps": steps.length } as CSSProperties}>
      <div className="es-narr-sticky" data-pinned={state.pinned || undefined}>
        <nav className="es-rail" aria-label="Story steps">
          <ol>
            {tabs.map((tab) => (
              <li key={tab}>
                <button type="button" aria-current={tab === steps[state.active].tab ? "step" : undefined} onClick={() => go(steps.findIndex((s) => s.tab === tab))}>{tab}</button>
              </li>
            ))}
          </ol>
          <span className="es-rail-line" aria-hidden="true" />
        </nav>
        {steps.map((s, i) => (
          <section key={i} className="es-scene" data-active={i === state.active || undefined}>
            <div className="es-scene-media">{s.media}</div>
            <div className="es-scene-copy">
              <h2>{s.heading}</h2>
              {s.body}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
