import Image from "next/image";

/**
 * Visual building blocks for the Mainstreet case study. Short labels, icons,
 * diagrams and an annotated screenshot carry the story, so the page reads about
 * 80% visual to 20% text. Every fact from the brief is still here.
 */

const PATHS = {
  person: <><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8" /></>,
  table: <><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M3 10h18M9 4v16" /></>,
  refresh: <path d="M20 12a8 8 0 1 1-2.3-5.7M20 4v5h-5" />,
  calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4" /></>,
  target: <><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1.4" /></>,
  chart: <path d="M4 20V10M10 20V4M16 20v-8M22 20H2" />,
  layers: <path d="M12 3l9 5-9 5-9-5 9-5zM3 13l9 5 9-5" />,
  wallet: <><rect x="3" y="6" width="18" height="14" rx="2" /><path d="M3 10h18M16 15h2" /></>,
  history: <path d="M3 12a9 9 0 1 0 3-6.7M3 4v5h5M12 8v5l3 2" />,
  tiers: <path d="M5 20v-6M10 20V9M15 20v-9M20 20V5" />,
  list: <path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01" />,
  click: <path d="M9 3v9l3-2 3 6 2-1-3-6h4L9 3z" />,
} as const;

export type IconName = keyof typeof PATHS;

export function Ico({ n, size = 24 }: { n: IconName; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      {PATHS[n]}
    </svg>
  );
}

/** A small round icon badge. */
function Badge({ n }: { n: IconName }) {
  return (
    <span className="grid h-10 w-10 flex-none place-items-center rounded-full text-[#e8b870]" style={{ boxShadow: "inset 0 0 0 1px rgba(232,184,112,.55)" }}>
      <Ico n={n} size={20} />
    </span>
  );
}

function Chip({ children, gold = false }: { children: React.ReactNode; gold?: boolean }) {
  return (
    <span
      className="inline-flex items-center rounded-full px-3.5 py-1.5 text-[14px] text-[#f2efe7]"
      style={{ boxShadow: gold ? "inset 0 0 0 1.5px rgba(232,184,112,.65)" : "inset 0 0 0 1px rgba(242,239,231,.26)" }}
    >
      {children}
    </span>
  );
}

/** Chips joined by arrows. Wraps on small screens. */
export function Flow({ steps, label }: { steps: string[]; label?: string }) {
  return (
    <figure data-reveal aria-label={label}>
      {label && <p className="meta mb-3">{label}</p>}
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-3">
        {steps.map((s, i) => (
          <li key={s} className="flex items-center gap-2">
            <Chip gold={i === steps.length - 1}>{s}</Chip>
            {i < steps.length - 1 && <span aria-hidden="true" className="text-[18px] text-[#e8b870]">→</span>}
          </li>
        ))}
      </ol>
    </figure>
  );
}

const NEEDS: { icon: IconName; title: string; items: string[] }[] = [
  { icon: "chart", title: "Portfolio performance", items: ["Total AUA", "ARR", "Total clients", "Active accounts"] },
  { icon: "wallet", title: "Client opportunity", items: ["Client’s market value", "Mainstreet’s share of wallet"] },
  { icon: "history", title: "Historical performance", items: ["Client relationship changes", "Portfolio performance over time"] },
  { icon: "tiers", title: "Client segmentation", items: ["A, B, C, D tiers", "Clients per tier"] },
  { icon: "list", title: "Client details", items: ["Client performance", "Accounts per client"] },
  { icon: "target", title: "Annual performance", items: ["Actual vs annual targets"] },
];

/** What Portfolio Managers needed to see: six icon tiles with chips. */
export function NeedsMap() {
  return (
    <div data-reveal>
      <p className="meta mb-4">What Portfolio Managers needed to see</p>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {NEEDS.map((n) => (
          <li key={n.title} className="cs-glass p-5">
            <div className="flex items-center gap-3">
              <Badge n={n.icon} />
              <p className="text-[17px] leading-tight text-[var(--ink)]" style={{ fontFamily: "var(--font-prata), serif" }}>{n.title}</p>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {n.items.map((i) => (
                <Chip key={i}>{i}</Chip>
              ))}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Three people for "2 to 3 Portfolio Managers". */
function People() {
  return (
    <div className="flex items-center gap-1 text-[#e8b870]" aria-hidden="true">
      <Ico n="person" size={34} />
      <Ico n="person" size={34} />
      <span className="opacity-45"><Ico n="person" size={34} /></span>
    </div>
  );
}

/** Listen, map the need, build on Excel: each with its own small picture. */
export function ApproachSteps() {
  return (
    <ol data-reveal className="grid gap-5 md:grid-cols-3">
      <li className="cs-glass flex flex-col gap-4 p-6">
        <p className="meta">1 · Listen</p>
        <People />
        <div className="mt-auto flex flex-wrap gap-2">
          <Chip gold>2–3 Portfolio Managers</Chip>
          <Chip>Informal</Chip>
          <Chip>In person</Chip>
          <Chip>Not recorded</Chip>
        </div>
      </li>
      <li className="cs-glass flex flex-col gap-4 p-6">
        <p className="meta">2 · Map the need</p>
        <div className="grid grid-cols-3 gap-2" aria-hidden="true">
          {NEEDS.map((n) => (
            <span key={n.title} className="grid h-11 place-items-center rounded-xl text-[#e8b870]" style={{ boxShadow: "inset 0 0 0 1px rgba(242,239,231,.22)" }}>
              <Ico n={n.icon} size={20} />
            </span>
          ))}
        </div>
        <div className="mt-auto flex flex-wrap gap-2">
          <Chip gold>6 areas of need</Chip>
          <Chip>Shaped the dashboard</Chip>
        </div>
      </li>
      <li className="cs-glass flex flex-col gap-4 p-6">
        <p className="meta">3 · Build on Excel</p>
        <div className="flex items-center gap-3 text-[#e8b870]" aria-hidden="true">
          <Ico n="table" size={34} />
          <span>→</span>
          <Ico n="chart" size={34} />
        </div>
        <div className="mt-auto flex flex-wrap gap-2">
          <Chip gold>Excel stays the source</Chip>
          <Chip>Power BI</Chip>
          <Chip>DAX</Chip>
        </div>
      </li>
    </ol>
  );
}

/** Who the work was done with. */
export function Team() {
  return (
    <div data-reveal>
      <p className="meta mb-3">Worked with, over 8 weeks</p>
      <div className="flex flex-wrap items-center gap-2.5">
        <Chip gold><span className="mr-2 text-[#e8b870]"><Ico n="person" size={16} /></span>Me</Chip>
        <Chip>Another intern</Chip>
        <Chip>Portfolio Managers</Chip>
        <Chip>Internal stakeholders</Chip>
      </div>
    </div>
  );
}

const FLOW: { icon: IconName; label: string }[] = [
  { icon: "table", label: "PMs keep updating their Excel workbooks" },
  { icon: "layers", label: "Excel stays the source, connected to Power BI" },
  { icon: "chart", label: "PMs open the Power BI dashboard" },
  { icon: "refresh", label: "PMs click Refresh to update the visuals" },
];

/** The real workflow, as four icon cards. */
export function Workflow() {
  return (
    <figure data-reveal aria-label="How a Portfolio Manager uses Excel and Power BI together">
      <p className="meta mb-4">How Excel and Power BI work together</p>
      <ol className="grid gap-3 md:grid-cols-4">
        {FLOW.map((f, i) => (
          <li key={f.label} className="cs-glass relative flex min-h-[132px] flex-col items-center justify-center gap-3 px-4 py-5 text-center">
            <span className="absolute left-3 top-2.5 text-[12px] text-[#e8b870]">{i + 1}</span>
            <span className="text-[#e8b870]"><Ico n={f.icon} size={30} /></span>
            <span className="text-[15px] leading-snug text-[var(--ink)]">{f.label}</span>
          </li>
        ))}
      </ol>
      <figcaption className="mt-3 flex flex-wrap gap-2">
        <Chip>Refresh on demand</Chip>
        <Chip>Excel is not replaced</Chip>
        <Chip>No continuous sync</Chip>
      </figcaption>
    </figure>
  );
}

const PINS: { n: number; label: string; note: string; x: number; y: number }[] = [
  { n: 1, label: "Four core KPIs", note: "Total AUA · ARR · clients · active accounts", x: 2.2, y: 17 },
  { n: 2, label: "One per Portfolio Manager", note: "6 personalized dashboards", x: 31, y: 7 },
  { n: 3, label: "Share of wallet", note: "Market value vs Mainstreet’s share", x: 1.6, y: 27.6 },
  { n: 4, label: "Relationship trend", note: "Changes over the years", x: 25.1, y: 27.6 },
  { n: 5, label: "Client tiers", note: "A, B, C and D", x: 71.2, y: 27.6 },
  { n: 6, label: "Client details", note: "Performance and accounts per client", x: 1.3, y: 66.3 },
];

/** The real dashboard with numbered pins and a short legend. */
export function AnnotatedDashboard({ alt }: { alt: string }) {
  return (
    <figure className="grid grid-cols-[minmax(0,1fr)] gap-6">
      <div className="cs-stage">
        <div className="relative">
          <Image src="/img/mainstreet/dashboard.jpg" width={1182} height={665} alt={alt} sizes="(max-width: 1100px) 94vw, 1100px" className="cs-shot" />
          {PINS.map((p) => (
            <span key={p.n} className="cs-pin" style={{ left: `${p.x}%`, top: `${p.y}%` }} aria-hidden="true">{p.n}</span>
          ))}
        </div>
      </div>
      <figcaption className="cs-glass p-6">
        <ol className="grid gap-x-6 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
          {PINS.map((p) => (
            <li key={p.n} className="flex gap-3.5">
              <span className="cs-pin cs-pin-static" aria-hidden="true">{p.n}</span>
              <div>
                <p className="text-[16px] leading-tight text-[var(--ink)]">{p.label}</p>
                <p className="mt-0.5 text-[13px] leading-snug text-[var(--muted)]">{p.note}</p>
              </div>
            </li>
          ))}
        </ol>
      </figcaption>
    </figure>
  );
}

/** Four design facts as chips. */
export function DesignFacts() {
  return (
    <div data-reveal>
      <p className="meta mb-3">Design decisions</p>
      <div className="flex flex-wrap gap-2.5">
        <Chip gold>Core KPIs at the top</Chip>
        <Chip>Excel stays the source</Chip>
        <Chip>ARR = sum of run rate</Chip>
        <Chip>Annual targets, not quarterly</Chip>
      </div>
    </div>
  );
}

/** How the dashboard was used. */
export function Usage() {
  const cards: { icon: IconName; label: string }[] = [
    { icon: "calendar", label: "Weekly Monday portfolio reviews" },
    { icon: "refresh", label: "Refreshed from the Excel data PMs already kept" },
    { icon: "target", label: "Annual performance and client and account priorities" },
  ];
  return (
    <ul data-reveal className="grid grid-cols-[minmax(0,1fr)] gap-4 md:grid-cols-3">
      {cards.map((c) => (
        <li key={c.label} className="cs-glass flex min-w-0 flex-col items-start gap-4 p-5">
          <Badge n={c.icon} />
          <span className="min-w-0 break-words text-[15px] leading-snug text-[var(--ink)]">{c.label}</span>
        </li>
      ))}
    </ul>
  );
}
