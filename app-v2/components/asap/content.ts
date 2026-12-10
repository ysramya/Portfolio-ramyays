/** ASAP case study content. Everything here comes from the brief, the team's
 *  report materials or the real prototype screens; nothing is invented. */

export const PROTOTYPE_URL = "https://asap-flame.vercel.app/";
export const P = "/img/asap/phones";
export const PITCH = "/img/asap/pitch";

export const phone = (n: string) => ({ src: `${P}/${n}.png`, w: 526, h: 1080 });

export const overview = {
  intro:
    "ASAP is a mobile-first, AI-powered productivity application designed to help people navigating major life transitions turn unfamiliar responsibilities into manageable, actionable steps. Developed at DePaul University, the project moved from problem discovery and product strategy through user research, experience design, prototyping, and usability evaluation.",
  role: "Product Designer & Design Strategist",
  team: [
    { r: "Product Designer & Design Strategist", me: true },
    { r: "UX Researcher" },
    { r: "Engineer" },
    { r: "Product Manager" },
  ],
  duration: "10 weeks · 2025–2026",
  affiliation: "DePaul University · HCI 594 Capstone",
  status:
    "Functional high-fidelity interactive prototype with live AI integration, deployed on Vercel and evaluated through two rounds of formative usability testing. Not commercially launched.",
  contributions: [
    "Product direction and experience strategy",
    "Problem framing and research synthesis",
    "End-to-end product and interaction design",
    "Information architecture and user flows",
    "AI interaction model and conversation design",
    "Prototyping and iterative development",
    "Usability evaluation and design refinement",
  ],
};

export const problems = [
  { t: "Task overload", d: "Too many responsibilities, and no clear place to start.", viz: "pile" },
  { t: "Missing structure", d: "The external guidance people used to rely on is gone.", viz: "gap" },
  { t: "Disconnected tools", d: "Tools organize tasks but don’t explain how to approach unfamiliar work.", viz: "split" },
] as const;

export const scope = [
  "6 semi-structured interviews",
  "Participants aged 18–34",
  "5-product competitive analysis",
  "Literature review",
  "Affinity diagramming in Miro",
  "1 primary composite persona",
];

export const principles = [
  { n: "01", t: "Coach, Not Assistant", d: "ASAP should guide users through unfamiliar work instead of simply generating instructions or completing tasks on their behalf." },
  { n: "02", t: "One Thing at a Time", d: "The interface should reduce cognitive load by making the current action visible and keeping competing tasks from overwhelming the user." },
  { n: "03", t: "Honest AI", d: "The system should communicate confidence, uncertainty, and limitations so users can understand and appropriately evaluate its suggestions." },
];

export type Step = {
  n: string;
  t: string;
  d: string;
  principle: string;
  shots: { src: string; w: number; h: number; alt: string }[];
  recovery?: boolean;
};

export const walkthrough: Step[] = [
  {
    n: "01", t: "Understand the user",
    d: "Role-based onboarding helps establish the user’s current situation and tailor the language of the experience.",
    principle: "Coach, Not Assistant",
    shots: [{ ...phone("clarify"), alt: "ASAP onboarding asking “What best describes you right now?” with options such as early career professional and career changer" }],
  },
  {
    n: "02", t: "Clarify the goal",
    d: "Users describe what they need to accomplish. ASAP interprets the task and provides clarification when the input is vague.",
    principle: "Coach, Not Assistant",
    shots: [{ ...phone("goal"), alt: "ASAP home screen with a task entered: “I need to prepare for a first client meeting”" }],
  },
  {
    n: "03", t: "Build a plan",
    d: "AI generates an ordered sequence of actionable steps, including estimated durations and confidence indicators.",
    principle: "Honest AI",
    shots: [
      { ...phone("plan"), alt: "A five-step plan tailored for an early-career professional, with the first step highlighted and marked high confidence" },
      { ...phone("confidence"), alt: "Steps labelled high, medium and low confidence, followed by a note that time estimates are based on averages and may not match the user’s pace" },
    ],
  },
  {
    n: "04", t: "Focus on the next action",
    d: "Users work through one step at a time with a focus timer, progress cues, and supporting actions.",
    principle: "One Thing at a Time",
    shots: [
      { ...phone("steps-locked"), alt: "The active step marked “Start Here, 1 of 5”, with later steps locked until it is finished" },
      { ...phone("focus"), alt: "Focus mode for “Clarify the goal of the meeting” with a 15-minute timer" },
    ],
  },
  {
    n: "05", t: "Recover when stuck",
    d: "A conversational recovery experience helps users reconsider their approach when they encounter friction.",
    principle: "Coach, Not Assistant",
    shots: [],
    recovery: true,
  },
];

/** Prompts as mapped in the team's recovery flow ("If user gets stuck"). */
export const recoveryPrompts = [
  "What do you see on the screen?",
  "Do you see something else?",
  "If you could do one thing right now, what would it be?",
  "What would you do next?",
];

/** Participant wording as recorded; labels follow the usability evaluation board. */
export const quotes = [
  { q: "That is the first time a productivity tool has acknowledged that I am in the middle of a transition.", by: "P2", role: "Career changer", shot: "clarify", alt: "Onboarding screen", note: "Feeling understood" },
  { q: "That is actually a good move. Because if it just spit out generic networking steps that would have been useless.", by: "P2", role: "Career changer", shot: "goal", alt: "Task entry screen", note: "Context, not generic advice" },
  { q: "That order is pretty close to what I ended up doing the hard way.", by: "P3", role: "Early-career professional", shot: "plan", alt: "Generated plan", note: "A contextual plan" },
  { q: "Even clicking through fake, the pattern of one step at a time is nice. I was not looking at four other things blinking at me.", by: "P3", role: "Early-career professional", shot: "focus", alt: "Focus screen", note: "Less cognitive load" },
  { q: "I like that it is honest about it. A lot of AI tools just sound confident about everything and that gets annoying.", by: "P3", role: "Early-career professional", shot: "confidence", alt: "Confidence labels", note: "Honest AI" },
];

export const evidence = [
  { k: "Round 1", v: "4 participants", d: "3 of 4 fully completed the happy path; one session was not recorded to completion. Ease of use rated 5, 5 and 4 (one session not rated). The AI coach worked in 2 of 4 sessions." },
  { k: "Round 2", v: "1 participant", d: "Completed the happy path with moderator guidance and rated ease of use 4. The AI coach reliability issue persisted." },
];

export const heard = [
  "The clarification flow and the one-step-at-a-time focus were valued.",
  "Personalization, navigation, AI coach discoverability and task management needed work.",
];
export const changed = ["Interaction flow", "Coaching reliability", "Scope guardrails"];

export const audiences = ["College students", "Early-career professionals", "Career changers", "New entrepreneurs"];
export const ahead = [
  "Deeper personalization",
  "Adaptive guidance",
  "Integrations with existing productivity ecosystems",
  "Educational and workplace settings",
];
