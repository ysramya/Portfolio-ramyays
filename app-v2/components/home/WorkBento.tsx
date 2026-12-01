import Image from "next/image";
import Link from "next/link";
import LoopVideo from "@/components/LoopVideo";
import WorkGlow from "./WorkGlow";
import { projects, type Project } from "@/lib/projects";

/**
 * The homepage Work section: a bento of glass cards, one per case study.
 *
 * Story, in the order a hiring manager reads it: a heading that says what the
 * work has in common, then PM Dashboard as the first and largest card (it has
 * the clearest business result), then the AI and research projects, then a
 * short-on-time card with the résumé. Every card shows the same things in the
 * same places: picture, kind of product, title, one result.
 *
 * Motion (CSS only, see .wk-* in globals.css): cards rise in as a staggered
 * group, a soft light follows the pointer across the grid, pictures ease up on
 * hover and the arrow turns. All of it stops under reduced motion.
 */

const bySlug = (slug: string) => projects.find((p) => p.slug === slug) as Project;

function Card({ p, n, className, label }: { p: Project; n: number; className: string; label?: string }) {
  return (
    <article className={`wk-card cs-glass ${className}`} style={{ ["--n" as string]: n }}>
      <div className="wk-media">
        {p.video ? (
          <LoopVideo src={p.video} poster={p.image} label={`${p.title} preview`} className="wk-img" />
        ) : (
          <Image src={p.image} alt="" fill sizes="(max-width: 900px) 92vw, 560px" className="wk-img" />
        )}
      </div>
      <div className="wk-body">
        <p className="wk-kicker">
          <span>{String(n).padStart(2, "0")}</span>
          {label && <em>{label}</em>}
          <span className="wk-type">{p.productType}</span>
        </p>
        <h3 className="wk-title">
          <Link href={`/projects/${p.slug}`} className="wk-link">
            {p.title}
            <span className="wk-arrow" aria-hidden="true">
              &#8599;
            </span>
          </Link>
        </h3>
        <p className="wk-desc">{p.description}</p>
        <p className="wk-stat">
          <b>{p.impact.stat}</b>
          <span>{p.impact.label}</span>
        </p>
      </div>
    </article>
  );
}

const THREAD = ["Enterprise UX", "AI products", "Research", "VR", "Installations"];

export default function WorkBento() {
  return (
    <section id="case-studies" className="wk wrap" aria-labelledby="work-h" style={{ scrollMarginTop: "var(--nav-h)" }}>
      <WorkGlow>
        <div className="wk-grid" data-reveal-group>
          <div className="wk-intro cs-glass">
            <p className="eyebrow eyebrow-rule">Selected work</p>
            <h2 id="work-h" className="wk-h">
              Five projects, one thread.
            </h2>
            <p className="wk-lead">
              Each one starts with a messy, real problem and ends with something people could use. Start with the first. It has
              the clearest business result.
            </p>
            <ul className="wk-tags" aria-label="Kinds of work">
              {THREAD.map((t, i) => (
                <li key={t} style={{ ["--t" as string]: i }}>
                  {t}
                </li>
              ))}
            </ul>
            <Link href="/case-studies" className="btn btn-outline wk-all">
              All case studies <span aria-hidden="true">&#8594;</span>
            </Link>
          </div>

          <Card p={bySlug("mainstreet")} n={1} label="Start here" className="wk-a" />
          <Card p={bySlug("asap")} n={2} className="wk-b" />
          <Card p={bySlug("raahi")} n={3} className="wk-c" />
          <Card p={bySlug("wellnut")} n={4} className="wk-d" />
          <Card p={bySlug("invisible-impacts")} n={5} className="wk-e" />

          <div className="wk-more cs-glass">
            <p className="eyebrow">Short on time?</p>
            <p className="wk-more-t">Read the résumé, or just say hello.</p>
            <div className="wk-more-b">
              <a href="/resume.pdf" target="_blank" rel="noopener" className="btn">
                Résumé <span aria-hidden="true">&#8599;</span>
              </a>
              <a href="mailto:ys.ramya@gmail.com" className="btn btn-outline">
                Email me
              </a>
            </div>
          </div>
        </div>
      </WorkGlow>
    </section>
  );
}
