import Image from "next/image";
import Link from "next/link";
import Glimpse from "./Glimpse";

/**
 * The illustrated journey map: the homepage's main way in.
 *
 * The painting (public/img/home/journey-map-a.webp, 2000×1125) already carries
 * the five signboards. Over it sits a layer of real links, one per stop, each
 * covering its signboard and landmark. On hover or keyboard focus a stop lights
 * up and a glimpse of what is there opens beside it (projects, the approach
 * sheet, the About card, the Playground polaroids, contact options). A gold beacon on each sign
 * hints that it can be clicked. Small touches keep the scene alive: stars
 * twinkle and the campfire glows. The painting's edges fade into the night sky
 * of the page, so it reads as part of the scene rather than a picture on it. Below the map on phones, the same five stops
 * repeat as large parchment buttons, since the painted labels get small.
 *
 * Positions are percentages of the painting, so the layer scales with it.
 */

type Stop = {
  id: string;
  label: string;
  blurb: string;
  href: string;
  /** Hit area (label + landmark), in % of the painting. */
  box: { x: number; y: number; w: number; h: number };
  /** Beacon position, in % of the painting. */
  dot: { x: number; y: number };
};

const W = 2000;
const H = 1125;
const pct = (v: number, of: number) => `${((v / of) * 100).toFixed(2)}%`;

const stops: Stop[] = [
  {
    id: "approach",
    label: "My approach",
    blurb: "How I research, frame problems and design.",
    href: "/case-studies",
    box: { x: 180, y: 770, w: 270, h: 185 },
    dot: { x: 176, y: 812 },
  },
  {
    id: "work",
    label: "Work",
    blurb: "Selected case studies, from research to shipped product.",
    href: "/case-studies",
    box: { x: 255, y: 380, w: 325, h: 220 },
    dot: { x: 405, y: 425 },
  },
  {
    id: "about",
    label: "About me",
    blurb: "My background, experience and what I care about.",
    href: "/about",
    box: { x: 760, y: 280, w: 355, h: 240 },
    dot: { x: 746, y: 324 },
  },
  {
    id: "playground",
    label: "Playground",
    blurb: "Photography, painting and cooking.",
    href: "/beyond-the-screen",
    box: { x: 720, y: 672, w: 565, h: 310 },
    dot: { x: 1006, y: 716 },
  },
  {
    id: "next",
    label: "What’s next?",
    blurb: "Open to product design roles. Let’s talk.",
    href: "#contact",
    box: { x: 1240, y: 78, w: 440, h: 115 },
    dot: { x: 1228, y: 139 },
  },
];

/** A few stars in the painted sky that twinkle (x/y in painting pixels). */
const sparkles = [
  [420, 150, 0], [560, 230, 1.2], [905, 120, 2.1], [1105, 190, 0.6], [1180, 95, 1.7],
  [1470, 230, 2.6], [1760, 150, 0.9], [300, 260, 3.1], [690, 90, 1.5],
] as const;

export default function JourneyMap() {
  return (
    <section id="journey" className="jm wrap" aria-labelledby="jm-h" style={{ scrollMarginTop: "var(--nav-h)" }}>
      <header className="jm-head">
        <p className="eyebrow eyebrow-rule">Explore the map</p>
        <h2 id="jm-h" className="jm-title">The Trail So Far</h2>
        <p className="jm-sub">Every stop is a piece of my work and story. Start at the trailhead and climb to the summit: what I&rsquo;m reaching for next.</p>
      </header>

      <div className="jm-stage" data-reveal>
        <div className="jm-map">
          <Image
            src="/img/home/journey-map-a.webp"
            alt="A hand-painted watercolor map at night: a dirt trail winds from a signpost past a backpack and boots, a telescope on a hill and a campsite, up to a flag on a snowy summit."
            width={W}
            height={H}
            priority
            sizes="(max-width: 1240px) 96vw, 1200px"
            className="jm-img"
          />

          <span className="jm-fire" aria-hidden="true" style={{ left: pct(945, W), top: pct(905, H) }} />
          {sparkles.map(([x, y, d]) => (
            <span key={`${x}-${y}`} className="jm-sparkle" aria-hidden="true" style={{ left: pct(x, W), top: pct(y, H), animationDelay: `${d}s` }} />
          ))}

          {/* Hand-written notes that say which way the trail runs. */}
          <span className="jm-note jm-note-start" aria-hidden="true" style={{ left: pct(450, W), top: pct(935, H) }}>
            <svg viewBox="0 0 60 40" className="jm-note-arrow" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M54 34 C 40 30, 22 22, 8 8" /><path d="M7 18 L7 7 L17 8" />
            </svg>
            start here
          </span>
          <span className="jm-note jm-note-summit" aria-hidden="true" style={{ left: pct(1690, W), top: pct(150, H) }}>
            <svg viewBox="0 0 60 40" className="jm-note-arrow" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M54 34 C 40 30, 22 22, 8 8" /><path d="M7 18 L7 7 L17 8" />
            </svg>
            the summit
          </span>

          {/* Ragged paper edge used by the glimpse cards. */}
          <svg width="0" height="0" aria-hidden="true" focusable="false" style={{ position: "absolute" }}>
            <filter id="paper-edge" x="-4%" y="-4%" width="108%" height="108%">
              <feTurbulence type="fractalNoise" baseFrequency="0.028" numOctaves="3" seed="7" result="n" />
              <feDisplacementMap in="SourceGraphic" in2="n" scale="11" xChannelSelector="R" yChannelSelector="G" />
            </filter>
          </svg>

          <ol className="jm-stops" aria-label="Destinations">
            {stops.map((s, i) => (
              <li
                key={s.id}
                className={`jm-stop jm-at-${s.id}`}
                style={{ left: pct(s.box.x, W), top: pct(s.box.y, H), width: pct(s.box.w, W), height: pct(s.box.h, H) }}
              >
                <Link href={s.href} className="jm-spot" aria-label={`${s.label}: ${s.blurb}`}>
                  {s.id !== "approach" && <span
                    className="jm-dot"
                    aria-hidden="true"
                    style={{
                      left: `${(((s.dot.x - s.box.x) / s.box.w) * 100).toFixed(2)}%`,
                      top: `${(((s.dot.y - s.box.y) / s.box.h) * 100).toFixed(2)}%`,
                      animationDelay: `${i * 0.5}s`,
                    }}
                  />}
                </Link>
                {/* A glimpse of what's there, shown while the stop is hovered or focused. */}
                {s.id !== "approach" && (
                  <div className="jm-glimpse" aria-hidden="true">
                    <Glimpse id={s.id} />
                  </div>
                )}
              </li>
            ))}
          </ol>
        </div>

      </div>

      {/* Phones: the painted labels get small, so the stops repeat as large signboards. */}
      <ul className="jm-chips" aria-label="Destinations">
        {stops.map((s) => (
          <li key={s.id}>
            <Link href={s.href} className="jm-chip">
              <span className="jm-chip-t">{s.label}</span>
              <span className="jm-chip-d">{s.blurb}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
