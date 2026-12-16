import type { Metadata } from "next";
import Image from "next/image";
import CsStory from "@/components/case-study/CsStory";
import CsShell, { Panel, Shot } from "@/components/case-study/CsShell";
import { CsHero } from "@/components/case-study/Eemon";
import { PITCH, PROTOTYPE_URL, phone, quotes } from "@/components/asap/content";
import { DemoVideo } from "./Demo";

/**
 * ASAP on the Eemon-style template. Facts come from the brief and the team's
 * own materials; future work is labelled as future.
 */

export const metadata: Metadata = {
  title: "ASAP | Ramya Yerramilli",
  description: "ASAP (AI-Scaffolded Action Planner): an AI planning companion that helps people turn unfamiliar responsibilities into one clear next step.",
};

function Phones({ shots }: { shots: [string, string][] }) {
  return (
    <div className="es-phones">
      {shots.map(([n, alt]) => {
        const s = phone(n);
        return <Image key={n} src={s.src} width={s.w} height={s.h} alt={alt} sizes="(max-width: 860px) 30vw, 270px" className="cs-shot es-img" />;
      })}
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
        summary="An AI-powered action planner that turns overwhelming goals and unfamiliar responsibilities into clear, manageable steps."
        facts={[["Role", "Product Designer & Design Strategist"], ["Duration", "10 weeks · 2025–2026"], ["Team", "4: design, UX research, engineering, product"], ["Status", "Working prototype; 2.0 live on the web"]]}
      >
        <p className="es-ctas">
          <a className="es-btn" href={PROTOTYPE_URL} target="_blank" rel="noopener noreferrer">Try the prototype</a>
          <a className="es-btn es-btn-ghost" href="#demo">Watch the demo</a>
        </p>
      </CsHero>
      <div id="demo" className="es-stage">
        <DemoVideo poster="/img/asap/thumb-poster.jpg" />
      </div>

        <CsStory steps={[
          {
            tab: "The problem", heading: "New job, new everything.",
            media: <Shot src={`${PITCH}/new-request.gif`} w={507} h={505} alt="Storyboard: a new request comes in, asking someone to prepare for a client meeting." />,
            body: <>
              <p>Starting something unfamiliar often means figuring everything out as you go.</p>
              <p>You add a task to your to-do list, open a chatbot for advice, and still find yourself wondering where to begin.</p>
            </>,
          },
          {
            tab: "The problem", heading: "Where existing tools fall short.",
            media: <Shot src={`${PITCH}/competitive-map.jpg`} w={4260} h={2295} alt="Competitive positioning of Notion, Motion, Structured, Todoist, Microsoft To Do and ASAP, by AI capability against scaffolding and recovery." cap="Five productivity tools, compared." />,
            body: <>
              <p>To-do apps organize tasks. Chatbots offer suggestions. But neither necessarily helps you work through something you’ve never done before.</p>
              <p className="es-ask">The real challenge isn’t managing the task. It’s figuring out the first step.</p>
            </>,
          },
          {
            tab: "Research", heading: "What we heard.",
            media: <Shot src={`${PITCH}/affinity-map.jpg`} w={4464} h={2508} alt="Research synthesis board grouping interview observations into five themes, each with a design implication." cap="A reconstruction of the team’s affinity mapping." />,
            body: <>
              <p>We interviewed six people aged 18–34 and reviewed five productivity tools.</p>
              <p>Five patterns emerged: unstructured tasks, missing guidance, tools that simply store tasks, distrust of generic AI, and the difficulty of processing information when overwhelmed.</p>
              <p className="es-ask">People needed more than another task manager. They needed guidance.</p>
            </>,
          },
          {
            tab: "The idea", heading: "Three principles shaped ASAP.",
            media: <Shot src={`${PITCH}/principles-v2.webp`} w={1753} h={897} alt="Our the values that guide ASAP: coach, not assistant (supportive); one thing at a time (focused); honest AI (trustworthy)." />,
            body: <>
              <p><b>Coach, not assistant.</b> Guide people through unfamiliar tasks rather than doing everything for them.</p>
              <p><b>One thing at a time.</b> Reduce cognitive load by keeping the next action clear.</p>
              <p><b>Honest AI.</b> Make uncertainty visible and let users question suggestions.</p>
            </>,
          },
          {
            tab: "The idea", heading: "From overwhelmed to organized.",
            media: <Shot src={`${PITCH}/journey-map.webp`} w={1774} h={887} alt="User journey map: notice, reflect, prioritize and plan, moving from overwhelmed to curious, focused and clear." />,
            body: <>
              <p>We designed a four-step journey: Notice, Reflect, Prioritize, and Plan.</p>
              <p>Users start by getting everything out of their heads and work toward one clear next step.</p>
            </>,
          },
          {
            tab: "The solution", heading: "Start with your situation.",
            media: <Phones shots={[["clarify", "Role-based onboarding"], ["goal", "A task entered: prepare for a first client meeting"]]} />,
            body: <>
              <p>Instead of immediately generating a to-do list, ASAP asks what’s going on and what the user is trying to accomplish.</p>
              <p>When something is unclear, it asks before making assumptions.</p>
            </>,
          },
          {
            tab: "The solution", heading: "Turn it into a plan.",
            media: <Phones shots={[["plan", "A five-step plan for an early-career professional"], ["confidence", "Confidence labels on each step"]]} />,
            body: <>
              <p>ASAP breaks the goal into manageable steps, with estimated time and confidence levels.</p>
              <p>Users can review and question the plan before moving forward.</p>
            </>,
          },
          {
            tab: "The solution", heading: "Focus on one step.",
            media: <Phones shots={[["steps-locked", "The first step marked Start Here, later steps locked"], ["focus", "Focus mode with a 15-minute timer"]]} />,
            body: <>
              <p>Rather than showing everything at once, ASAP brings the current action forward and lets users work through it at their own pace.</p>
            </>,
          },
          {
            tab: "The solution", heading: "When you get stuck.",
            media: <Shot src={`${PITCH}/coach-path.webp`} w={1672} h={941} alt="The coach asks: what do you see on the screen? Do you see something else? If you could do one thing right now, what would it be? What would you do next?" />,
            body: <>
              <p>The coach helps users think through the problem instead of simply handing them an answer.</p>
              <p>It asks questions that help them identify their own next move.</p>
            </>,
          },
          {
            tab: "The outcome", heading: "Putting it to the test.",
            media: <Shot src={`${PITCH}/how-we-tested.webp`} w={1753} h={897} alt="How we tested the experience: two rounds of usability testing; a working prototype with live AI; four people in round one and one in round two; tracked task completion, ease of use and coaching experience." />,
            body: <>
              <p>We tested the prototype by asking participants to move from an overwhelming task to a concrete first step.</p>
              <p>The main workflow showed promise, but the coaching experience needed more work.</p>
              <p>I also ran a separate usability test of the prototype with 10 participants diagnosed with ADHD.</p>
            </>,
          },
          {
            tab: "The outcome", heading: "The results",
            media: <div className="es-results">
              <table>
                <thead><tr><th scope="col">Measure</th><th scope="col">Round 1 · 4 people</th><th scope="col">Round 2 · 1 person</th></tr></thead>
                <tbody>
                  <tr><th scope="row">Finished the main path</th><td><b>3 of 4</b>3 sessions recorded to the end</td><td><b>1 of 1</b>with help from the moderator</td></tr>
                  <tr><th scope="row">Ease of use</th><td><b>5, 5, 4</b>from 3 sessions</td><td><b>4</b></td></tr>
                  <tr><th scope="row">AI coach worked</th><td><b>2 of 4</b>sessions</td><td><b>Next focus</b>reliability</td></tr>
                </tbody>
              </table>
            </div>,
            body: <>
              <p className="es-ask">The main path mostly worked. The coach became our next focus.</p>
              <p>The part meant to help when you’re stuck was the clearest place to improve.</p>
            </>,
          },
          {
            tab: "The outcome", heading: "What people said",
            media: <div className="es-quotes">
              {[quotes[0], quotes[2], quotes[4]].map((q) => (
                <blockquote key={q.q}><p>“{q.q}”</p><footer>{q.by} · {q.role} · {q.note}</footer></blockquote>
              ))}
            </div>,
            body: <>
              <p className="es-ask">The clarifying questions and the one-step focus landed.</p>
              <p>People noticed that it asked about their situation first, and that it admitted when it wasn’t sure.</p>
            </>,
          },
          {
            tab: "The outcome", heading: "What we learned.",
            media: <div className="es-duo">
              <Panel label="Needed work" items={["Personalization", "Navigation", "Finding the AI coach", "Managing tasks"]} />
              <Panel label="What we reworked" items={["Interaction flow", "Coaching reliability", "Scope guardrails"]} />
            </div>,
            body: <>
              <p>Participants responded well to clarifying questions, focused actions, and an AI that acknowledged uncertainty.</p>
              <p>The biggest opportunity was making the coach more useful when users got stuck.</p>
            </>,
          },
          {
            tab: "The outcome", heading: "From prototype to ASAP 2.0.",
            media: <Shot src={`${PITCH}/asap-2.png`} w={2560} h={1600} alt="The ASAP 2.0 web app sign-in screen: Feeling overwhelmed? Find your starting point." />,
            body: <>
              <p>I wanted to take those ideas beyond the initial prototype, so I built ASAP 2.0 as a published web application.</p>
              <p>The new version explores more adaptive task breakdown, personalized guidance, and calendar integration, helping users move from planning to action.</p>
              <p className="es-ask">The idea remains simple.</p>
              <p>You don’t always need another tool to manage your tasks.</p>
              <p>Sometimes, you just need help figuring out where to begin.</p>
              <p className="es-ctas"><a className="es-btn" href="https://asap.ramyays.com/" target="_blank" rel="noopener noreferrer">Try ASAP 2.0</a></p>
            </>,
          },
        ]} />
    </CsShell>
  );
}
