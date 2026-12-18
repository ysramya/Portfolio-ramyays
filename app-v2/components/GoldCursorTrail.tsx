"use client";

import { useEffect, useState } from "react";
import CursorTrail from "@/components/ui/cursor-trail";

/** Site-wide gold cursor trail, only for a real mouse with motion welcome. */
export default function GoldCursorTrail() {
  const [on, setOn] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setOn(fine.matches && !calm.matches);
    apply();
    fine.addEventListener("change", apply);
    calm.addEventListener("change", apply);
    return () => {
      fine.removeEventListener("change", apply);
      calm.removeEventListener("change", apply);
    };
  }, []);

  return on ? <CursorTrail size={10} count={6} /> : null;
}
