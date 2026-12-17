import Image from "next/image";
import PauseAnimations from "./PauseAnimations";
import "./home3.css";

/**
 * Home, first screen. A statement in my own voice with two highlighted phrases. Fireflies drift
 * behind. All motion is CSS (see home3.css); PauseAnimations stills it, and
 * reduced motion shows everything already in place.
 */

type Part = string | { u: string };
const LINE: Part[] = [{ u: "Product Designer" }, "designing", { u: "human-centered AI experiences." }];

export default function HomeHero() {
  return (
    <section className="hm night-hero wrap" aria-labelledby="hero-name">
      <h1 id="hero-name" className="hm-h">
        <span className="sr-only">Ramya Yerramilli, Product Designer designing human-centered AI experiences.</span>
        <span aria-hidden="true">
          {LINE.map((p, i) =>
            typeof p === "string" ? (
              <span key={i} className="hm-w" style={{ ["--i" as string]: i }}>{p}&nbsp;</span>
            ) : (
              <span key={i} className="hm-w hm-u" style={{ ["--i" as string]: i }}>
                {p.u}
                <svg className="hm-uline" viewBox="0 0 200 12" preserveAspectRatio="none" aria-hidden="true">
                  <path d="M3 7 C 40 2, 80 10, 120 6 S 180 3, 197 7" />
                </svg>
                &nbsp;
              </span>
            ),
          )}
        </span>
      </h1>

      <ul className="hv-marks hm-marks" aria-label="Highlights">
        <li>
          <Image src="/img/home/depaul-a.webp" alt="" width={420} height={440} className="hv-mark-img" />
          MS HCI, DePaul University
        </li>
      </ul>

      {/* The portrait: shrinks into the Ask Ramya button as you scroll (AskRamya.tsx). */}
      <div className="hv-side">
        <p className="hv-note" aria-hidden="true">Hi, I&rsquo;m Ramya.</p>
        <svg className="hv-arrow-svg" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path className="hv-note-path" d="M-6 19 C 2 17, 8 23, 12 35" />
          <path className="hv-note-path" d="M6 30 L12 36 L16 28" />
        </svg>
        <div className="hv-me" id="hero-portrait">
          <Image src="/img/home/ramya-watercolor-a.webp" alt="Illustrated watercolour portrait of Ramya" width={1000} height={1000} priority sizes="(max-width: 700px) 40vw, 460px" />
        </div>
      </div>

      <div className="hm-foot">
        <PauseAnimations />
        <a href="#work" className="night-scroll hm-scroll" aria-label="Scroll to the work">
          Scroll to explore
          <span className="night-scroll-line" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
