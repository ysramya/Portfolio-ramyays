import Image from "next/image";
import { PROTOTYPE_URL, PITCH, phone } from "./content";

/** Hero: the proposition leads; three real screens support it, small. */
export default function AsapHero() {
  const shots = [
    { ...phone("goal"), alt: "ASAP home screen with a task entered" },
    { ...phone("plan"), alt: "ASAP’s five-step plan with the first step highlighted" },
    { ...phone("focus"), alt: "ASAP focus mode with a timer for the current step" },
  ];
  return (
    <header id="intro" className="ap-hero">
      <div className="ap-wrap ap-hero-grid">
        <div className="ap-hero-copy">
          <span className="ap-logo-card"><Image className="ap-logo" src={`${PITCH}/asap-logo.png`} width={2040} height={2220} alt="ASAP" priority sizes="72px" /></span>
          <p className="ap-kicker">Product pitch · AI-Scaffolded Action Planner</p>
          <h1>What if AI could help people figure out what to do next?</h1>
          <p className="ap-lede">
            ASAP is an AI-powered action planner that helps people turn overwhelming goals and unfamiliar responsibilities into clear, manageable steps.
          </p>
          <div className="ap-actions">
            <a className="ap-btn" href={PROTOTYPE_URL} target="_blank" rel="noopener noreferrer">Explore the prototype</a>
            <a className="ap-link" href="#overview">Read the case study</a>
          </div>
        </div>
        <div className="ap-hero-shots" aria-hidden={false}>
          {shots.map((s, i) => (
            <Image key={s.src} className={`ap-hs ap-hs-${i}`} src={s.src} width={s.w} height={s.h} alt={s.alt} sizes="(max-width: 960px) 28vw, 210px" priority={i === 1} />
          ))}
        </div>
      </div>
    </header>
  );
}
