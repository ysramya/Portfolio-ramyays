import type { Metadata } from "next";
import CsStory from "@/components/case-study/CsStory";
import CsShell, { Panel, Shot } from "@/components/case-study/CsShell";
import { CsHero, CsWide } from "@/components/case-study/Eemon";

/** Wellnut on the Eemon-style template. A working VR prototype, so no clinical, adoption or engagement claims. */

export const metadata: Metadata = {
  title: "Wellnut | Ramya Yerramilli",
  description: "A VR-based emotional wellbeing companion that gives students a private, judgment-free space to express how they feel and find calm.",
};

const W = "/img/wellnut";

export default function WellnutPage() {
  return (
    <CsShell slug="wellnut" end={["The ambition is still the same.", "Make the first step toward emotional support feel a little easier."]}>
      <CsHero
        eyebrow="Case study · VR"
        title="Wellnut"
        tagline="A nutshell to express yourself."
        summary="What if getting support started with a pause, not an appointment?"
        facts={[["My role", "UX Researcher & Project Coordinator"], ["Duration", "6 months · Nov 2024 – May 2025"], ["Team", "UX research, Unreal development, environment and character art, audio"], ["Tools", "Unreal Engine, Maya, Google Forms, Perforce"]]}
      />
      <div className="es-stage">
        <Shot src={`${W}/pov-forest.jpg`} w={652} h={362} alt="In-headset view of the Wellnut forest, with the avatar waiting in the clearing." cap="The Wellnut forest, as seen in the headset." />
      </div>

        <CsStory steps={[
          {
            tab: "The problem", heading: "Students aren’t asking for help.",
            media: <div className="wn-card"><h4>The numbers — the problem</h4><b>58%</b><p>never accessed campus mental health services.</p></div>,
            body: <>
              <p className="es-aside">Even when it’s free.</p>
              <p>Universities offer mental health support, but many students experiencing stress never use it. Our research pointed to a gap between having access to support and feeling comfortable enough to ask for it.</p>
            </>,
          },
          {
            tab: "The problem", heading: "The moment before asking.",
            media: <Shot src={`${W}/brand-poster.png`} w={1423} h={2000} alt="Wellnut poster: a nutshell to express yourself, with the walnut companion wearing a headset." />,
            body: <>
              <p>It’s exam week. You’re overwhelmed, barely sleeping, and putting off asking for help.</p>
              <p>You know support exists, but taking that first step feels harder than it should.</p>
            </>,
          },
          {
            tab: "Research", heading: "Would students try VR?",
            media: <div className="wn-card"><h4>The numbers — the survey</h4><b>71%</b><p>saw value in VR meditation.</p></div>,
            body: <>
              <p>We explored whether a private, immersive experience could make emotional support feel more approachable. We surveyed 33 students across six academic disciplines to understand their attitudes toward the idea.</p>
            </>,
          },
          {
            tab: "Research", heading: "A therapist changed our approach.",
            media: <Shot src={`${W}/therapist-quote.webp`} w={1648} h={852} alt="Licensed therapist: “The avatar should model a healthy relationship by providing space, listening, and validation while maintaining appropriate boundaries. It should feel like someone who cares, without replacing human connection.”" cap="Licensed therapist, December 2024." />,
            body: <>
              <p>A licensed therapist helped us understand how a virtual companion could offer support without replacing human connection.</p>
              <p>We realized that students needed to feel heard before being guided toward meditation.</p>
            </>,
          },
          {
            tab: "The idea", heading: "One small change.",
            media: <div className="wn-card"><h4>One small change</h4><div className="wn-flow"><span><i>Acknowledge</i>(feelings)</span><em>→</em><span><i>Guide</i>(meditation)</span></div></div>,
            body: <>
              <p>Our first flow moved users straight from selecting an emotion to meditation. We changed it to acknowledge their feelings first.</p>
              <p><b>Before:</b> Select an emotion → Meditate.</p>
              <p><b>After:</b> Select → Acknowledge → Reflect → Meditate.</p>
            </>,
          },
          {
            tab: "The solution", heading: "Enter.",
            media: <Shot src={`${W}/calm-figure.png`} w={900} h={609} alt="Illustration of a person resting with closed eyes." />,
            body: <>
              <p>We created a quiet virtual forest where students could step away from everyday distractions.</p>
            </>,
          },
          {
            tab: "The solution", heading: "Express.",
            media: <Shot src={`${W}/emotion-bubbles.jpg`} w={900} h={1600} alt="Choosing an emotion bubble." />,
            body: <>
              <p>Users selected how they felt, received a personalized response from a virtual companion, and could then move into guided meditation.</p>
            </>,
          },
          {
            tab: "The solution", heading: "Connect.",
            media: <div className="wn-card"><h4>Connect</h4><img className="wn-pill" src={`${W}/hero-forest.jpg`} alt="A calm forest scene to connect and unwind." /></div>,
            body: <>
              <p>No appointments. No waiting rooms. Just a private space to pause and reconnect.</p>
            </>,
          },
          {
            tab: "The solution", heading: "Learning Unreal.",
            media: <Shot src={`${W}/blueprint-editor.jpg`} w={1600} h={900} alt="The Unreal Engine editor." />,
            body: <>
              <p>All five of us were new to Unreal Engine, so we focused on building one complete experience rather than too many unfinished features.</p>
              <p>I translated research into experience requirements and coordinated UX, development, art, and audio. We shipped two environments, emotion selection, personalized dialogue, and guided meditation.</p>
              <p>Voice AI, biometrics, and additional environments remained future possibilities.</p>
            </>,
          },
          {
            tab: "The outcome", heading: "Out of the lab.",
            media: <Shot src={`${W}/showcase-presentation.jpg`} w={1200} h={1600} alt="The team presenting Wellnut to a full room." cap="Presenting Wellnut." />,
            body: <>
              <p>In May 2025, we showcased Wellnut at the Jarvis Innovation Showcase, inviting students, faculty, and industry visitors to try the prototype.</p>
              <p>One attendee described it as:</p>
              <p className="es-ask">“This feels like talking to someone who actually cares.”</p>
            </>,
          },
          {
            tab: "The outcome", heading: "The feedback wall.",
            media: <Shot src={`${W}/wall-of-feedback.jpg`} w={1200} h={1600} alt="Sticky notes left by attendees around the team’s poster." cap="The Wall of Feedback." />,
            body: <>
              <p>Visitors shared their thoughts through sticky notes. They wanted more immersive background audio and a more expressive virtual companion.</p>
              <p>Their feedback gave us clear directions for the next iteration.</p>
            </>,
          },
          {
            tab: "The outcome", heading: "Where it stands.",
            media: <Shot src={`${W}/showcase-team.jpg`} w={1600} h={1281} alt="The team at the showcase." cap="The team at the showcase." />,
            body: <>
              <p>In six months, we moved from literature review to a working VR prototype.</p>
              <p>The initial findings were directional. The next step would be broader testing across universities, including students with experience seeking mental health support.</p>
              <p className="es-ask">The goal remains the same: make the first step toward emotional support feel a little easier.</p>
            </>,
          },
        ]} />
        <CsWide><video controls playsInline preload="metadata" aria-label="The Wellnut environment under construction"><source src={`${W}/build-environment.mp4`} type="video/mp4" /></video></CsWide>
        <CsWide><video controls playsInline preload="metadata" poster={`${W}/vr-session.jpg`} aria-label="A first-time user being guided into the headset experience"><source src={`${W}/vr-guided-session.mp4`} type="video/mp4" /></video></CsWide>
    </CsShell>
  );
}
