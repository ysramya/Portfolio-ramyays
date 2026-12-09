import Link from "next/link";
import Image from "next/image";

/**
 * First scroll: who I am in one line, a short introduction, two credibility
 * markers (DePaul crest, hackathon trophy), and the watercolor portrait with a
 * hand-written "Hi, I'm Ramya". On scroll the portrait shrinks into the corner
 * as the Ask Ramya button (components/AskRamya.tsx).
 * No buttons: the journey map right below is the way in.
 * Motion (all CSS, see .hv-* in globals.css): the title rises out of a line
 * mask, the rest staggers in behind it.
 */
export default function NightHero() {
  return (
    <section className="night-hero wrap" aria-labelledby="hero-name">
      <div className="hv">
        <h1 id="hero-name" className="hv-name">
          <span className="sr-only">Ramya Yerramilli, </span>
          <span className="hv-line"><span className="hv-line-in" style={{ ["--i" as string]: 1 }}>Product Designer, Human-AI Experiences</span></span>
        </h1>

        <p className="hv-tag hv-in" style={{ ["--i" as string]: 3 }}>
          <span className="hv-desc">
            I explore how people interact with intelligent systems, and turn what I learn into useful, intuitive products.
          </span>
        </p>

        <ul className="hv-marks hv-in" style={{ ["--i" as string]: 4 }} aria-label="Highlights">
          <li>
            <Image src="/img/home/depaul-a.webp" alt="" width={420} height={440} className="hv-mark-img" />
            MS HCI, DePaul University
          </li>
          <li>
            <Image src="/img/home/trophy-a.webp" alt="" width={360} height={360} className="hv-mark-img hv-mark-trophy" />
            1st Place, Miro × Kiro Hackathon
          </li>
        </ul>
      </div>

      <div className="hv-side">
        <p className="hv-note" aria-hidden="true">Hi, I&rsquo;m Ramya</p>
        <svg className="hv-arrow-svg" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path className="hv-note-path" d="M-6 19 C 2 17, 8 23, 12 35" />
          <path className="hv-note-path" d="M6 30 L12 36 L16 28" />
        </svg>
        <svg className="hv-arrow-top" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path className="hv-note-path" d="M10 -31 C 24 -30 32 -16 38 4" />
          <path className="hv-note-path" d="M31 -4 L38 5 L43 -4" />
        </svg>
        {/* The portrait's place in the hero. When the Ask Ramya button is on, it
            sits exactly here at the top of the page and shrinks into the corner
            circle as you scroll (components/AskRamya.tsx); this copy is then
            hidden. Without the chat, this image simply stays. */}
        <div className="hv-me" id="hero-portrait" aria-hidden="true">
          <Image src="/img/home/ramya-watercolor-a.webp" alt="" width={1000} height={1000} priority sizes="(max-width: 700px) 36vw, 320px" />
        </div>
      </div>

      <Link href="#journey" className="night-scroll" aria-label="Scroll to the journey map">
        <span>Scroll to explore</span>
        <span className="night-scroll-line" aria-hidden="true" />
      </Link>
    </section>
  );
}
