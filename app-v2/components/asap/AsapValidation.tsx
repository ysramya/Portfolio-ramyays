import Image from "next/image";
import { quotes, phone, evidence, heard, changed } from "./content";

/** Speech-bubble callouts joined by a line to the screen they are about. */
export default function AsapValidation() {
  return (
    <>
      <ol className="ap-quotes">
        {quotes.map((q, i) => {
          const s = phone(q.shot);
          return (
            <li key={i} className={`ap-q ${i % 2 ? "ap-q-low" : ""}`}>
              <figure className="ap-bubble">
                <blockquote>{q.q}</blockquote>
                <figcaption><b>{q.by}</b> · {q.role}</figcaption>
              </figure>
              <span className="ap-line" aria-hidden="true" />
              <Image src={s.src} width={s.w} height={s.h} alt={`${q.alt} that this feedback refers to`} sizes="(max-width: 700px) 60vw, 200px" loading="lazy" />
              <p className="ap-q-note">{q.note}</p>
            </li>
          );
        })}
      </ol>
      <div className="ap-evidence">
        {evidence.map((e) => (
          <div key={e.k}>
            <p className="ap-ev-k">{e.k} <b>{e.v}</b></p>
            <p>{e.d}</p>
          </div>
        ))}
        <div className="ap-ev-turn">
          <p className="ap-ev-k">What it changed</p>
          <ul>{heard.map((h) => (<li key={h}>{h}</li>))}</ul>
          <p className="ap-ev-ref">Refined: {changed.join(", ")}.</p>
        </div>
      </div>
      <p className="ap-fine">Formative usability testing, moderated, with realistic scenarios, think-aloud observation, a post-test debrief and 1–5 ease-of-use ratings. It shaped the design; it is not market validation.</p>
    </>
  );
}
