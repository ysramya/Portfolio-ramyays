import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import StarField from "@/components/home/StarField";
import { lato } from "@/components/case-study/lato";
import ZoomShots from "./ZoomShots";
import { projects } from "@/lib/projects";

/** A real screen or photo, shown whole, click to zoom. */
export function Shot({ src, w, h, alt, cap }: { src: string; w: number; h: number; alt: string; cap?: ReactNode }) {
  return (
    <figure className="es-fig" style={{ "--src": `url("${src}")` } as CSSProperties}>
      <Image src={src} width={w} height={h} alt={alt} quality={90} sizes="(max-width: 860px) 94vw, 640px" className="cs-shot es-img" unoptimized={src.endsWith(".gif")} />
      {cap && <figcaption>{cap}</figcaption>}
    </figure>
  );
}

/** Night sky, framed column, closing words and the previous/next project links. */
export default function CsShell({ slug, end, actions, children }: { slug: string; end: string[]; actions?: ReactNode; children: ReactNode }) {
  const i = projects.findIndex((p) => p.slug === slug);
  const prev = projects[(i - 1 + projects.length) % projects.length];
  const next = projects[(i + 1) % projects.length];

  return (
    <div className={`night theme-deep es ${lato.variable}`} data-nav="dark">
      <StarField accent="217,180,90" />
      <ZoomShots />
      <div className="es-col">
        {children}
        <div className="es-end">
          {end.map((t) => <p key={t}>{t}</p>)}
          <p className="es-ctas">
            {actions}
            <Link href="/case-studies" className="es-btn es-btn-ghost">All case studies</Link>
          </p>
        </div>
        <nav aria-label="Project navigation" className="es-pn">
          <Link href={`/projects/${prev.slug}`}><span aria-hidden="true">←&nbsp;</span>{prev.title}</Link>
          <Link href={`/projects/${next.slug}`}>{next.title}<span aria-hidden="true">&nbsp;→</span></Link>
        </nav>
      </div>
    </div>
  );
}

/** A typeset panel for steps that have no picture of their own. */
export function Panel({ label, items }: { label: string; items: string[] }) {
  return (
    <div className="es-panel">
      <p>{label}</p>
      <ol>{items.map((t) => <li key={t}>{t}</li>)}</ol>
    </div>
  );
}
