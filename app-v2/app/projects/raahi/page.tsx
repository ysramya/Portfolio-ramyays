import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import StarField from "@/components/home/StarField";
import ChapterTrail, { type Chapter } from "@/components/case-study/ChapterTrail";
import ZoomShots from "@/components/case-study/ZoomShots";
import { Clip } from "@/components/case-study/CaseStudyPage";
import { projects } from "@/lib/projects";
import { S } from "./Visuals";

/**
 * Raahi case study, per the "Claude Code master brief" (trimmed at Ramya's
 * request: no hero screenshot, no solution walkthrough): five chapters, image-led
 * (about 80% visuals), near-black (#080A09) with mint (#8FE3BD) accents.
 *
 * Every product image is a real prototype screen; every research image is a
 * slide or board from the project deck (public/img/raahi/doc, extracted from
 * Ramya's PDF). Screens and slides are shown whole (object-fit: contain) and
 * open full size on click.
 *
 * Facts kept exactly: 12 interviews, 57+ survey responses, 78.9%, the survey
 * caveat, working prototype (not shipped), the 3-category product taxonomy,
 * and the separate 16-parent-category framework for the generative-AI study,
 * whose literature review is in progress.
 */

export const metadata: Metadata = {
  title: "Raahi | Ramya Yerramilli",
  description:
    "An AI-powered browser extension that helps UX practitioners detect and document dark patterns while reviewing live websites. Research, product strategy and design by Ramya Yerramilli.",
};

const chapters: Chapter[] = [
  { id: "overview", label: "Overview" },
  { id: "define", label: "Dark patterns" },
  { id: "challenge", label: "Challenge & research" },
  { id: "direction", label: "Product direction" },
  { id: "role", label: "Decisions & my role" },
  { id: "outcomes", label: "Outcomes & reflections" },
];

const DOC = "/img/raahi/doc";

/* ── Small building blocks ─────────────────────────────────────────────── */

function ChapterHead({ n, label, title, children }: { n: string; label: string; title: ReactNode; children?: ReactNode }) {
  return (
    <header className="rh-head" data-reveal>
      <p className="rh-kicker"><span>{n}</span> {label}</p>
      <h2 className="rh-h2">{title}</h2>
      {children && <p className="rh-lede">{children}</p>}
    </header>
  );
}

/** A real screen or slide, shown whole, click to zoom. */
function Shot({ src, w, h, alt, cap, max, priority = false, frame = true }: { src: string; w: number; h: number; alt: string; cap?: ReactNode; max?: number; priority?: boolean; frame?: boolean }) {
  return (
    <figure className={`rh-fig ${frame ? "rh-frame" : ""}`} data-reveal style={max ? { maxWidth: max, marginInline: "auto" } : undefined}>
      <Image src={src} width={w} height={h} alt={alt} quality={90} priority={priority} sizes={`(max-width: ${max ?? 1200}px) 94vw, ${max ?? 1200}px`} className="cs-shot rh-img" />
      {cap && <figcaption className="rh-cap">{cap}</figcaption>}
    </figure>
  );
}

function Icon({ d }: { d: ReactNode }) {
  return (
    <svg className="rh-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {d}
    </svg>
  );
}

const I = {
  shield: <><path d="M12 3 19 6v5.5c0 4.4-3 8-7 9.5-4-1.5-7-5.1-7-9.5V6z" /><path d="m9 12 2 2 4-4" /></>,
  people: <><circle cx="9" cy="8" r="3" /><path d="M3.5 19c.4-3 2.7-4.8 5.5-4.8s5.1 1.8 5.5 4.8" /><circle cx="17" cy="9" r="2.3" /><path d="M16.5 14.3c2.4.2 4 1.7 4.3 4" /></>,
  layers: <><path d="M12 3.5 3.5 8 12 12.5 20.5 8z" /><path d="m3.5 12.5 8.5 4.5 8.5-4.5M3.5 16.5 12 21l8.5-4.5" /></>,
  search: <><circle cx="10.5" cy="10.5" r="6" /><path d="m15 15 5.5 5.5" /></>,
  book: <><path d="M4 5.5C6.5 4.5 9.5 4.5 12 6c2.5-1.5 5.5-1.5 8-.5V19c-2.5-1-5.5-1-8 .5-2.5-1.5-5.5-1.5-8-.5z" /><path d="M12 6v13.5" /></>,
  pen: <path d="m14.5 5.5 4 4M4 20l1-5L15.5 4.5a2 2 0 0 1 3 0l1 1a2 2 0 0 1 0 3L9 19z" />,
  flask: <path d="M9.5 3.5h5M10.5 3.5v6L5 19a1.5 1.5 0 0 0 1.3 2h11.4A1.5 1.5 0 0 0 19 19l-5.5-9.5v-6M7.5 15h9" />,
  doc: <><path d="M6 3.5h8l4 4v13H6z" /><path d="M14 3.5v4h4M9 12h6M9 15.5h6" /></>,
  browser: <><rect x="3" y="4.5" width="18" height="15" rx="2" /><path d="M3 9h18M6 6.8h.01M8.5 6.8h.01M11 6.8h.01" /><path d="m13 14 3 3m-2-6.5-4 7" /></>,
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
};

/* ── Content ───────────────────────────────────────────────────────────── */

const decisions = [
  { n: "01", t: "Browser extension, not standalone app", a: "Practitioners needed a separate review application.", i: "Practitioners review live websites in the browser.", d: "Bring detection into the existing browser workflow." },
  { n: "02", t: "Shared taxonomy", a: "Everyone understood dark patterns using the same terminology.", i: "Practitioners interpreted and classified patterns differently.", d: "Create a shared taxonomy." },
  { n: "03", t: "Evidence, not just flags", a: "Identifying a pattern was enough.", i: "Practitioners needed evidence to explain and substantiate concerns.", d: "Turn detected patterns into documented evidence." },
  { n: "04", t: "Practitioners, not end users", i: "One reviewer shapes what thousands of users see.", d: "Intervene before patterns ship." },
];


const owned = [
  { t: "Research", items: ["Interviews & survey", "Synthesis"] },
  { t: "Product strategy", items: ["Primary user & scope", "Workflow opportunities", "Prioritization"] },
  { t: "UX design", items: ["Taxonomy & IA", "Detection card & toolbar", "Flag-to-evidence flow"] },
  { t: "Prototype", items: ["Product specifications", "Cross-functional build", "Working prototype"] },
];

const lessons = [
  { icon: I.people, t: "The impact of dark patterns depends on who is interacting with AI.", d: "People’s circumstances, knowledge and reliance on AI can influence how they experience and recognize potentially manipulative interactions." },
  { icon: I.search, t: "Designing the tool revealed questions that required deeper research.", d: "Building Raahi surfaced questions about how dark patterns emerge, how they can be identified, and how they might affect vulnerable groups." },
];

const outcomes = [
  { icon: I.doc, t: "Research study", d: "The project grew beyond a product concept into an academic study of how dark patterns appear in generative AI and how they may affect vulnerable groups." },
  { icon: I.layers, t: "Taxonomy & framework", d: "A structured way to classify dark patterns: Raahi’s three-category product taxonomy, and a separate 16-parent-category framework for evaluating generative AI." },
  { icon: I.browser, t: "Working prototype", d: "Raahi demonstrates the core browser-based workflow: detect, classify, document and discuss potential dark patterns." },
];

const progress = [
  { icon: I.search, t: "Problem exploration", s: "Completed", state: "done" },
  { icon: I.pen, t: "Study design", s: "Designed", state: "done" },
  { icon: I.book, t: "Secondary research & literature review", s: "In progress", state: "now" },
  { icon: I.flask, t: "Further research & validation", s: "Upcoming", state: "next" },
];

/* ── Page ──────────────────────────────────────────────────────────────── */

export default function RaahiPage() {
  const idx = projects.findIndex((p) => p.slug === "raahi");
  const prev = projects[(idx - 1 + projects.length) % projects.length];
  const next = projects[(idx + 1) % projects.length];

  return (
    <div className="night theme-deep rh" data-nav="dark">
      {/* The homepage night sky, with mint stars for this project. */}
      <StarField accent="143,227,189" />
      <ChapterTrail chapters={chapters} />
      <ZoomShots />

      <div className="cs-with-rail">
        <div className="wrap">
          {/* 01 · Overview */}
          <section id="overview" className="rh-sec rh-hero" aria-labelledby="rh-title">
            <div className="rh-hero-top">
              <div>
                <p className="rh-kicker"><span>01</span> Case study · AI browser extension</p>
                <h1 id="rh-title" className="rh-h1">Raahi</h1>
                <p className="rh-tagline">Spot it. Fix it.</p>
              </div>
              <div>
                <p className="rh-lede">An AI-powered browser extension that helps UX practitioners detect and document dark patterns while reviewing live websites.</p>
                <dl className="rh-meta">
                  <div><dt>Role</dt><dd>Product Designer + Co-founder</dd></div>
                  <div><dt>Duration</dt><dd>16 weeks</dd></div>
                  <div><dt>Team</dt><dd>Design · Engineering · Legal · Data Science</dd></div>
                  <div><dt>Status</dt><dd>Working prototype</dd></div>
                </dl>
                <p className="rh-ctas">
                  <a href="#demo" className="rh-btn">Explore prototype <span aria-hidden="true">↓</span></a>
                  <a href="#challenge" className="rh-btn rh-btn-ghost">View research <span aria-hidden="true">↓</span></a>
                </p>
              </div>
            </div>


            <div id="demo" className="rh-demo">
              <Clip v={{ src: "/img/raahi/raahi-demo.mp4", poster: S.live.src, w: 1713, h: 971, alt: "Raahi prototype demo: switching the plugin on, selecting an area of a live page, and reviewing the detected issues", cap: "The working prototype, start to finish." }} />
            </div>
          </section>

          {/* 01b · What dark patterns are */}
          <section id="define" className="rh-sec rh-define">
            <ChapterHead n="02" label="First, what are dark patterns?" title="Design that works against the person using it.">
              Interface choices that steer, trick or pressure people into decisions they didn’t mean to make: a subscription that’s hard to cancel, a cost revealed at checkout, a “no thanks” button made easy to miss.
            </ChapterHead>
            <ul className="rh-types" data-reveal aria-label="Raahi’s three categories of dark patterns">
              {[["Coercive", "Pressures you into an action."], ["Deceptive", "Hides or misrepresents information."], ["Addictive", "Pulls you into repeated, excessive use."]].map(([t, d]) => (
                <li key={t}><b>{t}</b><span>{d}</span></li>
              ))}
            </ul>
            <p className="rh-caveat" data-reveal>The three categories Raahi uses to classify what it detects.</p>
          </section>

          {/* 03 · Challenge & research */}
          <section id="challenge" className="rh-sec">
            <ChapterHead n="03" label="The challenge & research" title="The pattern was visible. The proof was missing.">
              Practitioners could recognize manipulative design but lacked a consistent vocabulary and a systematic way to document it for stakeholders.
            </ChapterHead>

            <div className="rh-stats" data-reveal>
              <div><b>12</b><span>in-depth practitioner interviews</span></div>
              <div><b>57+</b><span>survey responses</span></div>
              <div><b>78.9%</b><span>of surveyed practitioners regularly encounter dark patterns</span></div>
              <p className="rh-caveat">Self-selected university-network sample; findings are directional, not statistically representative.</p>
            </div>

            <blockquote className="rh-quote" data-reveal>
              <p>“I know dark patterns when I see them, but I have no systematic way to document or prove it to a stakeholder.”</p>
              <footer>Senior UX practitioner, interview · March 2025</footer>
            </blockquote>

            <Shot src={S.board.src} w={S.board.w} h={S.board.h} alt="The research synthesis board: user pain points, use-case scenarios, guiding questions and the deceptive pattern types practitioners named." cap="Affinity board: pain points, use cases, guiding questions and the pattern types practitioners named." />

            <div className="rh-pair">
              <Shot src={`${DOC}/survey-reported.webp`} w={1800} h={1180} alt="Survey results: 78.9% felt misled or uncomfortable; 78.9% prefer on-screen pattern identification; trust in an AI tool split between maybe, yes and no; perceived risks led by loss of user trust." cap="What people reported in the survey." />
              <Shot src={`${DOC}/synthesis-questions.webp`} w={1440} h={2048} max={420} alt="Synthesis board of three questions: can practitioners spot deceptive patterns consistently, can detection happen where they already work, and can they turn detection into meaningful action, each with supporting notes." cap="Three questions the research had to answer." />
            </div>

            <Shot src={`${DOC}/research-to-direction.webp`} w={1800} h={1100} alt="How research becomes a design direction: research inputs (discomfort, feedback, risk, tool acceptance) grouped into signals and turned into four design opportunities: detect, explain, guide, fit the workflow." cap="From survey signals to design opportunities." />

            <div className="rh-pair rh-pair-even">
              <Shot src={`${DOC}/persona-designer.webp`} w={1600} h={1100} alt="Proto-persona, primary user: the hands-on designer, a UX or product designer who needs in-workflow detection, plain-language explanations and a way to share findings." cap="Primary user: the hands-on designer." />
              <Shot src={`${DOC}/persona-reviewer.webp`} w={1600} h={1100} alt="Proto-persona, secondary user: the design reviewer, a UX lead who needs consistent issue classifications and exportable evidence for team discussions." cap="Secondary user: the design reviewer. Both are proto-personas to validate." />
            </div>
          </section>

          {/* 03 · Product direction */}
          <section id="direction" className="rh-sec">
            <ChapterHead n="04" label="Product direction" title="Research changed the original idea." />

            <div className="rh-decisions" data-reveal role="table" aria-label="Research insight and product decision">
              <div className="rh-dec-head" role="row">
                <span role="columnheader" />
                <span role="columnheader">Research insight</span>
                <span role="columnheader">Product decision</span>
              </div>
              {decisions.map((d) => (
                <div key={d.n} className="rh-dec-row" role="row">
                  <span role="cell" className="rh-dec-t"><span className="rh-num">{d.n}</span>{d.t}</span>
                  <span role="cell" data-l="Research insight">{d.i}</span>
                  <span role="cell" className="rh-dec-d" data-l="Product decision">{d.d}</span>
                </div>
              ))}
            </div>

            <Shot src={`${DOC}/heard-to-designed.webp`} w={1200} h={700} max={1000} alt="From what we heard to what we designed: survey evidence (78.9% preferred on-screen identification, 47.4% wanted an explanation, 63.2% unsure about trusting an AI tool) led to making detection visible, explaining the reasoning and building in transparency, which became the detection panel, issue categories with a design trust score, and suggestions with export." cap="What we heard, what it suggested, and what the prototype includes." />

            <div className="rh-flowhead" data-reveal>
              {["Detect", "Classify", "Document", "Discuss"].map((t, k, a) => (
                <span key={t} className="rh-flowstep">{t}{k < a.length - 1 && <span className="rh-flowarrow" aria-hidden="true">→</span>}</span>
              ))}
            </div>
            <Shot src={`${DOC}/four-stage-analysis.webp`} w={2048} h={1679} alt="Dark pattern analysis in four stages from the product demo: detect (the card flags the pattern and a 65% trust score), classify (issues grouped by type), document (an issue expanded with legal risk and rationale), discuss (suggestions and export)." cap="The four stages in the real interface, captured from the prototype demo." />
          </section>

          {/* 04 · Product decisions & my role */}
          <section id="role" className="rh-sec">
            <ChapterHead n="05" label="Product decisions & my role" title="Research shaped the product, not the other way around." />

            <figure className="rh-annot" data-reveal aria-label="Annotated product screens">
              <div className="rh-annot-shots">
                <div className="rh-annot-a">
                  <Image src={S.toolbar.src} width={S.toolbar.w} height={S.toolbar.h} sizes="(max-width: 900px) 92vw, 600px" quality={90} className="cs-shot rh-img" alt="Raahi switched on from the browser’s extension toolbar, over the page being reviewed. Browser avatar blurred." />
                  <span className="rh-mark" style={{ left: "63%", top: "31%" }}>1</span>
                </div>
                <div className="rh-annot-b">
                  <Image src={S.card.src} width={S.card.w} height={S.card.h} sizes="300px" quality={90} className="cs-shot rh-img" alt="The detection card, annotated: header, issue list grouped by pattern type, and the Provide Suggestions and Export buttons." />
                  <span className="rh-mark" style={{ left: "92%", top: "9%" }}>2</span>
                  <span className="rh-mark" style={{ left: "96%", top: "49%" }}>3</span>
                  <span className="rh-mark" style={{ left: "90%", top: "86%" }}>4</span>
                </div>
              </div>
              <ol className="rh-legend">
                <li><span>1</span>Toolbar: Raahi switches on without leaving the page.</li>
                <li><span>2</span>Detection card: what was found, how severe, how trustworthy the design is.</li>
                <li><span>3</span>Taxonomy classification: every issue named by pattern type.</li>
                <li><span>4</span>Flag to evidence: suggestions and export turn the finding into documentation.</li>
              </ol>
            </figure>

            <div className="rh-owned" data-reveal>
              <p className="rh-kicker">What I owned</p>
              <ol>
                {owned.map((o, k) => (
                  <li key={o.t}>
                    <b>{o.t}{k < owned.length - 1 && <span className="rh-flowarrow" aria-hidden="true">→</span>}</b>
                    <ul>{o.items.map((x) => <li key={x}>{x}</li>)}</ul>
                  </li>
                ))}
              </ol>
            </div>

            <Shot src={`${DOC}/prototype-flow-board.webp`} w={2048} h={980} alt="Early planning board: how we wanted the prototype to work, from selecting a screen to an AI pop-up highlighting problematic areas and exporting results, plus future scope ideas like a Figma plug-in." cap="Early flow planning: how we wanted the prototype to work." />
          </section>

          {/* 05 · Outcomes & reflections */}
          <section id="outcomes" className="rh-sec rh-out">
            <ChapterHead n="06" label="Outcomes & reflections" title="What came out of it, and what it taught me." />

            <p className="rh-sub" data-reveal>Key lessons</p>
            <ol className="rh-lessons" data-reveal>
              {lessons.map((l, k) => (
                <li key={l.t}>
                  <span className="rh-li-top"><Icon d={l.icon} /><span className="rh-num">{String(k + 1).padStart(2, "0")}</span></span>
                  <h3>{l.t}</h3>
                  <p>{l.d}</p>
                </li>
              ))}
            </ol>

            <p className="rh-sub" data-reveal>Project outcomes</p>
            <ol className="rh-outcomes" data-reveal>
              {outcomes.map((o, k) => (
                <li key={o.t}>
                  <span className="rh-out-icon"><Icon d={o.icon} /></span>
                  <div>
                    <span className="rh-num">{String(k + 1).padStart(2, "0")}</span>
                    <h3>{o.t}</h3>
                    <p>{o.d}</p>
                  </div>
                </li>
              ))}
            </ol>

            <p className="rh-lede" data-reveal>
              The product work led to a formal study of how dark patterns appear in generative AI, how they may influence people, and whether and how they affect vulnerable or marginalized groups. The study design and protocol are developed; I’m now writing the literature review.
            </p>
            <p className="rh-sub" data-reveal>Where the research stands</p>
            <ol className="rh-timeline" data-reveal aria-label="Research progress">
              {progress.map((p, k) => (
                <li key={p.t} className={`is-${p.state}`}>
                  <span className="rh-tl-icon"><Icon d={p.icon} /></span>
                  <span className="rh-tl-dot" aria-hidden="true">{p.state === "done" ? <Icon d={I.check} /> : null}</span>
                  <span className="rh-num">{String(k + 1).padStart(2, "0")}</span>
                  <b>{p.t}</b>
                  <span className="rh-tl-s">{p.s}</span>
                </li>
              ))}
            </ol>

            <blockquote className="rh-closing" data-reveal>
              <p>Raahi began as a product design question. It evolved into a working prototype and a deeper investigation into how dark patterns shape human interactions with AI.</p>
              <p>For me, the project reinforced that design can do more than solve a defined problem. It can uncover the questions worth researching.</p>
            </blockquote>

            <p className="rh-ctas rh-ctas-end">
              <a href="#demo" className="rh-btn">Watch the prototype <span aria-hidden="true">↑</span></a>
              <Link href="/case-studies" className="rh-btn rh-btn-ghost">All case studies</Link>
            </p>

            <nav aria-label="Project navigation" className="rh-pn">
              <Link href={`/projects/${prev.slug}`}><span aria-hidden="true">←&nbsp;</span>{prev.title}</Link>
              <Link href={`/projects/${next.slug}`}>{next.title}<span aria-hidden="true">&nbsp;→</span></Link>
            </nav>
          </section>
        </div>
      </div>

      {/* Layered mountains, fading into the footer. */}
      <svg className="rh-mountains" viewBox="0 0 1440 220" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 220 L0 150 L160 96 L300 140 L470 60 L620 130 L780 78 L930 142 L1100 70 L1260 128 L1440 92 L1440 220Z" fill="#0d1a14" />
        <path d="M0 220 L0 180 L200 132 L360 170 L540 116 L700 168 L880 120 L1040 172 L1220 128 L1440 160 L1440 220Z" fill="#11241a" />
        <path d="M470 60 L540 116 M1100 70 L1160 110" stroke="rgba(143,227,189,.35)" strokeWidth="1.2" fill="none" />
      </svg>
    </div>
  );
}
