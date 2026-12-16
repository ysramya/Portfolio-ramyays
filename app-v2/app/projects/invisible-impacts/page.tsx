import type { Metadata } from "next";
import CsStory from "@/components/case-study/CsStory";
import CsShell, { Shot } from "@/components/case-study/CsShell";
import { CsHero, CsWide } from "@/components/case-study/Eemon";
import { Clip } from "@/components/case-study/CaseStudyPage";

/**
 * Cost of a Click (Invisible Impacts) on the Eemon-style template. The
 * 85% / 73% / 30% figures are self-reported exit-survey responses; 6M+ is
 * reach, not behavior change.
 */

export const metadata: Metadata = {
  title: "Cost of a Click | Ramya Yerramilli",
  description: "An interactive installation that translates the environmental cost of AI into a physical and digital experience.",
};

const C = "/img/coac";

export default function InvisibleImpactsPage() {
  return (
    <CsShell slug="invisible-impacts" end={["Don’t just explain it.", "Design the experience, not just the information."]}>
      <CsHero
        long
        eyebrow="Case study · Invisible Impacts"
        title="Cost of a Click"
        tagline="Every prompt leaves a mark."
        summary="We turned an invisible environmental cost into something people could see and feel."
        facts={[["Role", "Lead UX researcher"], ["Duration", "10 weeks"], ["Team", "UX researcher · UI designer · developer · PM"], ["Platform", "Installation, Arduino + web"]]}
      />
      <div className="es-stage">
        <div className="es-duo">
          <Shot src={`${C}/hero-installation.jpg`} w={2268} h={2962} alt="The installation at the DePaul Jarvis showcase: a lit water tank, a monitor above it and a laptop beside it." />
          <Shot src={`${C}/exhibition-room.jpg`} w={1280} h={960} alt="The exhibition room with the lit tank and the four-panel video wall." />
        </div>
      </div>

        <CsStory steps={[
          {
            tab: "The problem", heading: "Type, send, done.",
            media: <Shot src={`${C}/digital-interface.png`} w={1080} h={1080} alt="The project website, “Invisible Impact. Visible Change.”, with figures for daily queries and gallons of water." />,
            body: <>
              <p>You type a question, hit send, and get an answer in seconds. It feels effortless. Almost cost-free.</p>
              <p>But behind that simple interaction, data centres are consuming electricity and water to power every response.</p>
              <p>You never see the infrastructure, the resources it uses, or the environmental impact it leaves behind.</p>
              <p className="es-ask">And knowing the numbers wasn’t enough to make people care.</p>
            </>,
          },
          {
            tab: "Research", heading: "Every prompt leaves a footprint.",
            media: <Shot src="/img/invisible-impacts/pitch/research.webp" w={836} h={941} alt="Research numbers: 15 interviews, 42 survey responses, 3 concept directions, 2 usability-testing rounds." />,
            body: <>
                <p>AI feels instantaneous. But behind every response are data centres consuming electricity and water to keep it running.</p>
                <p>Most of this environmental cost remains invisible to the people using it.</p>
                <p className="es-ask">So how do you make the invisible impossible to ignore?</p>
                <p>We began by listening to people through 15 interviews and 42 survey responses.</p>
            </>,
          },
          {
            tab: "The idea", heading: "Three ideas. One tank.",
            media: <Shot src={`${C}/team-build.jpg`} w={4160} h={3120} alt="Two teammates assembling the reservoir and lowering the pump into the water." cap="Assembling the reservoir and seating the pump." />,
            body: <>
              <p>Instead of telling people about the environmental cost of AI, we wanted to make it tangible.</p>
              <p>Research helped us understand how people interact with AI and what they don’t see behind each prompt.</p>
              <p>We explored three concepts and developed one into a physical-digital installation that brings those hidden impacts into view.</p>
            </>,
          },
          {
            tab: "The idea", heading: "Test before the doors open.",
            media: <Shot src={`${C}/team-testing.jpg`} w={1536} h={2048} alt="The team beside the finished installation: tank, monitor and poster." cap="Assembled and running." />,
            body: <>
              <p>We put the installation through two rounds of usability testing before the exhibition.</p>
              <p>With only a few seconds to capture someone’s attention, the experience had to communicate its purpose without instructions or explanation.</p>
              <p>Every round helped us remove friction and make the interaction clearer.</p>
            </>,
          },
          {
            tab: "The solution", heading: "You type. The water moves.",
            media: <Shot src={`${C}/pump-bucket.jpg`} w={1536} h={2048} alt="The submersible pump in a bucket of water." />,
            body: <>
              <p>Every prompt triggers a physical response.</p>
              <p>As you interact with the AI, a pump moves water through the installation, turning an otherwise invisible resource cost into something you can see happening in real time.</p>
              <p>Your interaction becomes part of the experience.</p>
            </>,
          },
          {
            tab: "The solution", heading: "Under the table",
            media: <Shot src={`${C}/arduino-wiring.jpg`} w={3024} h={4032} alt="The Arduino board wired to a relay module on the pump’s power line." />,
            body: <>
              <p>Behind the installation, an Arduino and relay controlled the water pump, switching it on with each interaction. Meanwhile, an on-screen counter tracked the estimated environmental cost in real time.</p>
              <p>The physical and digital elements worked together to connect each prompt to its resource footprint.</p>
            </>,
          },
          {
            tab: "The solution", heading: "Beyond the installation",
            media: <Shot src={`${C}/video-wall.jpg`} w={960} h={1280} alt="The four-panel video wall with the title card and a QR code." />,
            body: <>
              <p>The experience didn’t end at the tank. A video wall, project website, and QR code gave visitors a way to explore the story further.</p>
              <p>Printed brochures, bookmarks, and hand fans carried the message beyond the exhibition space.</p>
            </>,
          },
          {
            tab: "The outcome", heading: "Did it change how people think?",
            media: <Shot src="/img/invisible-impacts/pitch/results.webp" w={1187} h={1325} alt="Results: 85% greater awareness, 73% intend to use AI more mindfully, 30% more informed decisions, 6M+ social views." />,
            body: <>
              <p>Visitors shared that the installation made them think differently about the environmental impact of AI.</p>
              <p>We captured their reactions through exit surveys, giving us an initial look at how a physical experience could make an invisible issue more tangible.</p>
              <p><em>Based on self-reported exit-survey responses.</em></p>
            </>,
          },
          {
            tab: "The outcome", heading: "From the showcase to a wider audience",
            media: <Shot src={`${C}/team-showcase.jpg`} w={1280} h={960} alt="The team beside the installation at the DePaul Summer Showcase." cap="Summer Showcase, 2025." />,
            body: <>
              <p>The project received the DePaul Summer Impact Grant 2025 and was selected as a featured installation at the DePaul Summer Showcase.</p>
              <p>It later appeared at Chicago Tech Week and received coverage from the university.</p>
              <p>A TikTok video featuring visitors interacting with the installation reached over 6 million views, extending the project’s reach well beyond the exhibition.</p>
              <p>That visibility was encouraging. Measuring whether it translated into lasting awareness or changes in behaviour is a question I’d explore next.</p>
              <p><a className="es-link" href="https://www.instagram.com/p/DRPxSFpCGdu/" target="_blank" rel="noopener noreferrer">See the post from DePaul’s Jarvis College of Computing and Digital Media ↗</a></p>
            </>,
          },
          {
            tab: "The outcome", heading: "What stayed with me",
            media: <Shot src={`${C}/marketing-materials.jpg`} w={1280} h={496} alt="Printed brochures, bookmarks and hand fans in the Cost of a Click pattern." cap="Take-aways designed to travel home." />,
            body: <>
              <p>People can scroll past a statistic without giving it much thought. But watching water move in response to something as ordinary as an AI prompt makes the impact harder to ignore.</p>
              <p>This project reinforced something important in my approach to design: sometimes, the best way to communicate a complex problem isn’t to explain it better, but to let people experience it.</p>
            </>,
          },
        ]} />
        <CsWide><Clip v={{ src: `${C}/tiktok-viral.mp4`, poster: `${C}/tiktok-poster.jpg`, w: 506, h: 900, alt: "TikTok footage of visitors interacting with the installation", cap: "The footage that reached 6M+ views." }} /></CsWide>
    </CsShell>
  );
}
