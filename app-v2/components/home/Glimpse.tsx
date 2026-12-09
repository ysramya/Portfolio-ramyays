import Image from "next/image";
import Link from "next/link";
import { projects } from "@/lib/projects";
import { menus } from "./stopMenus";

/**
 * A small glimpse of what's behind a stop on the homepage journey map: a torn
 * paper note pinned beside the sign while it's hovered or focused. Sized to
 * the map (container units, see .gl-* in globals.css) so it always stays on it.
 * Rendered on the server; showing and hiding is CSS only.
 */

const THUMB: Record<string, string> = { mainstreet: "/img/mainstreet/dashboard.jpg" };

export default function Glimpse({ id }: { id: string }) {
  if (id === "work") {
    return (
      <div className="gl-paper">
        <p className="gl-hand">Selected work</p>
        <ol className="gl-list">
          {projects.map((p) => (
            <li key={p.slug}>
              <Link href={`/projects/${p.slug}`} className="gl-row" tabIndex={-1}>
                <span className="gl-thumb">
                  <Image src={THUMB[p.slug] ?? p.image} alt="" fill sizes="56px" className="object-cover" />
                </span>
                <span className="gl-row-t">{p.title}</span>
                <span className="gl-go" aria-hidden="true">→</span>
              </Link>
            </li>
          ))}
        </ol>
      </div>
    );
  }

  if (id === "about") {
    const pr = menus.about.profile!;
    return (
      <div className="gl-paper gl-about">
        <span className="gl-photo">
          <Image src={pr.src} width={pr.w} height={pr.h} alt="" sizes="80px" />
        </span>
        <span className="min-w-0">
          <span className="gl-hand block">Hi, I&rsquo;m Ramya</span>
          <span className="gl-text">UX and Product Designer across enterprise, SaaS and AI products, turning complex problems into clear, usable ones.</span>
        </span>
      </div>
    );
  }

  if (id === "playground") {
    const photos = menus.beyond.photos ?? [];
    return (
      <div className="gl-paper">
        <p className="gl-hand gl-center">Beyond the screen</p>
        <ul className="gl-snaps">
          {photos.map((ph, k) => (
            <li key={ph.label} style={{ ["--r" as string]: `${[-4, 3, -2.5, 3.5][k % 4]}deg` }}>
              <Link href={ph.href} className="gl-snap" tabIndex={-1}>
                <Image src={ph.src} width={560} height={560} alt="" sizes="90px" />
                <span>{ph.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    );
  }

  if (id === "next") {
    const rows = [
      { t: "What I’m looking for", href: "/#contact", ext: false },
      { t: "Résumé (PDF)", href: "/resume.pdf", ext: true },
      { t: "LinkedIn", href: "https://www.linkedin.com/in/ramyays", ext: true },
    ];
    return (
      <div className="gl-paper">
        <p className="gl-hand">Let&rsquo;s talk</p>
        <ul className="gl-list">
          {rows.map((r) => (
            <li key={r.t}>
              <a href={r.href} target={r.ext ? "_blank" : undefined} rel={r.ext ? "noopener" : undefined} className="gl-row gl-row-plain" tabIndex={-1}>
                <span className="gl-row-t">{r.t}</span>
                <span className="gl-go" aria-hidden="true">{r.ext ? "↗" : "→"}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    );
  }

  return null;
}
