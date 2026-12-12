"use client";

import { useEffect, useState } from "react";
import "./home3.css";

/**
 * "pause animations": one switch that stills the hero's motion (fireflies, the
 * floating cards, the rising words) and every looping preview in the Work grid.
 * It works by toggling `hm-paused` on <html>; CSS stills the animations and
 * LoopVideo reads the same class. Remembered for the session.
 */
export default function PauseAnimations() {
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const saved = sessionStorage.getItem("hm-paused") === "1";
    if (saved) {
      setPaused(true);
      document.documentElement.classList.add("hm-paused");
    }
    return () => document.documentElement.classList.remove("hm-paused");
  }, []);

  const toggle = () => {
    const next = !paused;
    setPaused(next);
    document.documentElement.classList.toggle("hm-paused", next);
    sessionStorage.setItem("hm-paused", next ? "1" : "0");
    window.dispatchEvent(new Event("hm-pause-change"));
  };

  return (
    <button type="button" className="hm-pause" onClick={toggle} aria-pressed={paused}>
      <span aria-hidden="true" className="hm-pause-ico">{paused ? "▶" : "❚❚"}</span>
      {paused ? "play animations" : "pause animations"}
    </button>
  );
}
