import type { Metadata } from "next";
import Image from "next/image";
import localFont from "next/font/local";
import StarField from "@/components/home/StarField";
import ChapterTrail, { type Chapter } from "@/components/case-study/ChapterTrail";
import AsapHero from "@/components/asap/AsapHero";
import AsapOverview from "@/components/asap/AsapOverview";
import AsapSection from "@/components/asap/AsapSection";
import AsapSolution from "@/components/asap/AsapSolution";
import AsapValidation from "@/components/asap/AsapValidation";
import AsapClosing from "@/components/asap/AsapClosing";
import { problems, scope, audiences, ahead, PITCH, PROTOTYPE_URL } from "@/components/asap/content";

/**
 * ASAP as a product pitch ("Gentle Spotlight"): hero, project overview, six
 * sections, closing, on the site's night sky with the vertical chapter trail.
 * Amber is the one accent; Inter carries the type.
 * Facts come from the brief and the team's own materials; no quotes, figures
 * or capabilities are invented, and future work is labelled as future.
 */
const inter = localFont({ src: "../../fonts/Inter-Variable.woff2", variable: "--font-inter", weight: "100 900", display: "swap" });

export const metadata: Metadata = {
  title: "ASAP | Ramya Yerramilli",
  description:
    "ASAP (AI-Scaffolded Action Planner) is a researched product pitch: an AI planning companion that helps people turn unfamiliar responsibilities into one clear next step.",
};

const chapters: Chapter[] = [
  { id: "intro", label: "Overview" },
  { id: "opportunity", label: "The opportunity" },
  { id: "problem", label: "The problem" },
  { id: "research", label: "Research & insight" },
  { id: "solution", label: "The solution" },
  { id: "validation", label: "Validation" },
  { id: "ahead", label: "Opportunity ahead" },
];

export default function AsapPage() {
  return (
    <div className={`night theme-deep asap cs-with-rail ${inter.variable}`} data-nav="dark">
      <StarField accent="233,208,150" />
      <ChapterTrail chapters={chapters} />
      <AsapHero />
      <AsapOverview />

      <AsapSection id="opportunity" n="01" label="The opportunity" title="What if AI could help people figure out what to do next?">
        <div className="ap-two">
          <p className="ap-body">
            ASAP (AI-Scaffolded Action Planner) is an AI-powered productivity experience designed for people navigating major life transitions. When unfamiliar responsibilities, competing deadlines, and complex tasks become difficult to manage, ASAP helps turn that uncertainty into a clear starting point and a manageable path forward.
          </p>
          <div className="ap-focus" role="img" aria-label="Three bars: one amber bar marked Now, a slate bar marked Next and a light bar marked Later">
            <div><span style={{ width: "100%" }} className="ap-bar ap-bar-amber" /><em>Now</em></div>
            <div><span style={{ width: "78%" }} className="ap-bar ap-bar-slate" /><em>Next</em></div>
            <div><span style={{ width: "56%" }} className="ap-bar ap-bar-fog" /><em>Later</em></div>
            <p>One clear focus. Everything else supports it.</p>
          </div>
        </div>
      </AsapSection>

      <AsapSection id="problem" n="02" label="The problem" title="Productivity tools assume you already know where to start." tone="band">
        <p className="ap-body ap-narrow">
          Most productivity tools help people organize tasks they already understand, while general-purpose AI can generate suggestions without providing an ongoing structure for putting them into action. For people entering a new career, returning to school, or starting a business, the challenge often begins before task management: understanding what needs to be done, how to approach it, and what to prioritize. The missing piece is guidance that helps people get started.
        </p>
        <ul className="ap-problems">
          {problems.map((p) => (
            <li key={p.t}>
              <span className={`ap-viz ap-viz-${p.viz}`} aria-hidden="true"><i /><i /><i /><i /></span>
              <h3>{p.t}</h3>
              <p>{p.d}</p>
            </li>
          ))}
        </ul>
      </AsapSection>

      <AsapSection id="research" n="03" label="Research & insight" title="People don’t just need help managing tasks. They need help figuring out how to begin.">
        <p className="ap-body ap-narrow">
          Through six user interviews, a competitive analysis of five productivity tools, a literature review, and affinity mapping, we explored how people manage unfamiliar responsibilities during major life transitions. Five recurring themes emerged: task sprawl without structure, the loss of external scaffolding, productivity tools that act as containers rather than coaches, distrust of generic AI, and the emotional impact of feeling overwhelmed. These findings revealed an opportunity to move beyond task organization and design an AI experience that provides structure, guidance, and support while helping people retain control of their decisions.
        </p>
        <ul className="ap-chips">{scope.map((s) => (<li key={s}>{s}</li>))}</ul>
        <figure className="ap-figure">
          <a href={`${PITCH}/affinity-map.jpg`} target="_blank" rel="noopener noreferrer" aria-label="Open the research synthesis at full size">
            <Image src={`${PITCH}/affinity-map.jpg`} width={4464} height={2508} alt="Research synthesis board: observations from six interviews grouped into five themes (task sprawl without structure, loss of external scaffolding, tools as containers not coaches, trust breaks with generic AI, emotional state matters), each with a design implication, converging on the core synthesis and the three product principles" sizes="(max-width: 1200px) 94vw, 1160px" loading="lazy" />
          </a>
          <figcaption>Research synthesis: observations, five themes and the design implication of each. A reconstruction of the team’s affinity mapping, not the original Miro board.</figcaption>
        </figure>
        <figure className="ap-figure ap-figure-sm">
          <Image src={`${PITCH}/competitive-map.jpg`} width={4260} height={2295} alt="Competitive positioning of Notion, Motion, Structured, Todoist, Microsoft To Do and ASAP, by AI capability against scaffolding and recovery" sizes="(max-width: 1000px) 94vw, 900px" loading="lazy" />
          <figcaption>Competitive analysis of five productivity tools, placed by AI capability and by scaffolding and recovery.</figcaption>
        </figure>
      </AsapSection>

      <AsapSection id="solution" n="04" label="The solution" title="From an overwhelming goal to one clear next step." tone="band">
        <p className="ap-body ap-narrow">
          ASAP brings contextual onboarding, AI-powered task clarification, structured task breakdowns, and step-by-step execution into one guided experience. Users describe what they need to accomplish, receive an actionable sequence with estimated durations and confidence indicators, and focus on one step at a time using built-in focus support. When they get stuck, a conversational recovery flow helps them reconsider their next move. The experience is built around three principles: Coach, Not Assistant; One Thing at a Time; and Honest AI.
        </p>
        <AsapSolution />
      </AsapSection>

      <AsapSection id="validation" n="05" label="Validation" title="We tested the experience, learned where it fell short, and iterated.">
        <p className="ap-body ap-narrow">
          We evaluated the high-fidelity, AI-integrated prototype through two rounds of moderated usability testing, with four participants in the first round and one in the second. Feedback highlighted the value of the clarification flow and the focused, one-step-at-a-time experience, while revealing opportunities to improve personalization, navigation, AI coach discoverability, and task management. We used these findings to refine the interaction flow, coaching reliability, and scope guardrails.
        </p>
        <AsapValidation />
      </AsapSection>

      <AsapSection id="ahead" n="06" label="The opportunity ahead" title="A more supportive approach to everyday productivity." tone="band">
        <p className="ap-body ap-narrow">
          ASAP explores an opportunity to bring guided, context-aware planning to people navigating unfamiliar work and responsibilities. Its initial audience includes students, early-career professionals, career changers, and new entrepreneurs, with potential to expand into educational and workplace environments. Future development could explore deeper personalization, adaptive guidance, and integrations with existing productivity ecosystems, with further validation needed to establish sustained user value and commercial potential.
        </p>
        <div className="ap-ahead">
          <div className="ap-now">
            <p className="ap-ev-k">In the prototype today</p>
            <ul>{["Role-based onboarding", "AI task clarification", "Plans with durations and confidence", "One-step focus with a timer", "Conversational recovery when stuck"].map((x) => (<li key={x}>{x}</li>))}</ul>
          </div>
          <div className="ap-next">
            <p className="ap-ev-k">Future opportunities, not built</p>
            <ul>{ahead.map((x) => (<li key={x}>{x}</li>))}</ul>
          </div>
          <div className="ap-aud">
            <p className="ap-ev-k">Initial audience</p>
            <ul>{audiences.map((x) => (<li key={x}>{x}</li>))}</ul>
            <a className="ap-link" href={PROTOTYPE_URL} target="_blank" rel="noopener noreferrer">Try the working prototype</a>
          </div>
        </div>
      </AsapSection>

      <AsapClosing />
    </div>
  );
}
