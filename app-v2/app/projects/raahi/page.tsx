import type { Metadata } from "next";
import Link from "next/link";
import StarField from "@/components/home/StarField";
import { Shot } from "@/components/case-study/CsShell";
import { lato } from "@/components/case-study/lato";
import ZoomShots from "@/components/case-study/ZoomShots";
import { Clip } from "@/components/case-study/CaseStudyPage";
import { FlowSection, FlowFinal, FlowPair } from "@/components/case-study/CsFlow";
import { CsHero } from "@/components/case-study/Eemon";
import { projects } from "@/lib/projects";
import { S } from "./Visuals";
import type { ReactNode } from "react";
import "./raahi.css";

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

/** One feature: label and title, the question it answers, the image, the result. */
function Feature({ n, title, q, img, children }: { n: number; title: string; q: string; img: ReactNode; children: ReactNode }) {
  return (
    <article className="rh-feat">
      <div className="rh-feat-head">
        <div>
          <p className="fl-label">Feature #{n}</p>
          <h3>{title}</h3>
        </div>
        <p className="rh-feat-q">{q}</p>
      </div>
      {img}
      <p className="rh-feat-res">{children}</p>
    </article>
  );
}


export default function RaahiPage() {
  const idx = projects.findIndex((p) => p.slug === "raahi");
  const prev = projects[(idx - 1 + projects.length) % projects.length];
  const next = projects[(idx + 1) % projects.length];

  return (
    <div className={`night theme-deep es rh ${lato.variable}`} data-nav="dark">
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

        <section className="rh-problem">
          <div>
            <p className="fl-label">The problem</p>
            <h2>How might designers prove a dark pattern, not just feel it?</h2>
            <p className="rh-sub">In design reviews, a dark pattern comes down to <b>a screenshot and a gut feeling</b>, and teammates <b>name the same thing differently</b>.</p>
          </div>
          <Shot src={S.select.src} w={S.select.w} h={S.select.h} alt="Raahi’s select-area step on a live page." />
        </section>

        <FlowSection
          label="The solution"
          title="The Solution."
          lead={<p>Raahi runs on the live page. Select an area, and it names each issue, sorts it, and lets you <b>export the evidence</b> for the review.</p>}
        >
          <FlowFinal>
            <Shot src={S.context.src} w={S.context.w} h={S.context.h} alt="Raahi on a live website, with the detection card listing issues grouped by pattern type." />
          </FlowFinal>
          <div id="demo" className="fl-final" style={{ marginTop: 20 }}>
            <Clip v={{ src: "/img/raahi/raahi-demo.mp4", poster: S.select.src, w: 1713, h: 971, alt: "Raahi prototype demo: switching the plugin on, selecting an area of a live page, and reviewing the detected issues", cap: "The working prototype, start to finish." }} />
          </div>
        </FlowSection>

        <FlowSection
          label="Research"
          title="What practitioners told us."
          lead={<p>We interviewed and surveyed UX practitioners to learn <b>how dark patterns come up in real reviews</b>. The survey came through a university network, so we read it as an early direction.</p>}
        >
          <div className="rh-stats">
            <div><b>12</b><span>Interviews</span></div>
            <div><b>57+</b><span>Survey responses</span></div>
            <div><b>78.9%</b><span>Meet dark patterns regularly</span></div>
          </div>
          <p className="rh-note">78.9% also wanted dark patterns flagged right on the screen, so that is where Raahi works.</p>
        </FlowSection>

        <FlowSection
          label="Key features"
          title="Three questions, three answers."
          lead={<p>Each feature started as a <b>“how might we”</b> question from the research.</p>}
        >
          <Feature n={1} title="Lives in the browser." q="How might we fit into a review without adding a new tool?" img={<Shot src={S.toolbar.src} w={S.toolbar.w} h={S.toolbar.h} alt="Raahi switched on from the browser toolbar." />}>
            Detection happens <b>where reviews already happen</b>, with no extra step.
          </Feature>
          <Feature n={2} title="Three shared names." q="How might we help a team call the same pattern by the same name?" img={<Shot src={`${DOC}/four-stage-analysis.webp`} w={2048} h={1679} alt="The Raahi detection card at four stages: detect, classify, document and discuss." />}>
            Every finding is <b>coercive</b>, <b>deceptive</b> or <b>addictive</b>, so it means the same thing to the whole team.
          </Feature>
          <Feature n={3} title="Every flag explains itself." q="How might we make an AI flag something people trust?" img={<Shot src={S.evidence.src} w={S.evidence.w} h={S.evidence.h} alt="A flagged issue expanded, showing the reason and why it matters." />}>
            Each issue shows <b>why it was flagged</b> and exports with your notes. 63.2% of practitioners were unsure about trusting AI, and the reasoning <b>earns that trust</b>.
          </Feature>
        </FlowSection>

        <FlowSection
          label="My role"
          title="Product designer and co-founder."
          lead={<p>I led the research, shaped the three-category taxonomy, designed the detection card and toolbar, and wrote the specs that took Raahi from prototype to the <b>Chrome Web Store</b>, working with engineering, legal and data science.</p>}
        >
          <FlowPair>
            <Shot src={`${DOC}/persona-taylor.webp`} w={2000} h={1333} alt="Persona Taylor Brooks, UX / Product Designer." />
            <Shot src={`${DOC}/persona-ethan.webp`} w={2000} h={1333} alt="Persona Ethan Cole, UX Lead / Design Manager." />
          </FlowPair>
        </FlowSection>

        <FlowSection
          label="Takeaway"
          title="Shipped, and still growing."
          lead={<>
            <p>Raahi won <b>1st place at DePaul’s iD Lab Shark Tank 2025</b> among 10+ teams and is live on the Chrome Web Store. Adoption is the next thing to measure.</p>
            <p>It also opened a bigger question: how dark patterns show up in generative AI. That study’s protocol and 16-category framework are ready, and the literature review is in progress.</p>
          </>}
        />

        <div className="es-end">
          <p>Spot it. Fix it.</p>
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
