import Image from "next/image";
import HeroTrail from "./HeroTrail";
import PauseAnimations from "./PauseAnimations";
import "./home3.css";

/**
 * Home, first screen. A statement in my own voice with two highlighted phrases,
 * then three cards that rise out of the camp tent and float. Fireflies drift
 * behind. All motion is CSS (see home3.css); PauseAnimations stills it, and
 * reduced motion shows everything already in place.
 *
 * The three cards name the three areas on my About page, nothing new.
 */

type Part = string | { u: string };
const LINE: Part[] = [{ u: "Product Designer" }, "designing", { u: "human-centered AI experiences." }];

/* Each trail stop scrolls to the work it stands for (see HeroTrail). */
const STOPS = [
  { n: 1, title: "Researching how people trust AI", go: "raahi,invisible-impacts", hint: "Raahi · Invisible Impacts" },
  { n: 2, title: "Designing human-AI products", go: "asap,raahi", hint: "Raahi · ASAP" },
  { n: 3, title: "Shaping enterprise & SaaS tools", go: "mainstreet", hint: "Internal Performance Review Dashboard" },
] as const;

export default function HomeHero() {
  return (
    <section className="hm night-hero wrap" aria-labelledby="hero-name">
      <h1 id="hero-name" className="hm-h">
        <span className="sr-only">Ramya Yerramilli, Product Designer designing human-centered AI experiences. Want to see how</span>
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

      <p className="hm-spans" aria-hidden="true">
        <svg className="hm-spans-l" viewBox="0 0 80 60" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M76 6 C 40 8, 14 20, 8 50" /><path d="M2 40 L8 52 L18 44" /></svg>
        <span>Want to see how I</span>
        <svg className="hm-spans-r" viewBox="0 0 80 60" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 6 C 40 8, 66 20, 72 50" /><path d="M78 40 L72 52 L62 44" /></svg>
      </p>

      <HeroTrail stops={STOPS.map((s) => ({ ...s }))} />

      <ul className="hv-marks hm-marks" aria-label="Highlights">
        <li>
          <Image src="/img/home/depaul-a.webp" alt="" width={420} height={440} className="hv-mark-img" />
          MS HCI, DePaul University
        </li>
        <li>
          <Image src="/img/home/trophy-a.webp" alt="" width={360} height={360} className="hv-mark-img hv-mark-trophy" />
          1st Place, Miro × Kiro Hackathon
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
