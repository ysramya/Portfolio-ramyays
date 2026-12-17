"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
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

  // Once the page scrolls, the button moves up beside the logo so it stays in reach.
  const [docked, setDocked] = useState<number | null>(null);
  useEffect(() => {
    const place = () => {
      const logo = document.querySelector('header a[aria-label$="home"]');
      setDocked(window.scrollY > 80 && logo ? Math.round(logo.getBoundingClientRect().right) + 14 : null);
    };
    place();
    window.addEventListener("scroll", place, { passive: true });
    window.addEventListener("resize", place);
    return () => {
      window.removeEventListener("scroll", place);
      window.removeEventListener("resize", place);
    };
  }, []);

  const toggle = () => {
    const next = !paused;
    setPaused(next);
    document.documentElement.classList.toggle("hm-paused", next);
    sessionStorage.setItem("hm-paused", next ? "1" : "0");
    window.dispatchEvent(new Event("hm-pause-change"));
  };

  const button = (
    <button type="button" className={docked === null ? "hm-pause" : "hm-pause hm-pause-docked"} style={docked === null ? undefined : { left: docked }} onClick={toggle} aria-pressed={paused}>
      <span aria-hidden="true" className="hm-pause-ico">{paused ? "▶" : "❚❚"}</span>
      {paused ? "play animations" : "pause animations"}
    </button>
  );
  return docked === null ? button : createPortal(button, document.body);
}
