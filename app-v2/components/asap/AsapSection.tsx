import type { ReactNode } from "react";

/** One of the six numbered sections. */
export default function AsapSection({ id, n, label, title, children, tone }: {
  id: string; n: string; label: string; title: string; children: ReactNode; tone?: "band";
}) {
  return (
    <section id={id} className={`ap-section${tone ? " ap-band" : ""}`} aria-labelledby={`${id}-h`}>
      <div className="ap-wrap">
        <p className="ap-num"><span aria-hidden="true" className="ap-pill ap-pill-amber" />{n} · {label}</p>
        <h2 id={`${id}-h`} className="ap-h2">{title}</h2>
        {children}
      </div>
    </section>
  );
}
