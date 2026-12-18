import type { Metadata } from "next";
import type { ReactNode } from "react";
import CsShell, { Shot } from "@/components/case-study/CsShell";
import { CsHero } from "@/components/case-study/Eemon";
import { PROTOTYPE_URL } from "@/components/asap/content";
import { DemoVideo } from "./Demo";

export const metadata: Metadata = {
  title: "ASAP | Ramya Yerramilli",
  description: "ASAP: an AI-powered productivity experience that helps people navigating unfamiliar responsibilities turn overwhelming goals into manageable actions, one step at a time.",
};

const S = "/img/asap/story";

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

export default function AsapPage() {
  return (
    <CsShell
      slug="asap"
      end={["Make the next step easier to see.", "That’s the whole idea, and I still think it’s worth chasing."]}
      actions={<a className="es-btn" href="https://asap.ramyays.com/" target="_blank" rel="noopener noreferrer">Try ASAP 2.0</a>}
    >
      <CsHero
        eyebrow="Case study · AI mobile app"
        title="ASAP"
        tagline="What do I do next?"
        summary="An AI-powered productivity experience that turns overwhelming goals into manageable actions, one step at a time."
        facts={[["Role", "Product Designer & Design Strategist"], ["Duration", "10 weeks · 2025–2026"], ["Team", "4: design, UX research, engineering, product"], ["Status", "Working prototype; 2.0 live on the web"]]}
      >
        <p className="es-ctas">
          <a className="es-btn" href={PROTOTYPE_URL} target="_blank" rel="noopener noreferrer">Try the prototype</a>
          <a className="es-btn es-btn-ghost" href="#demo">Watch the demo</a>
        </p>
      </CsHero>

      <Sec n="01. The product" title="A coach for figuring out what comes next.">
        ASAP is an AI-powered productivity experience for people navigating unfamiliar responsibilities and major life transitions. It helps turn overwhelming goals into manageable actions, one step at a time.
      </Sec>
      <Az size="l" note={<><b>The finished app</b>Pick your situation, get a short plan, then work through one step with a timer.</>}>
        <Shot src={`${S}/hero.webp`} w={1920} h={1080} alt="Three ASAP screens: choosing what describes you, a plan for preparing for a first client meeting, and focus mode with a timer." />
      </Az>
      <div id="demo" className="az r m" style={{ paddingInline: "clamp(20px, 3.5vw, 48px)" }}>
        <div className="es-fig"><DemoVideo poster="/img/asap/thumb-poster.jpg" /></div>
        <p className="az-note"><b>See it in motion</b>A walkthrough of the working prototype.</p>
      </div>

      <Sec n="02. The challenge" title="People knew what they needed to do. They just didn’t know where to begin.">
        In interviews with six participants, we found that existing productivity tools helped people organize tasks but assumed they already knew how to prioritize and break down unfamiliar work. The real gap wasn’t task management. It was knowing how to get started.
      </Sec>
      <Az size="m" inset note={<><b>Finding 01</b>Generic recommendations weren’t enough. Four scenarios, from a college student to a new founder, all stalled at the same point: the first step.</>}>
        <Shot src={`${S}/scenarios.webp`} w={1464} h={960} alt="Four scenarios: the college student, the tech newbie, the career swapper and the entrepreneur, each with an example prompt." />
      </Az>

      <Sec n="03. The journey" title="The answer wasn’t another task generator. It was a more supportive way to plan.">
        Through interviews and affinity mapping, we identified a need for context, smaller steps, and guidance when users got stuck. These insights shaped three design principles: <b>Coach, not assistant. One thing at a time. Honest AI.</b>
      </Sec>
      <Az size="s" inset note={<><b>Planning for getting stuck</b>The user flow gives “stuck” its own path, so the coach steps in instead of the user giving up.</>}>
        <Shot src={`${S}/flow-stuck.webp`} w={1678} h={1284} alt="User flow diagram, with a highlighted branch for when the user gets stuck." />
      </Az>
      <Az side="r" size="m" note={<><b>The core flow</b>Splash, setup and home, then breakdown, timer, library and done.</>}>
        <Shot src={`${S}/wireframes-c.webp`} w={2048} h={947} alt="Wireframes: splash, login, one-time setup, and the home screen empty and with a task." />
      </Az>
      <Az size="m" inset note={<><b>The moments around it</b>What you see when you feel stuck, and when everything is done.</>}>
        <Shot src={`${S}/wireframes-a.webp`} w={2048} h={1406} alt="Wireframes of the secondary screens and the core flow from breakdown to all done." />
      </Az>

      <Sec n="04. The transformation" title="From overwhelming goals to a clearer path forward.">
        We designed ASAP to guide users through clarifying their goals and breaking work into manageable steps, rather than simply generating a long list of tasks. A conversational AI coach, sequential task flow, and transparent confidence cues brought that approach into the product.
      </Sec>
      <Az size="l" note={<><b>Three steps</b>Set up the task, review the plan, focus on one step.</>}>
        <Shot src={`${S}/three-steps.webp`} w={1920} h={1080} alt="Six screens in three steps: set up the task, review the plan, focus on one step." />
      </Az>
      <Az side="r" size="s" inset note={<><b>Honest AI</b>AI needs to communicate what it’s doing, so the wait shows ASAP breaking the task down.</>}>
        <Shot src={`${S}/analyzing.webp`} w={1080} h={1080} alt="ASAP analyzing the task: “Breaking this down for you.”" />
      </Az>
      <Az size="s" inset note={<><b>One thing at a time</b>Only the first step is open, with its time and how confident the AI is.</>}>
        <Shot src={`${S}/plan-screen.webp`} w={1080} h={1080} alt="The plan screen: step one, Start Here, with a time estimate and a high-confidence label." />
      </Az>
      <div className="az-ds" style={{ paddingInline: "clamp(20px, 3.5vw, 48px)", marginTop: "clamp(56px, 7vw, 96px)" }}>
        <p className="fl-label">Design system</p>
        <h3 className="fl-title" style={{ fontSize: "clamp(24px, 2.6vw, 34px)" }}>The design system used for the app.</h3>
      </div>
      <Az side="r" size="m" note={<><b>Color</b>Slate teal and warm neutrals, with amber for the one action that matters.</>}>
        <Shot src={`${S}/colors.webp`} w={1390} h={1080} alt="Color system: slate teal primary, warm neutrals, sage and amber accents, semantic colors." />
      </Az>
      <Az size="s" inset note={<><b>Typography</b>Inter throughout, from 40px headings down to captions.</>}>
        <Shot src={`${S}/type.webp`} w={1421} h={884} alt="Typography: Inter, with heading, body, small and caption sizes." />
      </Az>
      <Az side="r" size="s" inset note={<><b>Components</b>One set of buttons, inputs and cards, in light and dark mode.</>}>
        <Shot src={`${S}/components.webp`} w={1390} h={1748} alt="UI components: primary and secondary buttons, text links, cards, inputs and selection states in light and dark mode." />
      </Az>

      <div style={{ height: 8 }} />
      <Sec n="05. The impact" title="A working prototype, tested against real user needs.">
        Across two rounds of usability testing, participants responded positively to the supportive tone, clarification flow, and one-step-at-a-time experience. Testing also revealed opportunities to improve AI reliability, personalization, and progress tracking, giving us a clearer direction for what comes next.
        <span className="es-ctas" style={{ display: "block", marginTop: 20 }}><a className="es-btn" href="https://asap.ramyays.com/" target="_blank" rel="noopener noreferrer">Try ASAP 2.0</a></span>
      </Sec>
    </CsShell>
  );
}
