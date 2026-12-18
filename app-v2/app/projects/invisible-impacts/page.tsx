import type { Metadata } from "next";
import type { ReactNode } from "react";
import CsShell, { Shot } from "@/components/case-study/CsShell";
import { CsHero } from "@/components/case-study/Eemon";

/**
 * Cost of a Click (Invisible Impacts). The 85% / 73% / 30% figures are
 * self-reported exit-survey responses; 6M+ is reach, not behavior change.
 */

export const metadata: Metadata = {
  title: "Cost of a Click | Ramya Yerramilli",
  description: "An interactive installation that connects everyday AI interactions to their hidden water cost, through a physical water response and a digital visualization.",
};

const S = "/img/coac/story";
const C = "/img/coac";

/** Section opener: title on the left, the story text on the right. */
function Sec({ n, title, children }: { n: string; title: string; children: ReactNode }) {
  return (
    <section className="fl-sec" style={{ borderBottom: 0, paddingBottom: 0 }}>
      <p className="fl-label">{n}</p>
      <div className="az-intro">
        <h2 className="fl-title">{title}</h2>
        <div className="fl-lead"><p>{children}</p></div>
      </div>
    </section>
  );
}

/** One image, sized small/medium/large, on the left or right with a short note beside it. */
function Az({ side = "l", size = "m", inset, note, children }: { side?: "l" | "r"; size?: "s" | "m" | "l"; inset?: boolean; note: ReactNode; children: ReactNode }) {
  return (
    <div className={`az ${size}${side === "r" ? " r" : ""}${inset ? " in" : ""}`} style={{ paddingInline: "clamp(20px, 3.5vw, 48px)" }}>
      {children}
      <p className="az-note">{note}</p>
    </div>
  );
}

export default function InvisibleImpactsPage() {
  return (
    <CsShell slug="invisible-impacts" end={["Don’t just explain it.", "Let people experience it."]}>
      <CsHero
        long
        eyebrow="Case study · Invisible Impacts"
        title="Cost of a Click"
        tagline="Every prompt leaves a mark."
        summary="An interactive installation that makes AI’s invisible water cost tangible."
        facts={[["Role", "Lead UX researcher"], ["Duration", "10 weeks"], ["Team", "UX researcher · UI designer · developer · PM"], ["Platform", "Installation, Arduino + web"]]}
      />

      <Sec n="01. The product" title="Making AI’s invisible water cost tangible.">
        An interactive installation that connects everyday AI interactions to their hidden environmental cost. Every prompt triggers a physical water response, alongside a digital visualization that helps people understand the resources behind the technology.
      </Sec>
      <Az size="m" note={<><b>The installation</b>A lit water tank, a monitor above it, and a laptop for prompts.</>}>
        <Shot src={`${S}/installation.webp`} w={1568} h={2048} alt="The installation: a lit water tank, a monitor above it and a laptop beside it on a DePaul table." />
      </Az>
      <Az side="r" size="m" inset note={<><b>The room</b>The tank alongside a four-panel video wall.</>}>
        <Shot src={`${S}/room.webp`} w={1280} h={960} alt="The exhibition room with the lit tank and the video wall." />
      </Az>

      <Sec n="02. The challenge" title="We could see what AI generated. But not what it consumed.">
        AI interfaces make using the technology effortless, while hiding the infrastructure behind it—data centers, energy, and water for cooling. We wanted to close the gap between interacting with AI and understanding its environmental footprint.
      </Sec>
      <Az size="s" inset note={<><b>Invisible Impact. Visible Change.</b>The companion website, with the scale behind everyday AI use.</>}>
        <Shot src={`${S}/website.webp`} w={1080} h={1080} alt="The Invisible Impact website on a laptop: 800M active users, 1B queries daily, 2M gallons of water." />
      </Az>

      <Sec n="03. The journey" title="We moved beyond showing statistics to creating an experience.">
        Research with 15 interviewees and 42 survey respondents helped us explore how people understood AI’s environmental impact. Instead of another awareness campaign, we explored a more immediate approach: what if people could actually see and experience the water associated with an AI interaction?
      </Sec>
      <Az side="r" size="s" note={<><b>Testing the pump</b>Early trials of the water mechanism.</>}>
        <Shot src={`${S}/pump-test.webp`} w={864} h={1152} alt="Two teammates testing a pump in a bucket of water." />
      </Az>
      <Az size="s" inset note={<><b>The mechanism</b>A small pump, ready to move water on every prompt.</>}>
        <Shot src={`${S}/pump.webp`} w={1536} h={2048} alt="A small submersible pump in a bucket of water." />
      </Az>

      <Sec n="04. The transformation" title="From a digital prompt to a physical consequence.">
        We connected an AI interaction to a physical water mechanism and a digital feedback interface. As visitors entered prompts, the installation responded with water movement and visual information—turning an abstract environmental cost into something tangible.
      </Sec>
      <Az side="r" size="s" inset note={<><b>Prompt to pump</b>An Arduino and relay link each prompt to the water.</>}>
        <Shot src={`${S}/arduino.webp`} w={1536} h={2048} alt="An Arduino board wired to a relay module." />
      </Az>
      <Az size="m" note={<><b>The digital layer</b>The video wall invited visitors to scan for more.</>}>
        <Shot src={`${S}/screen.webp`} w={960} h={1280} alt="The video wall reading Cost of a Click with a QR code to scan for more information." />
      </Az>
      <Az side="r" size="m" inset note={<><b>Take-home cards</b>Printed cards that carried the message beyond the room.</>}>
        <Shot src={`${S}/cards.webp`} w={1280} h={496} alt="Cost of a Click printed cards laid out on a table." />
      </Az>

      <div style={{ height: "clamp(40px, 6vw, 80px)" }} />
      <Sec n="05. The impact" title="An installation that made people look twice at AI.">
        Exhibited at the DePaul Summer Showcase 2025 and awarded the DePaul Summer Impact Grant, the project reached beyond the exhibition, with its footage later receiving over 6 million TikTok views. Exit-survey responses showed increased environmental awareness and reported intent to use AI more mindfully.
      </Sec>
      <Az size="m" note={<><b>The numbers</b>Self-reported exit-survey responses, plus social reach.</>}>
        <Shot src={`${S}/results.webp`} w={1187} h={1325} alt="Results: 85% reported greater awareness, 73% intend to use AI more mindfully, 30% increase in informed decision-making, 6M+ social media views." />
      </Az>
      <Az side="r" size="s" inset note={<><b>6M+ views</b>The footage that travelled beyond the showcase.</>}>
        <figure className="es-fig"><video className="es-img" controls playsInline preload="metadata" poster={`${C}/tiktok-poster.jpg`} aria-label="TikTok footage of visitors interacting with the installation"><source src={`${C}/tiktok-viral.mp4`} type="video/mp4" /></video></figure>
      </Az>
      <Az size="m" inset note={<><b>The team</b>At the DePaul Summer Showcase 2025.</>}>
        <Shot src={`${S}/team.webp`} w={1152} h={864} alt="The team standing beside the installation at the showcase." />
      </Az>
    </CsShell>
  );
}
