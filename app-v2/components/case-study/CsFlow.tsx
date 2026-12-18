import type { ReactNode } from "react";

/**
 * The case-study page as one calm vertical read: no pinned scenes, no tab rail.
 * Final design first, a short problem, the decisions that led to it, why it is
 * the right answer, then the outcome. Plain server components, normal scrolling.
 */

/** A section: small gold label, a headline, an optional lead paragraph. */
export function FlowSection({ label, title, lead, children }: { label: string; title: ReactNode; lead?: ReactNode; children?: ReactNode }) {
  return (
    <section className="fl-sec">
      <p className="fl-label">{label}</p>
      <h2 className="fl-title">{title}</h2>
      {lead && <div className="fl-lead">{lead}</div>}
      {children}
    </section>
  );
}

/** The finished design, shown large. */
export function FlowFinal({ children, caption }: { children: ReactNode; caption?: ReactNode }) {
  return (
    <div className="fl-final">
      {children}
      {caption && <p className="fl-cap">{caption}</p>}
    </div>
  );
}

/** One design decision: the picture, what was decided, and why it was the right call. */
export function FlowDecision({ n, media, title, children, why, reverse }: { n: number; media: ReactNode; title: string; children: ReactNode; why: ReactNode; reverse?: boolean }) {
  return (
    <article className={`fl-row${reverse ? " fl-rev" : ""}`}>
      <div className="fl-media">{media}</div>
      <div className="fl-text">
        <p className="fl-n">Decision {String(n).padStart(2, "0")}</p>
        <h3>{title}</h3>
        {children}
        <p className="fl-why"><b>Why it works.</b> {why}</p>
      </div>
    </article>
  );
}

/** The reasons the final design is the best answer, side by side. */
export function FlowReasons({ items }: { items: { title: string; body: ReactNode }[] }) {
  return (
    <ol className="fl-reasons">
      {items.map((r) => (
        <li key={r.title}>
          <h3>{r.title}</h3>
          <p>{r.body}</p>
        </li>
      ))}
    </ol>
  );
}

/** Two or three pictures in a row. */
export function FlowPair({ children }: { children: ReactNode }) {
  return <div className="fl-pair">{children}</div>;
}
