import DeepBand from "@/components/ds/DeepBand";
import StarField from "@/components/home/StarField";
import NightHero from "@/components/home/NightHero";
import WorkFan from "@/components/home/WorkFan";
import TentScene from "@/components/home/TentScene";

/**
 * Homepage — deep-green opening, ivory body with numbered sections,
 * deep-green close: the same shape as every case study.
 */



export default function Home() {
  return (
    <div className="night theme-deep" data-nav="dark">
      <StarField />
      <NightHero />
      <WorkFan />


      {/* ── Closing ──────────────────────────────────────────────── */}
      <DeepBand id="contact">
        <div className="wrap flex flex-col items-center gap-6 py-[clamp(44px,5vw,72px)] text-center">
          <h2 style={{ fontSize: "clamp(34px, 4vw, 54px)", lineHeight: 1.08 }}>Let&rsquo;s talk.</h2>
          <p className="lead" style={{ maxWidth: "30em" }}>
            Email me at{" "}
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

      <TentScene />
    </div>
  );
}
