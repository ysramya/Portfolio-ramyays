"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { CSSProperties, PointerEvent } from "react";
import { projects } from "@/lib/projects";
import LoopVideo from "./LoopVideo";

/**
 * Home, Work. A hairline grid of five tiles. Each tile is a live preview of
 * the project (a looping capture, or a cycling set of screens) with the title
 * on the left of its caption bar and the kind of work, in the project's own
 * colour, on the right. Tiles lift on hover and a soft glow follows the cursor.
 * On scroll each tile eases up into place (CSS scroll-driven, see home3.css).
 */

/* Majors first: PM Dashboard + ASAP, then Raahi full width; Invisible Impacts and Wellnut close. Each hero card scrolls to neighbours: enterprise = PM Dashboard + ASAP, human-AI = ASAP + Raahi, trust = Raahi + Invisible Impacts. */
const ORDER = ["mainstreet", "asap", "raahi", "invisible-impacts", "wellnut"];

const ACCENT: Record<string, string> = {
  mainstreet: "#6fd6cf", asap: "#b9a2f5", raahi: "#86dca8", wellnut: "#93b3ff", "invisible-impacts": "#e8b870",
};
const TONE: Record<string, string> = {
  mainstreet: "#10353a", asap: "#2a2150", raahi: "#10341f", wellnut: "#17224d", "invisible-impacts": "#3b2a0e",
};

function Preview({ slug, title }: { slug: string; title: string }) {
  switch (slug) {
    case "mainstreet":
      return <LoopVideo src="/img/mainstreet/thumb.mp4" poster="/img/mainstreet/dashboard-poster.webp" label={`${title} preview`} />;
    case "raahi":
      return <LoopVideo src="/img/raahi/thumb.mp4" poster="/img/raahi/laptop-mockup-poster.webp" label={`${title} preview`} />;
    case "invisible-impacts":
      return <LoopVideo src="/img/coac/thumb.mp4" poster="/img/coac/hero-installation-poster.webp" label={`${title} preview`} />;
    case "wellnut":
      return <LoopVideo src="/img/wellnut/vr-guided-session.mp4" poster="/img/wellnut/vr-session-poster.webp" label={`${title} preview`} />;
    case "asap":
      return (
        <div className="wg-phones" aria-hidden="true">
          {["goal", "plan", "focus"].map((s, i) => (
            <div key={s} className="wg-phone" style={{ ["--n" as string]: i } as CSSProperties}>
              <Image src={`/img/asap/phones/${s}.png`} alt="" fill sizes="(max-width: 800px) 40vw, 220px" className="wg-phone-img" />
            </div>
          ))}
        </div>
      );
    default:
      return null;
  }
}

function PlayPause({ label }: { label: string }) {
  const [paused, setPaused] = useState(false);
  return (
    <button
      type="button"
      className="wg-ppbtn"
      aria-label={`${paused ? "Play" : "Pause"} ${label} preview`}
      aria-pressed={paused}
      onClick={(e) => {
        const li = e.currentTarget.closest(".wg-tile") as HTMLElement | null;
        const next = !paused;
        setPaused(next);
        if (li) { if (next) li.setAttribute("data-paused", ""); else li.removeAttribute("data-paused"); }
        window.dispatchEvent(new Event("hm-pause-change"));
      }}
    >
      <span aria-hidden="true">{paused ? "▶" : "❚❚"}</span>
    </button>
  );
}

export default function WorkGrid() {
  const glow = (e: PointerEvent<HTMLLIElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <section id="work" className="wg wrap" aria-labelledby="work-h" style={{ scrollMarginTop: "var(--nav-h)" }}>
      <header className="wg-head">
        <Image src="/img/home/trees-a.webp" alt="" width={120} height={120} className="wg-ico" />
        <h2 id="work-h">Work</h2>
        <Image src="/img/home/tent-a.webp" alt="" width={120} height={120} className="wg-ico" />
      </header>

      <ul className="wg-grid">
        {ORDER.map((slug) => projects.find((p) => p.slug === slug)!).map((p) => (
          <li key={p.slug} id={`wg-${p.slug}`} className="wg-tile" onPointerMove={glow} style={{ ["--accent" as string]: ACCENT[p.slug] ?? "#e8b870", ["--tone" as string]: TONE[p.slug] ?? "#10261f" } as CSSProperties}>
            <Link href={`/projects/${p.slug}`} className="wg-link" aria-label={`${p.title}: read the case study`}>
              <span className="wg-media">
                <Preview slug={p.slug} title={p.title} />
                <span className="wg-go">Read the case study <span aria-hidden="true">→</span></span>
              </span>
              <span className="wg-bar">
                <span className="wg-title">{p.title}</span>
                <span className="wg-kind">{p.category}</span>
              </span>
            </Link>
            <PlayPause label={p.title} />
          </li>
        ))}
      </ul>

      <p className="wg-all"><Link href="/case-studies" className="btn btn-outline">All case studies <span aria-hidden="true">→</span></Link></p>
    </section>
  );
}
