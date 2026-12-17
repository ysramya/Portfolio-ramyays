import DeepBand from "@/components/ds/DeepBand";
import StarField from "@/components/home/StarField";
import HeroDots from "@/components/home/HeroDots";
import HomeHero from "@/components/home/HomeHero";
import WorkGrid from "@/components/home/WorkGrid";
import { getInteriorProjects } from "@/lib/interiors";
import CampScene from "@/components/home/CampScene";

/**
 * Homepage — deep-green opening, ivory body with numbered sections,
 * deep-green close: the same shape as every case study.
 */



export default function Home() {
  return (
    <div className="night theme-deep" data-nav="dark">
      <StarField />
      <HeroDots />
      <HomeHero />
      <WorkGrid interiors={getInteriorProjects()} />

      {/* ── Closing ──────────────────────────────────────────────── */}
      <DeepBand id="contact">
        <div className="wrap flex flex-col items-center gap-6 py-[clamp(44px,5vw,72px)] text-center">
          <h2 style={{ fontSize: "clamp(34px, 4vw, 54px)", lineHeight: 1.08, maxWidth: "16em" }}>Let&rsquo;s build something amazing together.</h2>
          <p className="lead" style={{ maxWidth: "34em" }}>
            Have a product to shape, a problem worth solving, or a role in mind? I&rsquo;d love to hear about it. Email me at{" "}
            <a href="mailto:ys.ramya@gmail.com" className="underline underline-offset-4">ys.ramya@gmail.com</a>
            , or find me on LinkedIn.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <a href="mailto:ys.ramya@gmail.com" className="btn">
              Email me <span aria-hidden>&#8594;</span>
            </a>
            <a href="https://www.linkedin.com/in/ramyays" target="_blank" rel="noopener" className="btn btn-outline">
              LinkedIn <span aria-hidden>&#8599;</span>
            </a>
            <a href="/resume.pdf" target="_blank" rel="noopener" className="btn btn-outline">
              Resume <span aria-hidden>&#8599;</span>
            </a>
          </div>
        </div>
      </DeepBand>

      <CampScene />
    </div>
  );
}
