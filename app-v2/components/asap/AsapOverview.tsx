import { overview as o } from "./content";

/** Project snapshot: what it is, my role, team, duration, status. */
export default function AsapOverview() {
  return (
    <section id="overview" className="ap-overview" aria-labelledby="ap-ov-h">
      <div className="ap-wrap ap-ov-grid">
        <div>
          <p className="ap-kicker" id="ap-ov-h">Project overview</p>
          <p className="ap-ov-intro">{o.intro}</p>
          <h2 className="ap-mini">My contributions</h2>
          <ul className="ap-contrib">
            {o.contributions.map((c) => (<li key={c}>{c}</li>))}
          </ul>
        </div>
        <dl className="ap-meta">
          <div className="ap-meta-role">
            <dt>My role</dt>
            <dd>{o.role}</dd>
          </div>
          <div>
            <dt>Team · 4-person cross-functional</dt>
            <dd>
              <ul className="ap-team">
                {o.team.map((t) => (
                  <li key={t.r} className={t.me ? "is-me" : ""}>
                    <span className="ap-pill" aria-hidden="true" />
                    {t.r}{t.me ? <span className="ap-me"> · my role</span> : null}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
          <div><dt>Duration</dt><dd>{o.duration}</dd></div>
          <div><dt>Affiliation</dt><dd>{o.affiliation}</dd></div>
          <div className="ap-meta-status"><dt>Project status</dt><dd>{o.status}</dd></div>
        </dl>
      </div>
    </section>
  );
}
