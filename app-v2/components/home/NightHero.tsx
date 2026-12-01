import Link from "next/link";
import Image from "next/image";

/**
 * First scroll: centred. Her title, two actions, a short description, three proof
 * points, scroll cue.
 * Motion (all CSS, see .hv-* in globals.css): the name rises out of a line
 * mask, the rest staggers in behind it, buttons lift on hover, and the whole
 * block eases up and fades as you scroll away from it.
 */
export default function NightHero() {
  return (
    <section className="night-hero wrap" aria-labelledby="hero-name">
      <div className="hv">
        <h1 id="hero-name" className="hv-name">
          <span className="sr-only">Ramya Yerramilli, </span>
          <span className="hv-line"><span className="hv-line-in" style={{ ["--i" as string]: 1 }}>Product designer, AI experiences</span></span>
        </h1>

        <p className="hv-cta hv-in" style={{ ["--i" as string]: 3 }}>
          <Link href="#case-studies" className="btn hv-btn">
            View the work <span className="hv-arrow" aria-hidden="true">↓</span>
          </Link>
          <Link href="/about" className="btn btn-outline hv-btn">
            About me <span className="hv-arrow" aria-hidden="true">→</span>
          </Link>
        </p>

        <p className="hv-tag hv-in" style={{ ["--i" as string]: 4 }}>
          <span className="hv-desc">
            I explore how people interact with intelligent systems and translate those insights into useful,
            intuitive products. My work spans AI experiences, enterprise tools, and complex digital workflows.
          </span>
        </p>

        <ul className="hv-proof hv-in" style={{ ["--i" as string]: 5 }} aria-label="Highlights">
          <li>MS HCI, DePaul University</li>
          <li>1st Place, Miro × Kiro Hackathon</li>
          <li>iD Lab Shark Tank Winner</li>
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
        <div className="hv-me" aria-hidden="true">
          <Image src="/img/about/ramya-illustration.png" alt="" width={915} height={980} priority sizes="(max-width: 700px) 36vw, 290px" />
        </div>
      </div>

      <Link href="#case-studies" className="night-scroll" aria-label="Scroll to the work">
        <span>Scroll to explore</span>
        <span className="night-scroll-line" aria-hidden="true" />
      </Link>
    </section>
  );
}
