import Image from "next/image";
import { principles, walkthrough, recoveryPrompts } from "./content";

/** Principles, then the real product as a connected five-step walkthrough. */
export default function AsapSolution() {
  return (
    <>
      <ol className="ap-principles">
        {principles.map((p) => (
          <li key={p.n}>
            <span className="ap-pnum">{p.n}</span>
            <h3>{p.t}</h3>
            <p>{p.d}</p>
          </li>
        ))}
      </ol>

      <ol className="ap-walk" aria-label="Product walkthrough">
        {walkthrough.map((s, i) => (
          <li key={s.n} className={`ap-step ${i % 2 ? "ap-step-r" : ""}`}>
            <div className="ap-step-copy">
              <span className="ap-snum">{s.n}</span>
              <h3>{s.t}</h3>
              <p>{s.d}</p>
              <p className="ap-tag"><span className="ap-pill ap-pill-amber" aria-hidden="true" />Shows: {s.principle}</p>
            </div>
            <div className={`ap-step-shots ${s.shots.length > 1 ? "is-pair" : ""}`}>
              {s.shots.map((sh) => (
                <Image key={sh.src} src={sh.src} width={sh.w} height={sh.h} alt={sh.alt} sizes="(max-width: 700px) 46vw, 270px" loading="lazy" />
              ))}
              {s.recovery ? (
                <div className="ap-chat" role="img" aria-label="The coach’s recovery prompts, as mapped in the team’s flow">
                  {recoveryPrompts.map((p, k) => (
                    <p key={p} style={{ marginLeft: `${(k % 2) * 28}px` }}>{p}</p>
                  ))}
                  <small>Prompts from the team’s “If user gets stuck” flow</small>
                </div>
              ) : null}
            </div>
          </li>
        ))}
      </ol>
    </>
  );
}
