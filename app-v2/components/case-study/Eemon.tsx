import type { ReactNode } from "react";
import CsTabs, { type Tab } from "./CsTabs";
import "./eemon.css";

/**
 * Case study template laid out like eemonroy.com's case studies, in this
 * site's night theme: eyebrow + big uppercase title beside the facts grid,
 * a full-width stage, a sticky section tab bar, then each section as a centred
 * statement over a two-column row (visual left, serif text right).
 */

export function CsHero({ eyebrow, title, tagline, summary, facts, long, children }: {
  long?: boolean;
  eyebrow: string; title: string; tagline?: string; summary: string;
  facts: [string, ReactNode][]; children?: ReactNode;
}) {
  return (
    <header className="es-hero">
      <div className="es-hero-title">
        <p className="es-eyebrow">{eyebrow}<span aria-hidden="true" /></p>
        <h1 className={long ? "es-long" : undefined}>{title}</h1>
        {tagline && <p className="es-tagline">{tagline}</p>}
      </div>
      <div className="es-hero-info">
        <p className="es-summary">{summary}</p>
        <dl className="es-facts">
          {facts.map(([k, v]) => (
            <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
          ))}
        </dl>
        {children}
      </div>
    </header>
  );
}

export { CsTabs, type Tab };

export function CsSection({ id, title, note, children }: { id: string; title: ReactNode; note?: ReactNode; children: ReactNode }) {
  return (
    <section id={id} className="es-sec">
      <div className="es-band">
        <h2>{title}</h2>
        {note && <p>{note}</p>}
      </div>
      {children}
    </section>
  );
}

/** Visual on the left (sticks while the text scrolls), words on the right. */
export function CsRow({ media, heading, children }: { media: ReactNode; heading?: string; children: ReactNode }) {
  return (
    <div className="es-row">
      <div className="es-media"><div className="es-stick">{media}</div></div>
      <div className="es-text">
        {heading && <h3>{heading}</h3>}
        {children}
      </div>
    </div>
  );
}

export function CsWide({ children }: { children: ReactNode }) {
  return <div className="es-wide">{children}</div>;
}
