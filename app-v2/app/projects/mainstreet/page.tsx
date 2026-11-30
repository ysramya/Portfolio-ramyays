import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import NightPage from "@/components/home/NightPage";
import ChapterTrail, { type Chapter } from "@/components/case-study/ChapterTrail";
import ShotExplorer, { type ExplorerItem } from "@/components/case-study/ShotExplorer";
import ZoomShots from "@/components/case-study/ZoomShots";
import { projects } from "@/lib/projects";
import { AnnotatedDashboard, ApproachSteps, DesignFacts, Flow, NeedsMap, Team, Usage, Workflow } from "./Visuals";

/**
 * Mainstreet Advisors PM Dashboard, in five sections: Overview, Challenge,
 * Approach, Solution, Impact.
 *
 * Source of truth is the project brief. Said plainly on the page, and never
 * overstated: the PM conversations were informal, in-person and unrecorded
 * (2 to 3 Portfolio Managers); the one stakeholder statement is a labelled
 * composite paraphrase; Excel stayed the data source and PMs press Refresh in
 * Power BI; ARR is the sum of run rate; targets are annual. No time saving,
 * productivity gain, revenue or adoption figure is claimed, because none was
 * measured.
 *
 * Images: the real redacted Power BI screenshot and close-ups cropped from it
 * (public/img/mainstreet/crops), a real marked-up printout, and an
 * illustrative, synthetic Excel preview (not an original Mainstreet workbook).
 */

export const metadata: Metadata = {
  title: "Mainstreet Advisors PM Dashboard | Ramya Yerramilli",
  description:
    "A Power BI dashboard that brought portfolio performance, client relationships and annual target information into one consolidated view for Portfolio Managers.",
};

const chapters: Chapter[] = [
  { id: "overview", label: "Overview" },
  { id: "challenge", label: "Challenge" },
  { id: "approach", label: "Approach" },
  { id: "solution", label: "Solution" },
  { id: "impact", label: "Impact" },
];

const DASH_ALT =
  "The Power BI dashboard: four headline measures, share of wallet, relationship trend, revenue by client tier and the client table. Client names and the Portfolio Manager’s name are redacted.";

const meta = [
  ["Role", "UX Design and Data Analyst Intern"],
  ["Timeline", "8 weeks"],
  ["Tools", "Power BI · Excel · DAX"],
  ["Scope", "6 personalized PM dashboards"],
  ["Business context", "$1.2B+ assets under advisement"],
];

const explorer: ExplorerItem[] = [
  { id: "metrics", label: "Four core KPIs", src: "/img/mainstreet/crops/metrics.jpg", w: 1182, h: 100, alt: "Four core measures at the top of the dashboard: Total AUA, ARR, number of clients and current accounts." },
  { id: "trend", label: "Relationship trend", src: "/img/mainstreet/crops/trend.jpg", w: 545, h: 235, alt: "Area chart titled Relationship Trend over the years, with a client filter and a year range." },
  { id: "wallet", label: "Share of wallet", src: "/img/mainstreet/crops/wallet.jpg", w: 285, h: 230, alt: "Pie chart titled Share of Wallet comparing Mainstreet’s AUA with the client’s total market value." },
  { id: "tiers", label: "Client tiers", src: "/img/mainstreet/crops/revenue.jpg", w: 295, h: 245, alt: "Bar chart titled Revenue by Client Tier for tiers A to D." },
];

const delivered = [
  ["6", "personalized PM dashboards delivered"],
  ["4", "core KPIs consolidated at the top"],
  ["Weekly", "used mainly in Monday portfolio reviews"],
  ["$1.2B+", "assets under advisement at Mainstreet"],
];

/* Label on the left, headline on the right, a hairline above. */
function Head({ n, label, title }: { n: string; label: string; title: string }) {
  return (
    <div data-reveal className="cs-head">
      <p className="cs-label"><span className="cs-num">{n}</span>{label}</p>
      <h2 className="cs-h">{title}</h2>
    </div>
  );
}

const lede = "mt-4 max-w-[36rem] text-[var(--body)] lg:ml-[232px]";

export default function MainstreetPage() {
  const idx = projects.findIndex((p) => p.slug === "mainstreet");
  const prev = projects[(idx - 1 + projects.length) % projects.length];
  const next = projects[(idx + 1) % projects.length];

  return (
    <NightPage>
      <ChapterTrail chapters={chapters} />
      <ZoomShots />

      <div className="cs-with-rail ms-page">
        <div className="wrap">
          {/* 01 · Overview */}
          <section id="overview" className="cs-section !pt-[calc(var(--nav-h)+clamp(28px,4vw,56px))]" aria-labelledby="ms-title">
            <div data-reveal className="max-w-[48rem]">
              <p className="eyebrow eyebrow-rule">Case study · Mainstreet Advisors</p>
              <h1 id="ms-title" className="mt-7" style={{ fontSize: "clamp(38px, 4.8vw, 64px)" }}>
                Mainstreet Advisors PM Dashboard
              </h1>
              <p className="mt-6 text-[clamp(20px,2.2vw,28px)] leading-snug text-[var(--ink)]" style={{ fontFamily: "var(--font-prata), serif" }}>
                Making portfolio performance easier to review and act on.
              </p>
              <p className="mt-5 max-w-[40rem] text-[var(--body)]">
                I worked on a Power BI dashboard that brought portfolio performance, client relationships and annual target
                information into one consolidated view for Portfolio Managers.
              </p>
            </div>

            <dl data-reveal className="cs-glass mt-10 grid grid-cols-2 gap-x-8 gap-y-6 p-6 sm:grid-cols-3 lg:grid-cols-5">
              {meta.map(([k, v]) => (
                <div key={k}>
                  <dt className="meta">{k}</dt>
                  <dd className="mt-1 text-[14px] leading-snug text-[var(--ink)]">{v}</dd>
                </div>
              ))}
            </dl>

            <figure className="cs-stage mt-[clamp(32px,4vw,56px)]">
              <Image src="/img/mainstreet/dashboard.jpg" width={1182} height={665} alt={DASH_ALT} priority sizes="(max-width: 1100px) 94vw, 1100px" className="cs-shot" />
            </figure>
            <p className="mt-3 text-[13px] text-[var(--muted)]">The delivered Power BI dashboard. Client names and the Portfolio Manager’s name are redacted.</p>
          </section>

          {/* 02 · Challenge */}
          <section id="challenge" className="cs-section">
            <Head n="01" label="Challenge" title="The data existed. Understanding the portfolio took too much manual effort." />
            <p data-reveal className={lede}>
              Large Excel workbooks held extensive client and account data. Summary figures existed, but the overall picture had to be pieced together.
            </p>

            <div className="mt-10 grid grid-cols-[minmax(0,1fr)] gap-10">
              <Flow label="Before the dashboard" steps={["Large Excel workbooks", "Navigate client and account rows", "Piece metrics together", "Understand the portfolio"]} />

              <figure>
                <Image src="/img/mainstreet/pm-data-excel.webp" width={1774} height={887} alt="A sample Excel workbook, Mainstreet_PM_Data.xlsx, with columns for client ID, tier, market value, Mainstreet AUA, wallet share, run rate and number of accounts. It is illustrative, synthetic data." sizes="(max-width: 1100px) 94vw, 1100px" className="cs-shot" />
                <figcaption className="mt-2.5 text-[13px] tracking-wide text-[var(--muted)]">
                  Illustrative sample of the client and portfolio data PMs kept in Excel. Synthetic data, not an original Mainstreet workbook.
                </figcaption>
              </figure>

              <Flow label="What weekly reviews needed" steps={["Overall portfolio position", "Client relationship performance", "Progress toward annual targets"]} />

              <NeedsMap />

              <div data-reveal className="cs-glass cs-glass-gold max-w-[44rem] p-6 sm:p-8">
                <p className="meta">Key insight</p>
                <p className="mt-3 text-[clamp(20px,2.2vw,26px)] leading-snug text-[var(--ink)]" style={{ fontFamily: "var(--font-prata), serif" }}>
                  The problem was not missing data. It was the effort required to navigate, compare and interpret that information.
                </p>
                <blockquote className="mt-6 border-l-2 border-[#e8b870] pl-4 text-[16px] leading-relaxed text-[var(--body)]">
                  “I need a clear view of my portfolio performance, client relationships and progress toward annual targets so I can
                  decide where to focus next.”
                  <footer className="meta-lc mt-3">Synthesized PM insight — composite paraphrase, not a verbatim quotation.</footer>
                </blockquote>
              </div>
            </div>
          </section>

          {/* 03 · Approach */}
          <section id="approach" className="cs-section">
            <Head n="02" label="Approach" title="Start from what Portfolio Managers need to see, and build on the tools they already use." />

            <div className="mt-10 grid grid-cols-[minmax(0,1fr)] gap-10">
              <ApproachSteps />
              <Team />
              <Workflow />
              <figure>
                <Image src="/img/mainstreet/iterations.png" width={1600} height={1200} sizes="(max-width: 768px) 94vw, 640px" alt="A printed mid-project version of the dashboard, marked up by hand with review notes. Client details are redacted." className="cs-shot mx-auto md:mx-0" style={{ maxWidth: 640 }} />
                <figcaption className="mt-2.5 text-[13px] tracking-wide text-[var(--muted)]">A printed version of the dashboard, marked up by hand during the project. Client details redacted.</figcaption>
              </figure>
            </div>
          </section>

          {/* 04 · Solution */}
          <section id="solution" className="cs-section">
            <Head n="03" label="Solution" title="One dashboard that brings the portfolio together." />
            <p data-reveal className={lede}>A personalized Power BI dashboard for each Portfolio Manager.</p>

            <div className="mt-10 grid grid-cols-[minmax(0,1fr)] gap-10">
              <AnnotatedDashboard alt={DASH_ALT} />
              <ShotExplorer items={explorer} />
              <figure>
                <div className="overflow-x-auto" tabIndex={0} aria-label="Client details, scrolls sideways on small screens">
                  <Image src="/img/mainstreet/crops/table.jpg" width={1120} height={235} alt="Client table with institution, state, bank assets, current accounts, current AUA, growth, run rate and 2025 estimate columns. Institution names are redacted." sizes="(max-width: 1100px) 94vw, 1100px" className="cs-shot" style={{ maxWidth: 1568, minWidth: 680 }} />
                </div>
                <figcaption className="mt-2.5 text-[13px] tracking-wide text-[var(--muted)]">Client details</figcaption>
              </figure>
              <DesignFacts />
            </div>
          </section>

          {/* 05 · Impact */}
          <section id="impact" className="cs-section">
            <Head n="04" label="Impact" title="A clearer view for weekly reviews and annual planning." />
            <p data-reveal className={lede}>
              Easier to access, interpret and use, supporting better-informed weekly reviews and planning.
            </p>

            <div className="mt-10 grid grid-cols-[minmax(0,1fr)] gap-8">
              <dl data-reveal className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
                {delivered.map(([v, l]) => (
                  <div key={l} className="cs-glass p-4 sm:p-5">
                    <dt className="cs-metric !text-[clamp(28px,4vw,48px)] !text-[#e8b870]">{v}</dt>
                    <dd className="mt-2 text-[13px] text-[var(--body)] sm:text-[14px]">{l}</dd>
                  </div>
                ))}
              </dl>

              <Usage />

              <p data-reveal className="max-w-[40rem] text-[13px] leading-relaxed text-[var(--muted)]">
                No time saving, productivity gain, revenue change or adoption rate was measured, so none is claimed here.
              </p>
            </div>

            <nav aria-label="Project navigation" className="mt-12 flex flex-wrap items-center justify-between gap-4 pt-8" style={{ borderTop: "1px solid var(--rule)" }}>
              <Link href={`/projects/${prev.slug}`} className="inline-flex min-h-[44px] items-center text-[14px] text-[var(--body)] hover:text-[var(--ink)]">
                <span aria-hidden="true">←&nbsp;</span> {prev.title}
              </Link>
              <Link href="/case-studies" className="inline-flex min-h-[44px] items-center text-[14px] text-[#e8b870] hover:text-[var(--ink)]">
                Back to work
              </Link>
              <Link href={`/projects/${next.slug}`} className="inline-flex min-h-[44px] items-center text-[14px] text-[var(--body)] hover:text-[var(--ink)]">
                {next.title} <span aria-hidden="true">&nbsp;→</span>
              </Link>
            </nav>
          </section>
        </div>
      </div>
    </NightPage>
  );
}
