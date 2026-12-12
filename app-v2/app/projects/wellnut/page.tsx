import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import NightPage from "@/components/home/NightPage";
import ChapterTrail, { type Chapter } from "@/components/case-study/ChapterTrail";
import ZoomShots from "@/components/case-study/ZoomShots";
import { Head } from "@/components/case-study/CaseStudyPage";
import { projects } from "@/lib/projects";

/**
 * Wellnut: copy as supplied by Ramya, in ten short chapters. A working VR
 * prototype, so no clinical, adoption or engagement claims. Each photo, capture
 * and video appears once.
 */

export const metadata: Metadata = {
  title: "Wellnut | Ramya Yerramilli",
  description:
    "A VR-based emotional wellbeing companion that gives students a private, judgment-free space to express how they feel and find calm.",
};

const chapters: Chapter[] = [
  { id: "overview", label: "Overview" },
  { id: "problem", label: "Problem" },
  { id: "opportunity", label: "Opportunity" },
  { id: "support", label: "Support" },
  { id: "wellnut", label: "Wellnut" },
  { id: "experience", label: "Experience" },
  { id: "interaction", label: "Interaction" },
  { id: "build", label: "Build" },
  { id: "showcase", label: "Showcase" },
  { id: "achieved", label: "Achieved" },
  { id: "next", label: "What’s next" },
];

const meta = [
  ["My role", "UX Researcher & Project Coordinator"],
  ["Team", "UX Research, Unreal Development, Environment Art, Character Art & Audio"],
  ["Duration", "6 months · November 2024 – May 2025"],
  ["Tools", "Unreal Engine, Maya, Google Forms, Perforce"],
  ["Outcome", "Working VR prototype · Jarvis Innovation Showcase 2025"],
];

const decisions = [
  ["VR for privacy", "An immersive environment offered students a personal space away from everyday distractions and the pressure of seeking support publicly."],
  ["An avatar for connection", "A virtual companion made the experience approachable and immediately available, without appointments or waiting lists."],
  ["Conversation before meditation", "Rather than jumping straight into a wellness activity, the experience would first acknowledge how someone felt."],
];

const moments = [
  ["Enter", "Students step into a private forest environment designed to create a sense of calm and separation from everyday distractions."],
  ["Express", "They select how they’re feeling, with options such as Lonely and Stressed, giving them a simple way to communicate their emotional state."],
  ["Connect", "The virtual companion acknowledges their emotions and responds through a personalized dialogue branch, creating space for validation before suggesting an activity."],
  ["Unwind", "Students move into a guided meditation experience with breathing support, giving them a manageable way to pause and reset."],
];

const achieved = [
  ["33", "students surveyed across six academic disciplines."],
  ["71%", "saw value in VR meditation before the product existed."],
  ["5", "team members learned Unreal Engine without prior experience."],
  ["6", "months from the first literature review to a live showcase."],
];

const serif = { fontFamily: "var(--font-prata), serif" };
const cap = "mt-2.5 text-[13px] tracking-wide text-[var(--muted)]";
const body = "mt-6 max-w-[40rem] space-y-4 text-[var(--body)] lg:ml-[232px]";
const item = "flex flex-col gap-2 border-t border-[var(--rule)] pt-4";
const strong = "text-[var(--ink)]";
const W = "/img/wellnut";

export default function WellnutPage() {
  const idx = projects.findIndex((p) => p.slug === "wellnut");
  const prev = projects[(idx - 1 + projects.length) % projects.length];
  const next = projects[(idx + 1) % projects.length];

  return (
    <NightPage>
      <div className="wn">
        <ChapterTrail chapters={chapters} />
        <ZoomShots />

        <div className="cs-with-rail">
          <div className="wrap">
            {/* Overview */}
            <section id="overview" className="cs-section !pt-[calc(var(--nav-h)+clamp(28px,4vw,56px))]" aria-labelledby="cs-title">
              <div data-reveal className="max-w-[48rem]">
                <p className="eyebrow eyebrow-rule">Case study · VR</p>
                <h1 id="cs-title" className="mt-6" style={{ fontSize: "clamp(40px, 4.8vw, 64px)" }}>Wellnut</h1>
                <p className="mt-2 text-[clamp(18px,2vw,24px)] text-[var(--wn-purple)]" style={serif}>A nutshell to express yourself.</p>
                <p className="mt-6 text-[clamp(20px,2.2vw,28px)] leading-snug text-[var(--ink)]" style={serif}>
                  What if getting support started with a pause, not an appointment?
                </p>
                <p className="mt-4 max-w-[40rem] text-[var(--body)]">
                  Wellnut is a VR-based emotional wellbeing companion that gives students a private, judgment-free space to express how they feel, talk through difficult moments, and find calm through guided meditation. The project explored how immersive technology could make the first step toward emotional support feel less intimidating.
                </p>
              </div>

              <dl data-reveal className="mt-10 grid grid-cols-1 gap-x-8 gap-y-6 border-t border-[var(--rule)] pt-6 sm:grid-cols-2 lg:grid-cols-3">
                {meta.map(([k, v]) => (
                  <div key={k}>
                    <dt className="meta">{k}</dt>
                    <dd className="mt-1 text-[14px] leading-snug text-[var(--ink)]">{v}</dd>
                  </div>
                ))}
              </dl>

              <figure className="mt-[clamp(32px,4vw,56px)]">
                <Image src={`${W}/pov-forest.jpg`} width={652} height={362} priority sizes="(max-width: 1100px) 94vw, 960px" className="cs-shot w-full"
                  alt="In-headset view of the Wellnut forest, with the avatar waiting in the clearing." />
                <figcaption className={cap}>The Wellnut forest, as seen in the headset.</figcaption>
              </figure>
            </section>

            {/* 01 */}
            <section id="problem" className="cs-section">
              <Head n="01" label="The problem" title="Help exists. But students aren’t reaching for it." />
              <div data-reveal className={body}>
                <p>Campus mental health services are available, often free, yet many students hesitate to use them. Stigma, time constraints, and the desire to handle things independently create a gap between experiencing emotional distress and actually seeking support.</p>
                <p>Our secondary research highlighted the scale of this gap:</p>
              </div>
              <div data-reveal className="mt-8 grid gap-x-8 gap-y-6 sm:grid-cols-3 lg:ml-[232px]">
                {[["58%", "of students with chronic stress had never accessed an on-campus mental health service, despite it being free."], ["67%", "preferred handling things on their own."], ["48%", "cited lack of time as a barrier."]].map(([v, l]) => (
                  <p key={v} className={item}><span className="cs-bigmetric block">{v}</span><span className="text-[14px] leading-snug text-[var(--body)]">{l}</span></p>
                ))}
              </div>
              <p data-reveal className={`${body} ${strong}`}>The problem wasn’t simply the availability of support. It was the moment before someone asks for it.</p>
            </section>

            {/* 02 */}
            <section id="opportunity" className="cs-section">
              <Head n="02" label="Finding the opportunity" title="Could a different kind of experience make that first step easier?" />
              <p data-reveal className={body}>We surveyed 33 students across six academic disciplines to understand their emotional wellbeing, barriers to seeking support, and openness to alternative experiences.</p>
              <div data-reveal className="mt-8 grid gap-x-8 gap-y-6 sm:grid-cols-3 lg:ml-[232px]">
                {[["61%", "rarely or never sought mental health support despite experiencing a need."], ["71%", "saw value in VR meditation for exam stress and performance."], ["58%", "were open or maybe open to using VR wellness tools regularly."]].map(([v, l]) => (
                  <p key={v} className={item}><span className="cs-bigmetric block">{v}</span><span className="text-[14px] leading-snug text-[var(--body)]">{l}</span></p>
                ))}
              </div>
              <div data-reveal className={body}>
                <p>Students weren’t necessarily opposed to support. They needed an approach that felt more accessible and comfortable.</p>
                <p>This led us to explore VR as a way to create a private space where students could pause, express themselves, and engage with emotional wellbeing at their own pace.</p>
              </div>
            </section>

            {/* 03 */}
            <section id="support" className="cs-section">
              <Head n="03" label="What support should feel like" title="A calming environment alone wasn’t enough." />
              <p data-reveal className={body}>We consulted a licensed therapist to understand how a virtual companion could offer emotional support while maintaining appropriate boundaries. One insight became central to our product direction:</p>
              <figure data-reveal className="mx-auto mt-10 max-w-[760px]">
                <Image src={`${W}/therapist-quote.webp`} width={1648} height={852} sizes="(max-width: 800px) 94vw, 760px" className="hidden h-auto w-full sm:block"
                  alt="“The avatar should model a healthy relationship by providing space, listening, and validation while maintaining appropriate boundaries. It should feel like someone who cares, without replacing human connection.”" />
                {/* Phones: the same words as live text, large enough to read. */}
                <blockquote className="relative mb-3 border-[5px] border-[#8e44a8] bg-[#f6e6fa] px-5 py-6 text-[16px] leading-relaxed text-[#3d0f38] after:absolute after:right-12 after:top-full after:h-5 after:w-7 after:bg-[#8e44a8] after:content-[''] after:[clip-path:polygon(0_0,100%_0,80%_100%)] sm:hidden" style={{ borderRadius: 40 }}>
                  “The avatar should model a healthy relationship by providing space, listening, and validation while maintaining appropriate boundaries. It should feel like someone who cares, without replacing human connection.”
                </blockquote>
                <figcaption className={`${cap} text-center`}>Licensed Therapist · December 2024</figcaption>
              </figure>
              <div data-reveal className={body}>
                <p>The conversation helped us establish four principles for the experience: build trust through clear expectations, listen actively, acknowledge emotions before offering guidance, and maintain boundaries that encourage professional support when needed.</p>
                <p className={strong}>Most importantly, it changed how we thought about the interaction. Students needed to feel heard before they could receive guidance.</p>
              </div>
            </section>

            {/* 04 */}
            <section id="wellnut" className="cs-section">
              <Head n="04" label="Introducing Wellnut" title="A private space to express, connect, and unwind." />
              <p data-reveal className={body}>We envisioned Wellnut as a VR companion that helps students navigate moments of stress and loneliness through a guided, conversational experience. We made three deliberate product decisions:</p>
              <ol data-reveal className="mt-8 grid gap-6 md:grid-cols-3">
                {decisions.map(([t, d]) => (
                  <li key={t} className={item}>
                    <p className="text-[18px] leading-tight text-[var(--ink)]" style={serif}>{t}</p>
                    <p className="text-[14px] leading-snug text-[var(--body)]">{d}</p>
                  </li>
                ))}
              </ol>
              <p data-reveal className={body}>Wellnut wasn’t intended to replace therapy or professional care. It was designed to explore a gentler entry point into everyday emotional wellbeing.</p>
            </section>

            {/* 05 */}
            <section id="experience" className="cs-section">
              <Head n="05" label="Designing the experience" title="First, feel heard. Then, find your calm." />
              <p data-reveal className={body}>We structured the experience around four simple moments, taking students from an emotional check-in to a guided wellbeing activity.</p>
              <div className="mt-10 grid items-start gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,280px)]">
                <ol data-reveal className="grid gap-6">
                  {moments.map(([t, d], i) => (
                    <li key={t} className={item}>
                      <p className="flex gap-3 text-[19px] leading-tight text-[var(--ink)]" style={serif}>
                        <span className="text-[var(--wn-purple)]">{String(i + 1).padStart(2, "0")}</span>{t}
                      </p>
                      <p className="text-[15px] leading-relaxed text-[var(--body)]">{d}</p>
                    </li>
                  ))}
                </ol>
                <figure data-reveal className="mx-auto w-full max-w-[280px]">
                  <Image src={`${W}/emotion-bubbles.jpg`} width={900} height={1600} sizes="280px" className="cs-shot"
                    alt="The Lonely and Stressed emotion bubbles floating above the avatar in the forest." />
                  <figcaption className={cap}>Choosing an emotion.</figcaption>
                </figure>
              </div>
              <p data-reveal className="mt-10 text-center text-[clamp(22px,2.8vw,34px)] leading-snug text-[var(--ink)]" style={serif}>Validate first. Guide second.</p>
            </section>

            {/* 06 */}
            <section id="interaction" className="cs-section">
              <Head n="06" label="Insight into interaction" title="One change reshaped the entire conversation." />
              <p data-reveal className={body}>Initially, selecting an emotion took students directly into meditation. Following the therapist consultation, we introduced an acknowledgement step before offering guidance.</p>
              <dl data-reveal className="mt-8 grid gap-5 lg:ml-[232px]">
                {[["Before", "Emotion selection → Meditation"], ["After", "Emotion selection → Acknowledge → Reflect → Guided meditation"]].map(([k, v]) => (
                  <div key={k} className={item}>
                    <dt className="meta">{k}</dt>
                    <dd className="text-[clamp(17px,1.8vw,22px)] leading-snug text-[var(--ink)]" style={serif}>{v}</dd>
                  </div>
                ))}
              </dl>
              <div data-reveal className={body}>
                <p>Instead of immediately recommending an activity, the avatar first recognizes the student’s emotional state. We also incorporated active listening cues, clear expectations around the experience, and boundaries around what the companion could offer.</p>
                <p>This shifted Wellnut from simply delivering meditation content to exploring what supportive interaction could feel like.</p>
              </div>
            </section>

            {/* 07 */}
            <section id="build" className="cs-section">
              <Head n="07" label="Building the experience" title="One polished experience beats five unfinished ones." />
              <div data-reveal className={body}>
                <p>With six months to bring the concept to life, we focused on building one cohesive MVP rather than spreading development across too many features.</p>
                <p>I translated research findings into experience requirements and coordinated a cross-functional team spanning UX, Unreal development, environment art, character art, and audio.</p>
                <p>The prototype brought together a forest environment and meditation cave, an emotion-selection interface, a personalized avatar greeting, two emotion-based dialogue branches, and guided meditation.</p>
                <p>We also prioritized the core experience over potential extensions such as voice AI, biometric sensors, mood tracking, and additional environments.</p>
                <p>The result was a functional VR experience built in Unreal Engine. The team also learned the engine from scratch, with none of the five members having prior experience.</p>
              </div>
              <div data-reveal className="mt-10 grid items-start gap-6 md:grid-cols-2">
                <figure>
                  <Image src={`${W}/blueprint-editor.jpg`} width={1600} height={900} sizes="(max-width: 768px) 94vw, 480px" className="cs-shot"
                    alt="The Unreal Engine editor: the emotion-bubble widget blueprint beside the forest level." />
                  <figcaption className={cap}>The emotion bubbles in Unreal Engine.</figcaption>
                </figure>
                <figure>
                  <video controls playsInline preload="metadata" aria-label="The Wellnut Unreal Engine environment under construction" className="cs-view-video w-full">
                    <source src={`${W}/build-environment.mp4`} type="video/mp4" />
                  </video>
                  <figcaption className={cap}>The environment under construction.</figcaption>
                </figure>
              </div>
            </section>

            {/* 08 */}
            <section id="showcase" className="cs-section">
              <Head n="08" label="Bringing Wellnut to life" title="From a research-backed concept to a live experience." />
              <div data-reveal className={body}>
                <p>In May 2025, we showcased Wellnut at the Jarvis Innovation Showcase, where students, faculty, and industry guests could experience the prototype firsthand.</p>
                <p>Attendees tried the experience and shared feedback through a Wall of Feedback. Alongside positive responses, participants suggested additions such as meditative background audio and more expressive avatar interactions.</p>
              </div>
              <blockquote data-reveal className="mx-auto mt-10 max-w-[30ch] text-center text-[clamp(22px,2.8vw,34px)] leading-snug text-[var(--ink)]" style={serif}>
                “This feels like talking to someone who actually cares.”
                <footer className="meta-lc mt-3">Showcase attendee · May 2025</footer>
              </blockquote>
              <div data-reveal className="mt-10 grid items-start gap-6 sm:grid-cols-2">
                <figure>
                  <video controls playsInline preload="metadata" poster={`${W}/vr-session.jpg`} aria-label="A first-time user being guided into the Wellnut headset experience" className="cs-view-video w-full">
                    <source src={`${W}/vr-guided-session.mp4`} type="video/mp4" />
                  </video>
                  <figcaption className={cap}>An attendee being guided into the experience.</figcaption>
                </figure>
                <figure>
                  <Image src={`${W}/wall-of-feedback.jpg`} width={1200} height={1600} sizes="(max-width: 640px) 94vw, 480px" className="cs-shot"
                    alt="The Wall of Feedback: sticky notes left by showcase attendees around the team’s poster." />
                  <figcaption className={cap}>The Wall of Feedback.</figcaption>
                </figure>
                <figure>
                  <Image src={`${W}/showcase-presentation.jpg`} width={1200} height={1600} sizes="(max-width: 640px) 94vw, 480px" className="cs-shot"
                    alt="The team presenting Wellnut to a full room." />
                  <figcaption className={cap}>Presenting Wellnut.</figcaption>
                </figure>
                <figure>
                  <Image src={`${W}/showcase-team.jpg`} width={1600} height={1281} sizes="(max-width: 640px) 94vw, 480px" className="cs-shot"
                    alt="The team at the Jarvis Innovation Showcase." />
                  <figcaption className={cap}>The team at the showcase.</figcaption>
                </figure>
              </div>
              <p data-reveal className={body}>It was an encouraging response to the central idea behind Wellnut: making emotional support feel more approachable through an experience built around acknowledgement and connection.</p>
            </section>

            {/* 09 */}
            <section id="achieved" className="cs-section">
              <Head n="09" label="What we achieved" title="Research that turned into something real." />
              <p data-reveal className={body}>Over six months, Wellnut evolved from an exploration of student wellbeing into a working VR prototype.</p>
              <div data-reveal className="mt-8 grid grid-cols-2 gap-x-8 gap-y-8 lg:grid-cols-4">
                {achieved.map(([v, l]) => (
                  <p key={l} className={item}><span className="cs-bigmetric block">{v}</span><span className="text-[14px] leading-snug text-[var(--body)]">{l}</span></p>
                ))}
              </div>
              <p data-reveal className={body}>The project demonstrated how user research, expert consultation, and focused product decisions could come together to create a tangible experience.</p>
            </section>

            {/* 10 */}
            <section id="next" className="cs-section">
              <Head n="10" label="What’s next" title="The next step is deeper validation." />
              <div data-reveal className={body}>
                <p>Wellnut established a promising product direction, but its findings remain directional. The next phase would involve testing with a broader, multi-institution sample, including students who have actively sought mental health support.</p>
                <p>Potential extensions include real-time voice interaction, biometric integration, additional environments, and weekly check-ins, subject to further research and validation.</p>
                <p className={strong}>The ambition remains the same: make the first step toward emotional support feel a little easier.</p>
              </div>
              <p className="meta mt-12 text-center">Wellnut · Jarvis Innovation Challenge 2025</p>

              <nav aria-label="Project navigation" className="mt-8 flex flex-wrap items-center justify-between gap-4 pt-8" style={{ borderTop: "1px solid var(--rule)" }}>
                <Link href={`/projects/${prev.slug}`} className="inline-flex min-h-[44px] items-center text-[14px] text-[var(--body)] hover:text-[var(--ink)]">
                  <span aria-hidden="true">←&nbsp;</span> {prev.title}
                </Link>
                <Link href="/case-studies" className="inline-flex min-h-[44px] items-center text-[14px] text-[var(--wn-purple)] hover:text-[var(--ink)]">
                  Back to work
                </Link>
                <Link href={`/projects/${next.slug}`} className="inline-flex min-h-[44px] items-center text-[14px] text-[var(--body)] hover:text-[var(--ink)]">
                  {next.title} <span aria-hidden="true">&nbsp;→</span>
                </Link>
              </nav>
            </section>
          </div>
        </div>
      </div>
    </NightPage>
  );
}
