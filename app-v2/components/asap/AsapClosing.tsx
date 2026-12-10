import { PROTOTYPE_URL } from "./content";

export default function AsapClosing() {
  return (
    <section className="ap-closing" aria-labelledby="ap-close-h">
      <div className="ap-wrap">
        <span className="ap-bars" aria-hidden="true"><i /><i /><i /></span>
        <h2 id="ap-close-h">Make the next step easier to see.</h2>
        <p>ASAP explores how AI can help people move from uncertainty to action, while building the confidence and capability to manage unfamiliar work independently.</p>
        <a className="ap-btn" href={PROTOTYPE_URL} target="_blank" rel="noopener noreferrer">Explore the prototype</a>
      </div>
    </section>
  );
}
