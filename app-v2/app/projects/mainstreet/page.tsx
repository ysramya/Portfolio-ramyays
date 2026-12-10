import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import NightPage from "@/components/home/NightPage";
import ChapterTrail, { type Chapter } from "@/components/case-study/ChapterTrail";
import ZoomShots from "@/components/case-study/ZoomShots";
import { projects } from "@/lib/projects";
import { VFlow, Workflow } from "./Visuals";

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
  title: "Mainstreet Advisors Portfolio Dashboard | Ramya Yerramilli",
  description:
    "A Power BI dashboard that made complex portfolio performance easier for Portfolio Managers to review, understand and act on.",
};

const chapters: Chapter[] = [
  { id: "overview", label: "Overview" },
  { id: "challenge", label: "Challenge" },
  { id: "approach", label: "Approach" },
  { id: "solution", label: "Solution" },
  { id: "impact", label: "Impact" },
];

const meta = [
  ["Role", "UX Design & Data Analyst Intern"],
  ["Duration", "8 weeks"],
  ["Team", "2 UX design interns, software engineer, Operations, leadership"],
  ["Platform", "Power BI"],
  ["Tools", "Excel · Power BI · DAX · Figma · UX Pilot"],
  ["Context", "$1.2B+ assets under advisement"],
  ["Deliverables", "Six personalized PM dashboards"],
];

const questions = [
  "Assets under management",
  "Progress against annual targets",
  "Relationships growing or declining",
  "AUA vs client market value",
  "Revenue across client tiers",
  "Clients needing attention",
];

const before = [
  { t: "Excel workbooks", d: "Client and account data spread across many sheets." },
  { t: "Manual work", d: "Find the records, compare the numbers, interpret them in context." },
  { t: "Quarterly portfolio review", d: "The overall picture is pieced together by hand." },
];

const hierarchy = [
  { t: "Portfolio overview", d: "Four headline numbers: AUA, ARR, clients and current accounts." },
  { t: "Relationship movement", d: "How client relationships changed across reporting years." },
  { t: "Share of wallet", d: "Mainstreet’s AUA against the client’s total market value." },
  { t: "Revenue segmentation", d: "Revenue across client tiers A to D." },
  { t: "Institution detail", d: "Individual institutions, for investigating specific changes." },
];

const steps = [
  ["Discovery", "Informal conversations with 2 to 3 PMs about how they used their reports."],
  ["Information architecture", "From portfolio overview down to institution detail."],
  ["Data modelling", "Cleaning, relationships and DAX measures on the Excel and CRM data."],
  ["Dashboard design", "KPI visibility, number formats and chart readability."],
];

const solutionParts = [
  ["Portfolio snapshot", "Total AUA, ARR, clients and current accounts."],
  ["Relationship movement", "A trend across reporting years."],
  ["Share of wallet", "Mainstreet’s AUA against the client’s market value."],
  ["Revenue by client tier", "Tiers A to D, side by side."],
  ["Institution detail", "A table for investigating individual changes."],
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

const card = "flex flex-col gap-2 border-t border-[var(--rule)] pt-4";
const serif = { fontFamily: "var(--font-prata), serif" };
const cap = "mt-2.5 text-[13px] tracking-wide text-[var(--muted)]";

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
          {/* Hero + 01 · Overview */}
          <section id="overview" className="cs-section !pt-[calc(var(--nav-h)+clamp(28px,4vw,56px))]" aria-labelledby="ms-title">
            <div data-reveal className="max-w-[48rem]">
              <p className="eyebrow eyebrow-rule">Case study · Mainstreet Advisors</p>
              <h1 id="ms-title" className="mt-7" style={{ fontSize: "clamp(38px, 4.8vw, 64px)" }}>
                Portfolio Management Dashboard
              </h1>
              <p className="mt-6 text-[clamp(20px,2.2vw,28px)] leading-snug text-[var(--ink)]" style={serif}>
                Making complex portfolio performance easier to review, understand and act on.
              </p>
            </div>

            <dl data-reveal className="mt-10 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-[var(--rule)] pt-6 sm:grid-cols-3 lg:grid-cols-4">
              {meta.map(([k, v]) => (
                <div key={k}>
                  <dt className="meta">{k}</dt>
                  <dd className="mt-1 text-[14px] leading-snug text-[var(--ink)]">{v}</dd>
                </div>
              ))}
            </dl>

            <figure className="cs-stage mt-[clamp(32px,4vw,56px)]">
              <Image src="/img/mainstreet/pitch/dashboard.jpg" width={2604} height={1470} alt="The PM dashboard: four KPIs, share of wallet, relationship trend, revenue by client tier and an institution table." priority sizes="(max-width: 1100px) 94vw, 1100px" className="cs-shot" />
            </figure>
            <p className={cap}>The PM dashboard, shown with synthetic data.</p>

            <div className="mt-[clamp(48px,6vw,88px)]">
              <Head n="01" label="Overview" title="Six Portfolio Managers. One clearer view of the business." />
              <p data-reveal className="mt-6 max-w-[40rem] text-[var(--body)] lg:ml-[232px]">
                I designed and built a Power BI dashboard for Mainstreet Advisors, bringing portfolio performance, client
                relationships, revenue and annual targets into one personalized view for its six Portfolio Managers. This made it
                easier to review portfolio performance without piecing together information across multiple Excel workbooks and CRM records.
              </p>
            </div>
          </section>

          {/* 02 · Challenge */}
          <section id="challenge" className="cs-section">
            <Head n="02" label="The challenge" title="The information was there. Finding it was the hard part." />
            <div data-reveal className="mt-6 max-w-[40rem] space-y-4 text-[var(--body)] lg:ml-[232px]">
              <p>Portfolio Managers worked with large Excel workbooks containing extensive client and account information. Understanding how their portfolios were performing meant navigating detailed records, cross-checking figures and interpreting the numbers before they could identify what needed attention.</p>
              <p>The challenge was to make those same numbers easier to find, compare and understand without changing the existing workflow.</p>
            </div>

            <div className="mt-10 grid grid-cols-[minmax(0,1fr)] gap-10">
              <div data-reveal>
                <p className="meta mb-4">What quarterly reviews needed to answer</p>
                <ol className="grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
                  {questions.map((q, i) => (
                    <li key={q} className="flex gap-3 border-t border-[var(--rule)] pt-3 text-[15px] text-[var(--ink)]">
                      <span className="text-[#e8b870]" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>{q}
                    </li>
                  ))}
                </ol>
              </div>

              <figure>
                <Image src="/img/mainstreet/pitch/excel.jpg" width={2604} height={1302} alt="An illustrative Excel workbook, Mainstreet_PM_Data.xlsx, with client ID, tier, market value, Mainstreet AUA, wallet share, run rate and accounts columns." sizes="(max-width: 1100px) 94vw, 1100px" className="cs-shot" />
                <figcaption className={cap}>Illustrative Excel data structure. Synthetic data.</figcaption>
              </figure>

              <VFlow label="Before the dashboard" steps={before} />
            </div>
          </section>

          {/* 03 · Approach */}
          <section id="approach" className="cs-section">
            <Head n="03" label="The approach" title="I started by understanding what Portfolio Managers needed to see." />
            <div data-reveal className="mt-6 max-w-[40rem] space-y-4 text-[var(--body)] lg:ml-[232px]">
              <p>I spoke informally with 2 to 3 Portfolio Managers to understand how they used their existing reports and which numbers mattered most during quarterly reviews.</p>
              <p>From there, I organized the dashboard around the questions they needed to answer: portfolio health, relationship movement, share of wallet, revenue distribution and client-level performance.</p>
            </div>

            <div className="mt-10 grid grid-cols-[minmax(0,1fr)] gap-10">
              <ol data-reveal className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {steps.map(([t, d], i) => (
                  <li key={t} className={card}>
                    <p className="meta">{String(i + 1).padStart(2, "0")}</p>
                    <p className="text-[18px] leading-tight text-[var(--ink)]" style={serif}>{t}</p>
                    <p className="text-[14px] leading-snug text-[var(--body)]">{d}</p>
                  </li>
                ))}
              </ol>

              <VFlow label="Information hierarchy, from overview to detail" steps={hierarchy} />

              <figure>
                <Image src="/img/mainstreet/pitch/architecture.jpg" width={2604} height={1466} alt="Information architecture: Excel, CRM and custodian data silos feeding a Mainstreet dashboard organized into portfolio overview, performance, client view and action centre, with four design principles." sizes="(max-width: 1100px) 94vw, 1100px" className="cs-shot" />
                <figcaption className={cap}>Information architecture: how scattered data sources were organized into one PM view.</figcaption>
              </figure>

              <Workflow />

              <figure>
                <Image src="/img/mainstreet/pitch/printout.jpg" width={2604} height={1952} alt="A dashboard iteration shown to leadership, with requested changes marked up by hand on the page. Client details are redacted." sizes="(max-width: 768px) 94vw, 640px" className="cs-shot mx-auto md:mx-0" style={{ maxWidth: 640 }} />
                <figcaption className={cap}>One of the iterations shown to leadership, with the requested changes marked up on the page.</figcaption>
              </figure>
            </div>
          </section>

          {/* 04 · Solution */}
          <section id="solution" className="cs-section">
            <Head n="04" label="The solution" title="One dashboard, from portfolio overview to individual accounts." />
            <div data-reveal className="mt-6 max-w-[40rem] space-y-4 text-[var(--body)] lg:ml-[232px]">
              <p>I built the dashboard in Power BI, prioritizing four headline KPIs before moving into relationship trends, share of wallet, revenue by client tier and institution-level details.</p>
              <p>To support this, I worked with the existing Excel and CRM data, structured the reporting model and used DAX measures to power the visualizations. Portfolio Managers continued updating their Excel files and could refresh their personalized dashboards in Power BI when the source data changed.</p>
              <p>Six personalized dashboard views were delivered, each reflecting an individual manager’s portfolio.</p>
            </div>

            <div className="mt-10 grid grid-cols-[minmax(0,1fr)] gap-10">
              <figure>
                <Image src="/img/mainstreet/pitch/annotated.jpg" width={2604} height={1466} alt="The dashboard annotated: 01 portfolio KPIs, 02 relationship trend, 03 share of wallet, 04 revenue by client tier, 05 institution-level detail, 06 reporting date." sizes="(max-width: 1100px) 94vw, 1100px" className="cs-shot" />
                <figcaption className={cap}>The dashboard, annotated: what each area shows.</figcaption>
              </figure>

              <ol data-reveal className="grid gap-x-6 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
                {solutionParts.map(([t, d], i) => (
                  <li key={t} className={card}>
                    <p className="meta">{String(i + 1).padStart(2, "0")}</p>
                    <p className="text-[18px] leading-tight text-[var(--ink)]" style={serif}>{t}</p>
                    <p className="text-[14px] leading-snug text-[var(--body)]">{d}</p>
                  </li>
                ))}
              </ol>

              <div data-reveal className="grid gap-4 md:grid-cols-2">
                <div className={card}>
                  <p className="text-[18px] leading-tight text-[var(--ink)]" style={serif}>Excel stays the source</p>
                  <p className="text-[14px] leading-snug text-[var(--body)]">PMs keep maintaining their workbook, open the dashboard and select Refresh.</p>
                </div>
                <div className={card}>
                  <p className="text-[18px] leading-tight text-[var(--ink)]" style={serif}>Personalized delivery</p>
                  <p className="text-[14px] leading-snug text-[var(--body)]">Six dashboards, each scoped to one manager’s book of business.</p>
                </div>
              </div>
            </div>
          </section>

          {/* 05 · Impact */}
          <section id="impact" className="cs-section">
            <Head n="05" label="Impact" title="Less time finding information. More clarity during portfolio reviews." />
            <div data-reveal className="mt-6 max-w-[40rem] space-y-4 text-[var(--body)] lg:ml-[232px]">
              <p>The project delivered six personalized dashboards with four consolidated headline KPIs, giving Portfolio Managers a consistent way to review portfolio performance during their quarterly meetings.</p>
              <p>They could move from an overall portfolio snapshot to historical trends and individual institution details without navigating multiple spreadsheets.</p>
              <p>The project also gave me hands-on experience working across stakeholder requirements, financial data, information architecture and Power BI implementation.</p>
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
