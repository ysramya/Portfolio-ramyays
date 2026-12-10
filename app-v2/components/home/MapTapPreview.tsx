"use client";

import { useEffect } from "react";

/**
 * Phones have no hover, so on the journey map the first tap on a stop opens its
 * glimpse (as hovering does on larger screens) and a second tap follows the link.
 * Tapping anywhere else closes it. Stops without a glimpse navigate right away.
 */
export default function MapTapPreview() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (!window.matchMedia("(max-width: 640px)").matches) return;
      const target = e.target as Element;
      if (target.closest(".jm-glimpse")) return;
      const stop = target.closest(".jm-spot")?.closest(".jm-stop") ?? null;
      document.querySelectorAll(".jm-stop.is-open").forEach((el) => {
        if (el !== stop) el.classList.remove("is-open");
      });
      if (stop?.querySelector(".jm-glimpse") && !stop.classList.contains("is-open")) {
        e.preventDefault();
        stop.classList.add("is-open");
      }
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);
  return null;
}
