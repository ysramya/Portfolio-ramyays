"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import type { GalleryImage } from "@/lib/gallery";
import Lightbox from "./Lightbox";
import MasonryGallery from "./MasonryGallery";

/**
 * One Beyond the Screen section as a concave arc of photo cards, spread from one
 * edge of the page to the other. The cards stand on a circle and you look at
 * them from its middle, so the ones at the ends wrap around toward you, turned
 * in and nearest, while the one in front faces you head-on and is slightly raised.
 *
 * The page itself scrolls up and down exactly as normal. Only the deck moves
 * sideways, and the visitor is in charge of it: drag or swipe left and right,
 * use a trackpad's sideways scroll, the arrow keys or the buttons, or click a
 * side card to bring it to the middle. Vertical movement is never captured, so
 * nobody gets stuck in the section. Clicking the middle card opens it full size.
 *
 * Motion: one continuous position along the deck. Input moves a target and the
 * cards ease toward it; when input stops it settles on a whole photo. While the
 * section is on screen the deck also drifts along by itself (forward to the last
 * photo, then back); any touch from the visitor pauses that for a few seconds.
 *
 * Reduced motion: no movement, just the grid. "See all" always offers the grid.
 */

const AUTO_MS = 2800; // time between automatic moves
const IDLE_MS = 7000; // pause after the visitor touches it
const REACH = 6; // cards mounted on each side of the middle one

export default function BeyondReel({
  n,
  eyebrow,
  title,
  description,
  images,
  empty,
  id,
}: {
  n: string;
  eyebrow: string;
  title: string;
  description: string;
  images: GalleryImage[];
  empty: string;
  id: string;
}) {
  const stage = useRef<HTMLDivElement>(null);
  const target = useRef(0);
  const current = useRef(0);
  const raf = useRef(0);
  const settle = useRef<ReturnType<typeof setTimeout> | null>(null);
  const drag = useRef<{ x: number; start: number; moved: boolean; id: number } | null>(null);
  const suppressClick = useRef(false);
  const visible = useRef(false);
  const idleUntil = useRef(0);
  const dir = useRef(1);
  const [pos, setPos] = useState(0);
  const [reduced, setReduced] = useState(false);
  const [open, setOpen] = useState<number | null>(null);
  const [showAll, setShowAll] = useState(false);
  const [geo, setGeo] = useState({ w: 190, h: 250, r: 840, step: 14 });
  const count = images.length;
  const last = count - 1;
  const active = Math.round(pos);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setReduced(mq.matches);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  // The arc follows the stage width, so it always reaches from edge to edge.
  // Cards stand on a circle of radius r, `step` degrees apart, and are sized so
  // neighbours nearly touch at the front.
  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const measure = () => {
      const sw = el.clientWidth;
      const wide = sw >= 700;
      const step = wide ? 27 : 34;
      const r = sw * (wide ? 0.44 : 0.85);
      const spacing = 2 * r * Math.sin((step * Math.PI) / 360);
      const w = Math.round(spacing * 0.96);
      setGeo({ w, h: Math.round(w * 1.32), r: Math.round(r), step });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [reduced, count]);

  const run = useCallback(() => {
    if (raf.current) return;
    const step = () => {
      const d = target.current - current.current;
      if (Math.abs(d) < 0.002) {
        current.current = target.current;
        raf.current = 0;
      } else {
        current.current += d * 0.14;
        raf.current = requestAnimationFrame(step);
      }
      setPos(current.current);
    };
    raf.current = requestAnimationFrame(step);
  }, []);

  const clamp = useCallback((v: number) => Math.min(last, Math.max(0, v)), [last]);

  /** Aim at a position; with `snap`, settle on the nearest whole photo shortly after input stops. */
  const aim = useCallback(
    (v: number, snap = false) => {
      target.current = clamp(v);
      if (settle.current) clearTimeout(settle.current);
      if (snap) {
        settle.current = setTimeout(() => {
          target.current = Math.round(target.current);
          run();
        }, 140);
      }
      run();
    },
    [clamp, run],
  );

  /** The visitor took over: the automatic drift waits. */
  const bump = useCallback(() => {
    idleUntil.current = Date.now() + IDLE_MS;
  }, []);

  const goTo = useCallback(
    (i: number) => {
      bump();
      aim(Math.round(i));
    },
    [aim, bump],
  );

  // Only drift while the deck is on screen.
  useEffect(() => {
    const el = stage.current;
    if (!el || reduced || count < 2 || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([e]) => (visible.current = e.isIntersecting && e.intersectionRatio > 0.4), { threshold: [0, 0.4, 0.7] });
    io.observe(el);
    return () => io.disconnect();
  }, [reduced, count]);

  // The drift: one photo every few seconds, forward then back.
  useEffect(() => {
    if (reduced || count < 2) return;
    const t = setInterval(() => {
      if (!visible.current || open !== null || document.hidden || drag.current || Date.now() < idleUntil.current) return;
      const cur = Math.round(target.current);
      if (cur >= last) dir.current = -1;
      if (cur <= 0) dir.current = 1;
      aim(cur + dir.current);
    }, AUTO_MS);
    return () => clearInterval(t);
  }, [aim, count, last, open, reduced]);

  // Sideways trackpad / shift+wheel moves the deck. Vertical wheel is left alone.
  // A non-passive listener is needed so the browser's back-swipe doesn't fire.
  useEffect(() => {
    const el = stage.current;
    if (!el || reduced || count < 2) return;
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault();
      bump();
      aim(target.current + e.deltaX / (geo.w * 1.5), true);
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [aim, bump, count, geo.w, reduced]);

  useEffect(
    () => () => {
      cancelAnimationFrame(raf.current);
      if (settle.current) clearTimeout(settle.current);
    },
    [],
  );

  // Drag (mouse, touch and pen) in either direction. Vertical drags still
  // scroll the page: the stage only claims horizontal movement (touch-action:
  // pan-y in the CSS).
  const onPointerDown = (e: React.PointerEvent) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    bump();
    drag.current = { x: e.clientX, start: target.current, moved: false, id: e.pointerId };
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    const dx = e.clientX - d.x;
    if (!d.moved && Math.abs(dx) > 6) {
      d.moved = true;
      (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
    }
    if (d.moved) {
      bump();
      aim(d.start - dx / (geo.w * 0.9));
    }
  };
  const onPointerEnd = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    drag.current = null;
    if (d.moved) {
      suppressClick.current = true;
      setTimeout(() => (suppressClick.current = false), 0);
      aim(target.current, true);
    }
  };

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      goTo(Math.round(target.current) + 1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      goTo(Math.round(target.current) - 1);
    }
  };

  if (count === 0) {
    return (
      <section id={id} className="wrap br-empty" style={{ scrollMarginTop: "var(--nav-h)" }}>
        <p className="eyebrow">{eyebrow}</p>
        <h2 className="br-title">{title}</h2>
        <p className="br-desc">{empty}</p>
      </section>
    );
  }

  const header = (
    <header className="br-head">
      <p className="br-eyebrow">
        <span className="br-n">{n}</span>
        {eyebrow}
      </p>
      <h2 className="br-title">{title}</h2>
      <p className="br-desc">{description}</p>
    </header>
  );

  // Reduced motion (or one lonely photo): the plain grid.
  if (reduced || count < 2) {
    return (
      <section id={id} className="wrap br-plain" style={{ scrollMarginTop: "var(--nav-h)" }}>
        {header}
        <div className="mt-8">
          <MasonryGallery images={images} emptyLabel={empty} />
        </div>
      </section>
    );
  }

  const lo = Math.max(0, active - REACH);
  const hi = Math.min(last, active + REACH);
  const cards = [];
  for (let i = lo; i <= hi; i++) {
    const o = i - pos; // 0 = the card in front
    const a = Math.abs(o);
    const mid = a < 0.5;
    const fade = a > 4.2 ? Math.max(0, 1 - (a - 4.2) / 1.2) : 1;
    // Rotate about the middle of the circle (in front of the cards), so each card
    // sits on the arc and turns in toward you; the front one is slightly larger.
    const lift = 1 + 0.12 * (1 - Math.min(a, 1));
    cards.push(
      <button
        key={images[i].src}
        type="button"
        className={`br-card${mid ? " is-mid" : ""}`}
        style={{
          transformOrigin: `50% 50% ${geo.r}px`,
          transform: `rotateY(${-o * geo.step}deg) scale(${lift})`,
          opacity: fade,
          zIndex: 100 - Math.round(a * 10),
          filter: !mid ? `brightness(${1 - Math.min(a, 3) * 0.1})` : undefined,
        }}
        onClick={() => {
          if (suppressClick.current) return;
          if (mid) setOpen(i);
          else goTo(i);
        }}
        aria-label={mid ? `Open larger: ${images[i].alt}` : `Go to ${images[i].alt}`}
        tabIndex={mid || Math.round(a) === 1 ? 0 : -1}
        aria-haspopup={mid ? "dialog" : undefined}
      >
        <Image src={images[i].src} alt={images[i].alt} fill sizes="(max-width: 700px) 40vw, 260px" className="br-img" priority={i < 5} />
      </button>,
    );
  }

  const progress = last > 0 ? pos / last : 0;

  return (
    <section id={id} className="br" style={{ scrollMarginTop: "var(--nav-h)" }} aria-label={`${title}: ${count} photos`}>
      <div className="wrap">{header}</div>

      <div
        ref={stage}
        className="br-stage"
        role="group"
        aria-roledescription="carousel"
        aria-label={`${title} photos. Drag or swipe sideways, or use the left and right arrow keys.`}
        tabIndex={0}
        onKeyDown={onKey}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerEnd}
        onPointerCancel={onPointerEnd}
        style={{ ["--pw" as string]: `${geo.w}px`, ["--ph" as string]: `${geo.h}px`, perspective: `${Math.round(geo.r * 0.9)}px` }}
      >
        <div className="br-deck">{cards}</div>
      </div>

      <div className="wrap br-foot">
        <button type="button" className="br-btn" onClick={() => goTo(active - 1)} disabled={active === 0} aria-label="Previous photo">
          &#8592;
        </button>
        <div className="br-bar" role="presentation">
          <span style={{ transform: `scaleX(${progress})` }} />
        </div>
        <p className="br-count" aria-hidden="true">
          {String(active + 1).padStart(2, "0")} <i>/</i> {String(count).padStart(2, "0")}
        </p>
        <button type="button" className="br-btn" onClick={() => goTo(active + 1)} disabled={active >= last} aria-label="Next photo">
          &#8594;
        </button>
      </div>
      <p className="br-hint" aria-hidden="true">
        Drag or swipe sideways
      </p>

      <div className="wrap br-all">
        <button type="button" className="btn btn-outline" onClick={() => setShowAll((v) => !v)} aria-expanded={showAll}>
          {showAll ? "Hide the grid" : `See all ${count} photos`}
        </button>
        {showAll && (
          <div className="mt-8">
            <MasonryGallery images={images} emptyLabel={empty} />
          </div>
        )}
      </div>

      {open !== null && <Lightbox images={images} index={open} onClose={() => setOpen(null)} onNavigate={setOpen} />}
    </section>
  );
}
