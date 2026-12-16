import type { Metadata } from "next";
import Link from "next/link";
import StarField from "@/components/home/StarField";
import { Shot } from "@/components/case-study/CsShell";
import { lato } from "@/components/case-study/lato";
import ZoomShots from "@/components/case-study/ZoomShots";
import { Clip } from "@/components/case-study/CaseStudyPage";
import CsStory from "@/components/case-study/CsStory";
import { CsHero } from "@/components/case-study/Eemon";
import { projects } from "@/lib/projects";
import { S } from "./Visuals";

/**
 * Raahi case study on the Eemon-style template (components/case-study/Eemon).
 *
 * Facts kept exactly: 12 interviews, 57+ survey responses, 78.9%, the survey
 * caveat, shipped on the Chrome Web Store, the 3-category product taxonomy,
 * and the separate 16-parent-category framework for the generative-AI study,
 * whose literature review is in progress.
 */

export const metadata: Metadata = {
  title: "Raahi | Ramya Yerramilli",
  description:
    "An AI-powered browser extension that helps UX practitioners detect and document dark patterns while reviewing live websites. Research, product strategy and design by Ramya Yerramilli.",
};

const DOC = "/img/raahi/doc";


export default function RaahiPage() {
  const idx = projects.findIndex((p) => p.slug === "raahi");
  const prev = projects[(idx - 1 + projects.length) % projects.length];
  const next = projects[(idx + 1) % projects.length];

  return (
    <div className={`night theme-deep es ${lato.variable}`} data-nav="dark">
      <StarField accent="217,180,90" />
      <ZoomShots />

      <div className="es-col">
        <CsHero
          eyebrow="Case study · AI browser extension"
          title="Raahi"
          tagline="Spot it. Fix it."
          summary="A Chrome extension that detects dark patterns on live pages and classifies them as coercive, deceptive, or addictive."
          facts={[["Role", "Product & Research Lead"], ["Duration", "16 weeks"], ["Team", "Design · Engineering · Legal · Data Science"], ["Status", "Shipped on the Chrome Web Store"]]}
        >
          <p className="es-ctas">
            <a href="https://raahi-app-ivory.vercel.app/" target="_blank" rel="noopener noreferrer" className="es-btn">Try Raahi <span aria-hidden="true">&nbsp;↗</span></a>
            <a href="#demo" className="es-btn">Watch the demo <span aria-hidden="true">&nbsp;↓</span></a>
            <a href="#story" className="es-btn es-btn-ghost">View research <span aria-hidden="true">&nbsp;↓</span></a>
          </p>
        </CsHero>

        <div id="demo" className="es-stage">
          <Clip v={{ src: "/img/raahi/raahi-demo.mp4", poster: S.select.src, w: 1713, h: 971, alt: "Raahi prototype demo: switching the plugin on, selecting an area of a live page, and reviewing the detected issues", cap: "The working prototype, start to finish." }} />
        </div>


        <CsStory steps={[
            {
              tab: "The problem", heading: "The feeling",
              media: <Shot src={S.live.src} w={S.live.w} h={S.live.h} alt="A subscription page on a live website." />,
              body: <>
                <p className="es-aside">(Designers feel it too)</p>
                <p className="es-ask">You know that feeling when a website is working against you</p>
                <p>You go to cancel a subscription. The button you want is small and grey.</p>
                <p>The one that keeps you paying is big and blue.</p>
                <p>Or you reach checkout and a fee shows up that wasn’t there a minute ago.</p>
                <p className="es-ask">That’s a dark pattern. Design that steers, tricks or pressures you into something you didn’t mean to do.</p>
              </>,
            },
            {
              tab: "The problem", heading: "Three kinds",
              media: <Shot src={`${DOC}/four-stage-analysis.webp`} w={2048} h={1679} alt="The Raahi detection card at four stages: detect, classify, document and discuss." cap="Raahi naming the issues it finds." />,
              body: <>
                <p>We needed a way to talk about them, so Raahi sorts what it finds into three groups.</p>
                <p><b>Coercive.</b> It pushes you into doing something.</p>
                <p><b>Deceptive.</b> It hides or twists information.</p>
                <p><b>Addictive.</b> It keeps you coming back more than you meant to.</p>
              </>,
            },
          {
              tab: "The problem", heading: "Why that hurts",
              media: <Shot src={`${DOC}/what-people-reported.webp`} w={1672} h={941} alt="Survey insights, 19 responses: 78.9% felt misled or uncomfortable, 78.9% preferred on-screen pattern identification, 63.2% were open to trusting an AI tool, 36.8% saw loss of user trust as the top risk." />,
              body: <>
                <p>Picture walking into a review and saying “this feels manipulative.”</p>
                <p>Someone asks, “Says who?”</p>
                <p>You have a screenshot, a few notes and your gut. And the person next to you calls the same thing by a different name.</p>
                <p className="es-ask">It’s hard to change what you can’t show.</p>
              </>,
            },
            {
            tab: "Research", heading: "Easy to spot, hard to prove",
            media: <Shot src={`${DOC}/numbers.webp`} w={1672} h={941} alt="Raahi: 78.9% of surveyed practitioners regularly encounter dark patterns." />,
            body: <>
                <p className="es-ask">Designers could see the problem. They couldn’t prove it.</p>
                <p>The survey sample was self-selected through a university network, so read these as an early direction.</p>
            </>,
          },
            {
              tab: "Research", heading: "What we heard",
              media: <Shot src={S.board.src} w={S.board.w} h={S.board.h} alt="Research synthesis board with pain points, use cases, guiding questions and pattern types." cap="Our affinity board." />,
              body: <>
                <p>We asked UX practitioners how they deal with this at work. One of them put it better than we could.</p>
                <p className="es-ask">“I know dark patterns when I see them, but I have no systematic way to document or prove it to a stakeholder.”</p>
                <p>Senior UX practitioner, interview, March 2025</p>
              </>,
            },
            {
              tab: "Research", heading: "Three questions",
              media: <Shot src={`${DOC}/synthesis-questions.webp`} w={1440} h={2048} alt="Synthesis board of three questions about spotting, detecting and acting on deceptive patterns." />,
              body: <>
                <p>Everything we heard boiled down to three questions.</p>
                <p>Can people spot these patterns consistently?</p>
                <p>Can detection happen where they already work?</p>
                <p>And can they turn what they spot into something a team will act on?</p>
              </>,
            },
            {
              tab: "Research", heading: "Who we designed for",
              media: <div className="es-side">
                <Shot src={`${DOC}/persona-taylor.webp`} w={2000} h={1333} alt="Persona Taylor Brooks, 29, UX / Product Designer. Pain point: it’s hard to spot and explain potentially manipulative design patterns without breaking my workflow." />
                <Shot src={`${DOC}/persona-ethan.webp`} w={2000} h={1333} alt="Persona Ethan Cole, 32, UX Lead / Design Manager. Pain point: inconsistent issue reporting and not enough evidence to make confident design review decisions." cap="Two proto-personas, ready to validate." />
              </div>,
              body: <>
                <p>Not the person getting tricked. The person who can stop it from shipping.</p>
                <p>One reviewer shapes what thousands of users see. So we built for the designer doing the work, and the lead reviewing it.</p>
              </>,
            },
            {
              tab: "The idea", heading: "Not another app",
              media: <Shot src={S.toolbar.src} w={S.toolbar.w} h={S.toolbar.h} alt="Raahi switched on from the browser toolbar." />,
              body: <>
                <p className="es-aside">(That was a good thing)</p>
                <p className="es-ask">Research reshaped our first idea</p>
                <p>We started out assuming practitioners needed a separate place to review things.</p>
                <p>But they review live websites, in the browser. Asking them to leave it would just add one more chore.</p>
                <p className="es-ask">So Raahi became a browser extension.</p>
              </>,
            },
            {
              tab: "The idea", heading: "One shared language",
              media: <Shot src={`${DOC}/insights-to-direction.webp`} w={2000} h={1125} alt="Research input becomes key insights, which point to four design directions: detect, explain, guide, fit the workflow." cap="From research to design direction." />,
              body: <>
                <p>We assumed “dark pattern” meant the same thing to everyone.</p>
                <p>In practice, people interpreted and classified patterns differently.</p>
                <p className="es-ask">So we built a shared taxonomy.</p>
              </>,
            },
            {
              tab: "The idea", heading: "A flag isn’t enough",
              media: <Shot src={`${DOC}/research-highlights.webp`} w={1671} h={941} alt="Research highlights: 78.9% preferred on-screen identification, 47.4% wanted an explanation, 63.2% were unsure they would trust it." cap="Research highlights." />,
              body: <>
                <p>Spotting a pattern is the easy part. Explaining it is the hard part.</p>
                <p>In the survey, 47.4% wanted an explanation and 63.2% were unsure about trusting an AI tool.</p>
                <p className="es-ask">So every flag shows its reasoning and can be turned into evidence.</p>
              </>,
            },
            {
              tab: "The solution", heading: "On the page you’re already on",
              media: <Shot src={S.card.src} w={S.card.w} h={S.card.h} alt="The Raahi detection card with issues grouped by pattern type and buttons to provide suggestions and export." />,
              body: <>
                <p className="es-ask">Detect. Classify. Document. Discuss.</p>
                <p>You switch Raahi on from the toolbar and pick the part of the page that bothers you.</p>
                <p>A card tells you what it found, how severe it is and how trustworthy the design looks.</p>
                <p>Every issue gets a name. Then you add suggestions and export it, so you walk into the meeting with something better than a hunch.</p>
              </>,
            },
            {
              tab: "The solution", heading: "What I did",
              media: <Shot src={`${DOC}/prototype-flow-board.webp`} w={2048} h={980} alt="Early planning board for the prototype flow." cap="How we first imagined it working." />,
              body: <>
                <p>I was the product designer and co-founder, working with engineering, legal and data science.</p>
                <p>I ran the research and made sense of what came back.</p>
                <p>I worked on who we were building for and what to build first.</p>
                <p>I shaped the taxonomy, designed the detection card, the toolbar and the path from flag to evidence, and wrote the specs that took us from prototype to a shipped Chrome extension.</p>
              </>,
            },
            {
              tab: "The outcome", heading: "Where it stands",
              media: <Shot src={S.evidence.src} w={S.evidence.w} h={S.evidence.h} alt="A flagged issue expanded, showing the reason and why it matters." />,
            body: <>
                <p>Raahi won 1st place at DePaul’s iD Lab Shark Tank 2025, among 10+ teams.</p>
                <p className="es-ask">It’s shipped. Now comes the harder part.</p>
                <p>Raahi is a browser extension available on the Chrome Web Store, and adoption is the next thing to measure.</p>
                <p>What I’d test next: do people keep using it after the novelty wears off, do they flag things during real reviews, and does that evidence make it into conversations with stakeholders?</p>
                <p>I also want to learn more about false positives, and how well three categories hold up as new patterns appear.</p>
              </>,
            },
            {
              tab: "The outcome", heading: "What it left me with",
              media: <table className="es-table" aria-label="Where the research stands">
                <thead><tr><th scope="col">The research</th><th scope="col">Status</th></tr></thead>
                <tbody>
                  <tr><td>Problem exploration</td><td>Completed</td></tr>
                  <tr><td>Study design</td><td>Designed</td></tr>
                  <tr><td>Literature review</td><td>In progress</td></tr>
                  <tr><td>Further research and validation</td><td>Upcoming</td></tr>
                </tbody>
              </table>,
              body: <>
                <p>Building the tool opened up bigger questions for research.</p>
                <p>How do dark patterns show up in generative AI? Do they hit some people harder, especially vulnerable people or those who lean on AI a lot?</p>
                <p>That turned into a study. The protocol is designed, there’s a separate 16-parent-category framework for evaluating generative AI, and I’m writing the literature review now.</p>
              </>,
            },
        ]} />

        <div className="es-end">
          <p>I set out to design a tool.</p>
          <p>I came out of it with a shipped extension, and a question I want to keep digging into.</p>
          <p className="es-ctas">
            <a href="#demo" className="es-btn">Watch the prototype <span aria-hidden="true">&nbsp;↑</span></a>
            <Link href="/case-studies" className="es-btn es-btn-ghost">All case studies</Link>
          </p>
        </div>

        <nav aria-label="Project navigation" className="es-pn">
          <Link href={`/projects/${prev.slug}`}><span aria-hidden="true">←&nbsp;</span>{prev.title}</Link>
          <Link href={`/projects/${next.slug}`}>{next.title}<span aria-hidden="true">&nbsp;→</span></Link>
        </nav>
      </div>
    </div>
  );
}
