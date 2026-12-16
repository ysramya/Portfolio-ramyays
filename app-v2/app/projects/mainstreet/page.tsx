import type { Metadata } from "next";
import CsStory from "@/components/case-study/CsStory";
import CsShell, { Shot } from "@/components/case-study/CsShell";
import { CsHero } from "@/components/case-study/Eemon";

/**
 * Mainstreet PM Dashboard on the Eemon-style template.
 * Never overstated: PM conversations were informal (2 to 3 Portfolio
 * Managers); Excel stayed the data source; targets are annual. No time saving,
 * productivity gain, revenue or adoption figure is claimed.
 */

export const metadata: Metadata = {
  title: "Internal Performance Review Dashboard | Ramya Yerramilli",
  description: "A Power BI dashboard that made complex portfolio performance easier for Portfolio Managers to review, understand and act on.",
};

const P = "/img/mainstreet/pitch";

export default function MainstreetPage() {
  return (
    <CsShell slug="mainstreet" end={["The numbers didn’t change.", "What changed is how quickly you can see what they’re saying."]}>
      <CsHero
        long
        eyebrow="Case study · Mainstreet Advisors"
        title="Internal Performance Review Dashboard"
        tagline="One view, six managers."
        summary="A Power BI dashboard that made complex portfolio performance easier to review, understand and act on."
        facts={[["Role", "UX Design Intern"], ["Duration", "8 weeks"], ["Team", "2 UX design interns, software engineer, Operations, leadership"], ["Platform", "Power BI"], ["Tools", "Excel · Power BI · DAX · Figma · UX Pilot"], ["Context", "$1.2B+ assets under advisement"]]}
      />
      <div className="es-stage">
        <Shot src={`${P}/dashboard.jpg`} w={2604} h={1470} alt="The internal performance review dashboard: four KPIs, share of wallet, relationship trend, revenue by client tier and an institution table." cap="The internal performance review dashboard, shown with synthetic data." />
      </div>

        <CsStory steps={[
          {
            tab: "The problem", heading: "Picture a quarterly review.",
            media: <Shot src={`${P}/excel.jpg`} w={2604} h={1302} alt="An illustrative Excel workbook with client ID, tier, market value, Mainstreet AUA, wallet share, run rate and accounts columns." cap="Illustrative Excel data structure. Synthetic data." />,
            body: <>
              <p className="es-ask">The information was there. Finding the bigger picture wasn’t.</p>
              <p>Portfolio Managers relied on multiple Excel sheets and CRM records to track client relationships, compare performance, and prepare for quarterly reviews. Making sense of it all meant piecing the numbers together manually.</p>
            </>,
          },
          {
            tab: "The problem", heading: "What managers needed to see.",
            media: <Shot src={`${P}/architecture.jpg`} w={2604} h={1466} alt="Information architecture: Excel, CRM and custodian data feeding one dashboard organized into portfolio overview, performance, client view and action centre." cap="How scattered data sources were organized into one view." />,
            body: <>
              <p>How much are we managing? Are we on track? Which relationships are growing, and which need attention?</p>
              <p className="es-ask">The answers existed across spreadsheets, but there was no single view connecting them.</p>
            </>,
          },
          {
            tab: "Research", heading: "Listening before building.",
            media: <Shot src={`${P}/printout.jpg`} w={2604} h={1952} alt="A dashboard iteration with requested changes marked up by hand. Client details are redacted." cap="One iteration shown to leadership, marked up on the page." />,
            body: <>
              <p>I spoke with Portfolio Managers to understand their reporting workflows and the metrics they relied on during reviews. I then shared dashboard iterations with leadership and refined the layout based on their feedback.</p>
            </>,
          },
          {
            tab: "The idea", heading: "From portfolio to account.",
            media: <Shot src={`${P}/reading-order.webp`} w={1672} h={941} alt="The reading order of the dashboard: 01 four headline numbers, 02 relationship movement and share of wallet, 03 revenue by client tier, 04 the institution you want to dig into." />,
            body: <>
              <p>I structured the dashboard around how managers reviewed performance:</p>
              <ul>
                <li><b>Portfolio snapshot:</b> AUA, ARR, clients, and current accounts.</li>
                <li><b>Relationship trends:</b> Growth over time and client asset allocation.</li>
                <li><b>Revenue breakdown:</b> Performance across client tiers A–D.</li>
                <li><b>Account detail:</b> A closer look at individual institutions.</li>
              </ul>
            </>,
          },
          {
            tab: "The solution", heading: "One dashboard. Six portfolios.",
            media: <Shot src={`${P}/annotated.jpg`} w={2604} h={1466} alt="The dashboard annotated: portfolio KPIs, relationship trend, share of wallet, revenue by tier, institution detail and reporting date." cap="The dashboard, annotated." />,
            body: <>
              <p>Built in Power BI, the dashboard brought Excel and CRM data into one view. I cleaned and structured the data, developed the model, and wrote the DAX measures behind the visualizations.</p>
              <p>I also used SQL to organize 10 years of raw banking and investment account data, and A/B tested dashboard versions.</p>
              <p>Each of the six Portfolio Managers received a dashboard tailored to their book of business. They continued updating Excel as usual and simply refreshed Power BI to see the latest numbers.</p>
            </>,
          },
          {
            tab: "The outcome", heading: "The outcome.",
            media: <figure className="es-fig"><video className="es-img" controls muted loop playsInline preload="metadata" aria-label="Illustrative walkthrough: the Excel source is updated before the Power BI dashboard is refreshed. Synthetic data."><source src={`${P}/pm-walkthrough-v2.mp4`} type="video/mp4" /></video><figcaption>Illustrative walkthrough. Synthetic data.</figcaption></figure>,
            body: <>
              <p>Six dashboards gave managers a consistent view of portfolio performance, making it easier to move from overall metrics to relationship trends and individual accounts during quarterly reviews.</p>
              <p>Time saved is something I’d measure in a future iteration.</p>
              <p className="es-ask">The data stayed the same. The effort it took to make sense of it didn’t.</p>
            </>,
          },
        ]} />
    </CsShell>
  );
}
