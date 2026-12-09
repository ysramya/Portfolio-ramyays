"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export type Chapter = { id: string; label: string };

/**
 * Fixed vertical project navigation: a thin dotted trail through small
 * chapter markers, the active one in gold, a small tent at the foot. Desktop
 * and tablet get the labelled rail; phones get a slim column of dots. The
 * chapter being read stays at full strength and the others dim. One IntersectionObserver tracks the
 * active chapter (no scroll listeners); links are plain in-page anchors.
 */
export default function ChapterTrail({ chapters }: { chapters: Chapter[] }) {
  const [active, setActive] = useState(chapters[0]?.id);

  useEffect(() => {
    const els = chapters.map((c) => document.getElementById(c.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        // The chapter crossing the reading line (just above mid-screen) is active.
        const hit = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (hit) setActive(hit.target.id);
      },
      { rootMargin: "-38% 0px -58% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [chapters]);

  // Dim every chapter except the one being read.
  useEffect(() => {
    chapters.forEach((c) => document.getElementById(c.id)?.toggleAttribute("data-dim", c.id !== active));
  }, [active, chapters]);

  return (
    <>
      {/* Rail: wide screens */}
      <nav className="ct-rail" aria-label="Case study chapters">
        <ol>
          {chapters.map((c) => (
            <li key={c.id}>
              <a href={`#${c.id}`} aria-current={c.id === active ? "location" : undefined} onClick={() => setActive(c.id)}>
                <span className="ct-dot" aria-hidden="true" />
                <span className="ct-label">{c.label}</span>
              </a>
            </li>
          ))}
        </ol>
        {/* A little watercolor camp at the foot of the trail: the same pines
            and tent as the homepage. */}
        <div className="ct-camp" aria-hidden="true">
          <svg className="ct-camp-ground" viewBox="0 0 160 40" preserveAspectRatio="none">
            <defs>
              <filter id="ct-paint"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="4" /><feDisplacementMap in="SourceGraphic" scale="3" /></filter>
              <linearGradient id="ct-hill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3f6b4c" /><stop offset=".55" stopColor="#1f3a2b" /><stop offset="1" stopColor="#0b1410" stopOpacity="0" /></linearGradient>
            </defs>
            <path filter="url(#ct-paint)" fill="#1a2e24" opacity=".7" d="M0 22C30 10 60 9 92 14s52 2 68 8v18H0z" />
            <path filter="url(#ct-paint)" fill="url(#ct-hill)" d="M0 26C24 15 56 12 84 15s56 4 76 12v13H0z" />
            <path fill="none" stroke="#8fe3bd" strokeOpacity=".35" strokeWidth=".8" d="M6 24C30 15 58 13 84 16s50 4 70 11" />
            {/* soft contact shadow under the tent */}
            <ellipse cx="80" cy="21" rx="34" ry="4" fill="#050b07" opacity=".5" />
            <g stroke="#6fae86" strokeWidth=".9" strokeLinecap="round" opacity=".8"><path d="M18 22l-1-4M19 22l1-4M118 18l-1-4M119 18l1-3M140 22l0-4M141 22l2-3" /></g>
            <g fill="#e9d096"><circle cx="58" cy="17.5" r=".9" /><circle cx="128" cy="19.5" r=".8" /></g>
          </svg>
          <Image src="/img/home/trees-a.webp" alt="" width={800} height={800} sizes="70px" className="ct-camp-trees" />
          <Image src="/img/home/tent-a.webp" alt="" width={800} height={800} sizes="80px" className="ct-camp-tent" />
          <Image src="/img/home/trees-a.webp" alt="" width={800} height={800} sizes="56px" className="ct-camp-trees ct-camp-trees-r" />
          {/* Foreground grass, painted over the bases so nothing can float. */}
          <svg className="ct-camp-ground ct-camp-front" viewBox="0 0 160 40" preserveAspectRatio="none">
            <path filter="url(#ct-paint)" fill="url(#ct-hill)" d="M0 28C24 21 52 19.5 80 20.5s56 2 80 9V40H0z" />
            <g stroke="#6fae86" strokeWidth=".9" strokeLinecap="round" fill="none">
              <path d="M10 27l-1-4M12 27l1-5M34 22l-1-4M36 22l1-3M56 21l-1-4M58 21l1-3M80 21l-1-3M82 21l1-4M104 21.5l-1-4M106 22l1-3M130 24l-1-4M132 24l1-3M150 28l0-4" />
            </g>
          </svg>
        </div>
      </nav>

      {/* Dots: phones. A slim vertical rail on the left, no labels. */}
      <nav className="ct-dots" aria-label="Case study chapters">
        <ol>
          {chapters.map((c) => (
            <li key={c.id}>
              <a href={`#${c.id}`} aria-label={c.label} aria-current={c.id === active ? "location" : undefined} onClick={() => setActive(c.id)}>
                <span className="ct-dot" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}
