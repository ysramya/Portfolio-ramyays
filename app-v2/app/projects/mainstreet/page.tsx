import type { Metadata } from "next";
import type { ReactNode } from "react";
import CsShell, { Shot } from "@/components/case-study/CsShell";
import { CsHero } from "@/components/case-study/Eemon";

export const metadata: Metadata = {
  title: "Mainstreet PM Dashboard | Ramya Yerramilli",
  description: "A Power BI dashboard that turned a weekly reporting ritual into one live view of portfolio performance, revenue and clients for six Portfolio Managers.",
};

const S = "/img/mainstreet/story";

/** Section opener: title on the left, the story text on the right. */
function Sec({ n, title, children }: { n: string; title: string; children: ReactNode }) {
  return (
    <section className="fl-sec" style={{ borderBottom: 0, paddingBottom: 0 }}>
      <p className="fl-label">{n}</p>
      <div className="az-intro">
        <h2 className="fl-title">{title}</h2>
        <div className="fl-lead">{children}</div>
      </div>
    </section>
  );
}

/** One image, sized small/medium/large, on the left or right with a short note beside it. */
function Az({ side = "l", size = "m", inset, note, children }: { side?: "l" | "r"; size?: "s" | "m" | "l"; inset?: boolean; note: ReactNode; children: ReactNode }) {
  return (
    <div className={`az ${size}${side === "r" ? " r" : ""}${inset ? " in" : ""}`} style={{ paddingInline: "clamp(20px, 3.5vw, 48px)" }}>
      {children}
      <p className="az-note">{note}</p>
    </div>
  );
}

export default function MainstreetPage() {
  return (
    <CsShell slug="mainstreet" end={["Less time assembling reports.", "More time understanding portfolios."]}>
      <CsHero
        long
        eyebrow="Product Design · Data Visualization · Power BI"
        title="Mainstreet PM Dashboard"
        tagline="Turning a weekly reporting ritual into one live view."
        summary="I designed and built a Power BI dashboard that brought portfolio performance, revenue, and client information into one place for six Portfolio Managers."
        facts={[["Portfolio Managers", "6"], ["Assets under advisement", "$1.2B+"], ["Time saved", "~3 hours per PM / week"], ["Duration", "8 weeks"]]}
      />

      <Sec n="01. The product" title="One dashboard. Six portfolios. A clearer picture of the business.">
        <p>A centralized portfolio-management dashboard that helps PMs monitor performance, understand portfolio movement, and investigate client-level information without assembling reports manually.</p>
      </Sec>
      <Az size="l" note={<><b>The final dashboard</b>Shown with synthetic data.</>}>
        <Shot src={`${S}/dashboard.webp`} w={1920} h={1084} alt="The PM dashboard: four KPI tiles, share of wallet, relationship trend, revenue by client tier and an institution table." />
      </Az>

      <Sec n="02. The challenge" title="The data existed. Getting to the answer was the hard part.">
        <p>Portfolio Managers relied on multiple Excel workbooks, CRM records, and email updates to understand their portfolios.</p>
        <p>Every week, hours went into collecting, reconciling, and calculating information before they could actually review it.</p>
      </Sec>
      <Az side="r" size="m" note={<><b>Fragmented reporting</b>Excel, CRM and email, pieced together by hand.</>}>
        <Shot src={`${S}/fragmented.webp`} w={1774} h={887} alt="Excel reports, CRM records and email updates feeding into one dashboard." />
      </Az>
      <Az size="s" inset note={<><b>Where the numbers lived</b>An illustrative workbook. Synthetic data.</>}>
        <Shot src={`${S}/excel.webp`} w={1920} h={960} alt="An illustrative Excel workbook with client ID, tier, market value, AUA, wallet share, run rate and accounts." />
      </Az>

      <Sec n="03. The journey" title="I designed around how PMs needed to read their portfolios.">
        <p>The first challenge was deciding what deserved attention first. PM feedback revealed a consistent pattern: understand the overall portfolio, identify what changed, then investigate the details.</p>
        <p>That became the foundation of the information architecture.</p>
        <p><b>Portfolio overview → Performance trends → Wallet share → Revenue → Client details</b></p>
        <p>I then worked backwards from that hierarchy, structuring the data and testing different dashboard layouts against real business requirements.</p>
      </Sec>
      <Az side="r" size="m" inset note={<><b>Information hierarchy</b>The design evolved through approximately 100 iterations, shaped by stakeholder feedback, data limitations, and executive reviews.</>}>
        <Shot src={`${S}/hierarchy.webp`} w={1344} h={756} alt="Information architecture: data sources feeding a central dashboard organized into portfolio overview, performance, client view and action centre." />
      </Az>

      <Sec n="04. The transformation" title="Every section has a job.">
        <p>The final dashboard was designed to answer the most important questions without overwhelming the first screen.</p>
        <ol>
          <li><b>Start with the numbers.</b> Four headline KPI tiles give PMs an immediate view of portfolio performance.</li>
          <li><b>Understand movement.</b> Trend visualizations provide context that isolated numbers cannot.</li>
          <li><b>See portfolio positioning.</b> Wallet share and revenue breakdowns help PMs understand client contribution.</li>
          <li><b>Investigate the details.</b> Client-level tables provide the depth needed to explore individual accounts.</li>
        </ol>
      </Sec>
      <Az size="l" note={<><b>Annotated dashboard</b>The design also accounted for the underlying system: I cleaned and structured Excel and CRM data, built the Power BI data model, and developed DAX measures. Each PM received a personalized dashboard reflecting their own portfolio.</>}>
        <Shot src={`${S}/annotated.webp`} w={1920} h={1081} alt="The dashboard annotated: portfolio KPIs, relationship trend, share of wallet, revenue by tier, institution detail and reporting date." />
      </Az>

      <div style={{ height: "clamp(40px, 6vw, 80px)" }} />
      <Sec n="05. The impact" title="Less time assembling reports. More time understanding portfolios.">
        <p>The dashboard replaced a fragmented reporting workflow with a centralized, accessible view of portfolio performance.</p>
        <ul>
          <li><b>~3 hours</b> reported weekly time saved per PM.</li>
          <li><b>6</b> personalized dashboards delivered.</li>
          <li><b>$1.2B+</b> assets under advisement represented.</li>
        </ul>
        <p>The outcome wasn’t simply a better reporting interface. It changed how PMs accessed and worked with business information.</p>
      </Sec>
      <Az side="r" size="m" note={<><b>On mobile</b>The PM dashboard as a mobile app mockup.</>}>
        <figure className="es-fig"><video className="es-img" autoPlay muted loop playsInline preload="metadata" aria-label="The PM dashboard shown as a mobile app mockup."><source src={`${S}/mobile.mp4`} type="video/mp4" /></video></figure>
      </Az>
    </CsShell>
  );
}
