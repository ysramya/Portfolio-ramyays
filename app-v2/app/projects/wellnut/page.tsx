import type { Metadata } from "next";
import type { ReactNode } from "react";
import CsShell, { Shot } from "@/components/case-study/CsShell";
import { CsHero } from "@/components/case-study/Eemon";

export const metadata: Metadata = {
  title: "Wellnut | Ramya Yerramilli",
  description: "Wellnut: a VR companion that helps students take a first step toward emotional support, with an empathetic avatar and guided meditation.",
};

const S = "/img/wellnut/story";
const W = "/img/wellnut";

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

function Vid({ src, poster, label }: { src: string; poster?: string; label: string }) {
  return (
    <figure className="es-fig">
      <video className="es-img" controls playsInline preload="metadata" poster={poster} aria-label={label}><source src={src} type="video/mp4" /></video>
    </figure>
  );
}

export default function WellnutPage() {
  return (
    <CsShell slug="wellnut" end={["Be heard first.", "Then breathe."]}>
      <CsHero
        eyebrow="Case study · VR"
        title="Wellnut"
        tagline="A nutshell to express yourself."
        summary="A VR companion that helps students take a first step toward emotional support."
        facts={[["My role", "UX Researcher & Project Coordinator"], ["Duration", "6 months · Nov 2024 – May 2025"], ["Team", "UX research, Unreal development, environment and character art, audio"], ["Tools", "Unreal Engine, Maya, Google Forms, Perforce"]]}
      />

      <Sec n="01. The product" title="A private place to pause, talk, and breathe.">
        Wellnut is a VR companion designed to help students take a first step toward emotional support. Inside a calming virtual environment, students can express how they feel, talk with an empathetic avatar, and experience guided meditation—all at their own pace.
      </Sec>
      <Az size="l" note={<><b>The idea</b>A calm forest, a headset, and a small companion who listens.</>}>
        <Shot src={`${S}/concept.webp`} w={1672} h={940} alt="A student in a VR headset in a sunlit forest, with the small Wellnut companion beside her." />
      </Az>
      <Az side="r" size="s" inset note={<><b>The brand</b>A space to open up, get inspired, and embrace mindfulness.</>}>
        <Shot src={`${S}/poster.webp`} w={1423} h={2000} alt="Wellnut poster: a nutshell to express yourself, with the walnut companion wearing a headset." />
      </Az>

      <Sec n="02. The challenge" title="Support existed. Taking the first step was difficult.">
        Campus mental-health resources were available, but many students weren’t using them. Stigma, limited time, and a preference for handling things independently created a gap between needing support and asking for it. In our survey of 33 students, 61% rarely or never sought support despite experiencing a need.
      </Sec>
      <Az size="s" inset note={<><b>61%</b>of 33 students surveyed rarely or never sought support despite experiencing a need.</>}>
        <Shot src={`${S}/calm.webp`} w={900} h={609} alt="Illustration of a student resting calmly with eyes closed." />
      </Az>

      <Sec n="03. The journey" title="We discovered that being heard had to come before being guided.">
        Research showed that students saw potential in VR as a way to manage stress. But a conversation with a licensed therapist revealed an important design consideration: students shouldn’t be rushed into advice or meditation. They first needed to feel acknowledged. That insight became the foundation of Wellnut’s interaction design.
      </Sec>
      <Az side="r" size="m" note={<><b>Building the world</b>The forest environment taking shape in Unreal Engine.</>}>
        <Vid src={`${W}/build-environment.mp4`} label="The Wellnut environment under construction" />
      </Az>
      <Az size="s" inset note={<><b>Wiring the logic</b>Emotion choices connected to the avatar’s responses in Blueprints.</>}>
        <Shot src={`${S}/blueprint.webp`} w={1600} h={900} alt="Unreal Engine Blueprint editor beside the forest scene with emotion bubbles." />
      </Az>

      <Sec n="04. The transformation" title="From choosing an emotion to feeling understood.">
        We shaped the experience around a simple journey: students enter a private forest, choose how they’re feeling, and interact with an avatar that responds with empathy before introducing guided meditation. Rather than building multiple disconnected wellness features, we focused on making this one experience feel thoughtful and complete.
      </Sec>
      <Az side="r" size="s" inset note={<><b>Choose how you feel</b>Emotion bubbles like “Lonely” and “Stressed” float in the forest.</>}>
        <Shot src={`${S}/emotion-select.webp`} w={900} h={1600} alt="In-headset view: emotion bubbles reading Lonely and Stressed above the companion." />
      </Az>
      <Az size="m" note={<><b>Met with empathy</b>The companion acknowledges the feeling before guiding a meditation.</>}>
        <Shot src={`${S}/forest-avatar.webp`} w={652} h={362} alt="The Wellnut companion in the forest environment." />
      </Az>
      <Az side="r" size="m" note={<><b>The full experience</b>A first-time user guided into the headset.</>}>
        <Vid src={`${W}/vr-guided-session.mp4`} poster={`${W}/vr-session.jpg`} label="A first-time user being guided into the headset experience" />
      </Az>

      <div style={{ height: "clamp(40px, 6vw, 80px)" }} />
      <Sec n="05. The impact" title="Six months. One working VR experience.">
        Over six months, we translated student research and expert guidance into a working Unreal Engine prototype. Wellnut was presented at the Jarvis Innovation Showcase in May 2025, where attendees experienced the product firsthand and shared feedback that helped shape future improvements.
      </Sec>
      <Az size="m" note={<><b>Jarvis Innovation Showcase</b>May 2025.</>}>
        <Shot src={`${S}/showcase-talk.webp`} w={1200} h={1600} alt="The team presenting Wellnut to an audience at the showcase." />
      </Az>
      <Az side="r" size="s" inset note={<><b>The Wall of Feedback</b>Notes attendees left after trying Wellnut.</>}>
        <Shot src={`${S}/feedback-wall.webp`} w={1200} h={1600} alt="Sticky notes left by attendees around the team’s poster." />
      </Az>
      <Az size="m" inset note={<><b>The team</b>At the Jarvis Innovation Showcase.</>}>
        <Shot src={`${S}/showcase-team.webp`} w={1600} h={1281} alt="The Wellnut team at the Jarvis Innovation Showcase." />
      </Az>
    </CsShell>
  );
}
