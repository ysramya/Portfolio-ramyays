import type { Metadata } from "next";
import Link from "next/link";
import StarField from "@/components/home/StarField";
import { Shot } from "@/components/case-study/CsShell";
import { lato } from "@/components/case-study/lato";
import ZoomShots from "@/components/case-study/ZoomShots";
import { Clip } from "@/components/case-study/CaseStudyPage";
import { FlowSection, FlowFinal, FlowDecision, FlowReasons, FlowPair } from "@/components/case-study/CsFlow";
import { CsHero } from "@/components/case-study/Eemon";
import { projects } from "@/lib/projects";
import { S } from "./Visuals";

/**
 * Raahi case study on the vertical flow (components/case-study/CsFlow):
 * final design, the problem in brief, the decisions that led to it, why it is
 * the right answer, and the outcome.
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
            <a href="#demo" className="es-btn es-btn-ghost">Watch the demo <span aria-hidden="true">&nbsp;↓</span></a>
          </p>
        </CsHero>

        <FlowSection
          label="The final design"
          title="Detect. Classify. Document. Discuss."
          lead={<p>You switch Raahi on from the toolbar and pick the part of the page that bothers you. A card tells you what it found, how severe it is and what kind of pattern it is. Then you add suggestions and export it, so you walk into the review with evidence.</p>}
        >
          <FlowFinal caption="Raahi on a live page: the detection card names each issue and groups it by pattern type.">
            <Shot src={S.context.src} w={S.context.w} h={S.context.h} alt="Raahi on a live website, with the detection card listing issues grouped by pattern type." />
          </FlowFinal>
          <div id="demo" className="fl-final" style={{ marginTop: 20 }}>
            <Clip v={{ src: "/img/raahi/raahi-demo.mp4", poster: S.select.src, w: 1713, h: 971, alt: "Raahi prototype demo: switching the plugin on, selecting an area of a live page, and reviewing the detected issues", cap: "The working prototype, start to finish." }} />
          </div>
        </FlowSection>

        <FlowSection
          label="The problem"
          title="Designers can spot dark patterns. Proving them is the hard part."
          lead={<>
            <p>A cancel button that is small and grey next to a big blue one that keeps you paying. A fee that appears at checkout. Practitioners know these when they see them, but in a design review it comes down to a screenshot, a few notes and a gut feeling, and teammates name the same thing differently.</p>
            <p><b>78.9%</b> of the practitioners we surveyed regularly encounter dark patterns, and 78.9% preferred having them identified on the screen itself. The sample was self-selected through a university network, so read it as an early direction.</p>
          </>}
        >
          <blockquote className="fl-quote">
            “I know dark patterns when I see them, but I have no systematic way to document or prove it to a stakeholder.”
            <cite>Senior UX practitioner, interview, March 2025</cite>
          </blockquote>
        </FlowSection>

        <FlowSection
          label="How I got to the final design"
          title="Four decisions shaped Raahi"
          lead={<p>Each one came from what we heard from practitioners, and each one changed what we built.</p>}
        >
          <FlowDecision
            n={1}
            media={<Shot src={S.toolbar.src} w={S.toolbar.w} h={S.toolbar.h} alt="Raahi switched on from the browser toolbar." />}
            title="Live in the browser, not in a new app"
            why="Reviewers already work on live websites in the browser. Detection that happens there adds no extra step to their day."
          >
            <p>We started out assuming practitioners needed a separate place to review things. Research reshaped that.</p>
            <p>Asking people to leave the page they are reviewing would add one more chore, so Raahi became a browser extension you switch on from the toolbar.</p>
          </FlowDecision>

          <FlowDecision
            n={2}
            reverse
            media={<Shot src={`${DOC}/four-stage-analysis.webp`} w={2048} h={1679} alt="The Raahi detection card at four stages: detect, classify, document and discuss." />}
            title="One shared language: three kinds of dark pattern"
            why="When everyone uses the same three names, a finding means the same thing to the designer, the lead and the stakeholder."
          >
            <p>We had assumed “dark pattern” meant the same thing to everyone. In practice people classified the same pattern in different ways.</p>
            <p>So Raahi sorts what it finds into <b>coercive</b> (it pushes you), <b>deceptive</b> (it hides or twists information) and <b>addictive</b> (it keeps you coming back more than you meant to).</p>
          </FlowDecision>

          <FlowDecision
            n={3}
            media={<Shot src={S.evidence.src} w={S.evidence.w} h={S.evidence.h} alt="A flagged issue expanded, showing the reason and why it matters." />}
            title="A flag isn’t enough, so every flag shows its reasoning"
            why="47.4% of surveyed practitioners wanted an explanation and 63.2% were unsure about trusting an AI tool. Showing the reason earns trust and turns a flag into evidence."
          >
            <p>Spotting a pattern is the easy part. Explaining it is the hard part.</p>
            <p>Each issue opens to show why it was flagged and why it matters, and it can be exported with your suggestions.</p>
          </FlowDecision>

          <FlowDecision
            n={4}
            reverse
            media={<FlowPair>
              <Shot src={`${DOC}/persona-taylor.webp`} w={2000} h={1333} alt="Persona Taylor Brooks, UX / Product Designer." />
              <Shot src={`${DOC}/persona-ethan.webp`} w={2000} h={1333} alt="Persona Ethan Cole, UX Lead / Design Manager." />
            </FlowPair>}
            title="Designed for the person who can stop it shipping"
            why="One reviewer shapes what thousands of users see, so the card is built around the designer doing the work and the lead signing it off."
          >
            <p>Not the person getting tricked, but the person who can change it. Two proto-personas, a product designer and a design lead, set the order of the card: what it found, how serious it is, what to do next.</p>
          </FlowDecision>
        </FlowSection>

        <FlowSection
          label="Why this is the best solution"
          title="It fits how reviews already happen"
        >
          <FlowReasons items={[
            { title: "Where people already work", body: "It runs on the live page, so detection takes no extra tools or tabs." },
            { title: "A shared vocabulary", body: "Three categories give the whole team the same words for the same problem." },
            { title: "Evidence, not opinion", body: "Every flag carries its reasoning and exports, so a hunch becomes something a team can act on." },
          ]} />
          <div className="fl-lead">
            <p style={{ marginTop: 28 }}>I was the product designer and co-founder, working with engineering, legal and data science. I ran the research, shaped the taxonomy, designed the detection card, the toolbar and the path from flag to evidence, and wrote the specs that took us from prototype to a shipped Chrome extension.</p>
          </div>
        </FlowSection>

        <FlowSection
          label="The outcome"
          title="Shipped, and still growing"
          lead={<>
            <p>Raahi won <b>1st place at DePaul’s iD Lab Shark Tank 2025</b>, among 10+ teams, and is available on the Chrome Web Store. Adoption is the next thing to measure.</p>
            <p>Next I want to see whether people keep using it after the novelty wears off, whether they flag things in real reviews, and how well three categories hold up as new patterns appear.</p>
            <p>Building the tool also opened a bigger research question: how dark patterns show up in generative AI, and who they affect most. The study protocol is designed, a separate 16-parent-category framework is ready, and the literature review is in progress.</p>
          </>}
        />

        <div className="es-end">
          <p>I set out to design a tool.</p>
          <p>I came out of it with a shipped extension, and a question I want to keep digging into.</p>
          <p className="es-ctas">
            <a href="#demo" className="es-btn">Watch the prototype <span aria-hidden="true">&nbsp;↑</span></a>
            <Link href="/#work" className="es-btn es-btn-ghost">All case studies</Link>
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
