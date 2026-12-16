"use client";

import { useEffect, useState } from "react";

export type Tab = { id: string; label: string };

/** Sticky section tabs; the one being read is underlined in gold. */
export default function CsTabs({ tabs }: { tabs: Tab[] }) {
  const [active, setActive] = useState(tabs[0]?.id);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      let cur = tabs[0]?.id;
      for (const t of tabs) {
        const el = document.getElementById(t.id);
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.4) cur = t.id;
      }
      setActive(cur);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.removeEventListener("scroll", onScroll); cancelAnimationFrame(raf); };
  }, [tabs]);

  return (
    <nav className="es-tabs" aria-label="Sections">
      <ul>
        {tabs.map((t) => (
          <li key={t.id}>
            <a href={`#${t.id}`} aria-current={active === t.id ? "location" : undefined}>{t.label}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
