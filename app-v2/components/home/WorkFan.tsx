"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { projects, type Project } from "@/lib/projects";

/**
 * Homepage Work, second design: a fanned deck of five tall cards, the middle
 * one raised, like a hand of cards held out to you.
 *
 * Story: the headline says what the five have in common; the deck is the
 * proof; under it a caption follows whichever card you are on (hover, focus)
 * and tells that project's one-line story, its headline result and a
 * "read the case study" button. PM Dashboard starts selected, in the middle, because it has
 * the clearest business result.
 *
 * Motion (CSS, see .wf-* in globals.css): on scroll-in the cards start
 * stacked and fan out one after another; hovering lifts a card straight and
 * nudges its neighbours aside; the caption cross-fades. Reduced motion shows
 * the fan already open and removes the movement. Phones get a swipeable row
 * instead of a fan.
 */

/** Card colours: deep jewel tones that sit on the night sky. */
const TONES: Record<string, [string, string]> = {
  mainstreet: ["#1f7f86", "#0c3a44"],
  asap: ["#7a4bb0", "#2e1b52"],
  raahi: ["#2f8f5b", "#0f3b2a"],
  wellnut: ["#3f5fd0", "#16245e"],
  "invisible-impacts": ["#c98a2e", "#5a3a0c"],
};

/** Deck order, not reading order: PM Dashboard sits in the middle, where the
 *  raised card goes, because it has the clearest business result. */
const DECK = ["raahi", "asap", "mainstreet", "wellnut", "invisible-impacts"]
  .map((slug) => projects.find((p) => p.slug === slug))
  .filter((p): p is Project => Boolean(p));
const START = DECK.findIndex((p) => p.slug === "mainstreet");

/** One plain-language headline per project, shown under the deck. It says what
 *  the project is and who it is for, so no stray number has to carry that. */
const HEADLINE: Record<string, string> = {
  mainstreet: "One dashboard that gives six Portfolio Managers their whole book at a glance",
  asap: "An AI planner that turns a vague goal into a clear next step",
  raahi: "A browser tool that turns a designer’s hunch about dark patterns into evidence",
  wellnut: "A VR companion that makes student mental-health support easier to reach",
  "invisible-impacts": "An installation that lets you see the hidden water cost of AI",
};

export default function WorkFan() {
  const [active, setActive] = useState(START);
  const mid = (DECK.length - 1) / 2;
  const cur = DECK[active];
  const deck = useRef<HTMLUListElement>(null);

  // Phones show a swipeable row, not a fan: begin centred on the first pick,
  // and let the caption follow whichever card is nearest the middle.
  useEffect(() => {
    const el = deck.current;
    if (!el || !window.matchMedia("(max-width: 899px)").matches) return;
    const cards = Array.from(el.children) as HTMLElement[];
    const start = cards[START];
    if (start) el.scrollLeft = start.offsetLeft - (el.clientWidth - start.clientWidth) / 2;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const mid = el.scrollLeft + el.clientWidth / 2;
        let best = 0;
        cards.forEach((c, i) => {
          if (Math.abs(c.offsetLeft + c.clientWidth / 2 - mid) < Math.abs(cards[best].offsetLeft + cards[best].clientWidth / 2 - mid)) best = i;
        });
        setActive(best);
      });
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      el.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section id="case-studies" className="wf wrap" aria-labelledby="work-h" style={{ scrollMarginTop: "var(--nav-h)" }}>
      <header className="wf-head">
        <p className="eyebrow eyebrow-rule">Selected work</p>
        <h2 id="work-h" className="wf-h">
          Five projects, one thread.
        </h2>
        <p className="wf-lead">Real problems, turned into things people could use.</p>
      </header>

      <ul ref={deck} className="wf-deck" data-reveal-group onMouseLeave={() => setActive(START)}>
        {DECK.map((p, i) => {
          const d = i - mid; // -2 … 2 around the middle card
          const [c1, c2] = TONES[p.slug] ?? ["#2f6f6a", "#12302e"];
          return (
            <li
              key={p.slug}
              className={`wf-card${i === active ? " is-on" : ""}`}
              style={
                {
                  ["--d" as string]: d,
                  ["--i" as string]: i,
                  ["--c1" as string]: c1,
                  ["--c2" as string]: c2,
                } as React.CSSProperties
              }
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
            >
              <Link href={`/projects/${p.slug}`} className="wf-link" aria-label={`${p.title}: read the case study`}>
                <span className="wf-top">
                  <span className="wf-title">{p.title}</span>
                  <span className="wf-type">{p.productType}</span>
                </span>
                <span className="wf-pic">
                  <Image src={p.image} alt="" fill sizes="(max-width: 900px) 70vw, 260px" className="wf-img" />
                </span>
                <span className="wf-go" aria-hidden="true">
                  Read it <span>&#8599;</span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>

      <div className="wf-cap" aria-live="polite">
        <div key={cur.slug} className="wf-cap-in">
          <p className="wf-cap-meta">
            {cur.category}
            {cur.duration ? ` · ${cur.duration}` : ""}
          </p>
          <h3 className="wf-cap-h">{HEADLINE[cur.slug] ?? cur.description}</h3>
          <Link href={`/projects/${cur.slug}`} className="btn">
            Read the {cur.title} case study <span aria-hidden="true">&#8594;</span>
          </Link>
        </div>
      </div>

      <p className="wf-all">
        <Link href="/case-studies" className="btn btn-outline">
          All case studies <span aria-hidden="true">&#8594;</span>
        </Link>
        <a href="/resume.pdf" target="_blank" rel="noopener" className="btn btn-outline">
          Résumé <span aria-hidden="true">&#8599;</span>
        </a>
      </p>
    </section>
  );
}
