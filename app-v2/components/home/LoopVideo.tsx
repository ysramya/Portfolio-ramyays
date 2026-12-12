"use client";

import { useEffect, useRef } from "react";

/**
 * A muted looping preview that only plays while it is on screen, and never
 * when animations are paused (PauseAnimations) or the visitor prefers reduced
 * motion. Until it plays, the poster shows.
 */
export default function LoopVideo({ src, poster, label }: { src: string; poster: string; label: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let visible = false;
    const sync = () => {
      const paused = document.documentElement.classList.contains("hm-paused") || v.closest(".wg-tile")?.hasAttribute("data-paused");
      if (visible && !paused && !reduce) void v.play().catch(() => {});
      else v.pause();
    };
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; sync(); }, { threshold: 0.25 });
    io.observe(v);
    window.addEventListener("hm-pause-change", sync);
    return () => { io.disconnect(); window.removeEventListener("hm-pause-change", sync); };
  }, []);

  return <video ref={ref} className="wg-video" src={src} poster={poster} muted loop playsInline preload="none" aria-label={label} />;
}
