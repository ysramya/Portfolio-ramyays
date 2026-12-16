"use client";

import { useState } from "react";
import Image from "next/image";
import type { GalleryImage } from "@/lib/gallery";
import Lightbox from "./Lightbox";

export type InteriorProject = {
  title: string;
  type: string;
  location: string;
  budget: string;
  description: string;
  images: GalleryImage[];
};

/** One section per home or showroom: what it was, where, the budget, and only its own photos. */
export default function InteriorProjects({ projects }: { projects: InteriorProject[] }) {
  const [open, setOpen] = useState<{ p: number; i: number } | null>(null);

  return (
    <div className="wrap pb-[clamp(24px,4vw,48px)]">
      {projects.map((p, n) => (
        <section key={p.title} aria-labelledby={`interior-${n}`} className="border-t border-[var(--color-border)] py-[clamp(36px,5vw,64px)]">
          <h2 id={`interior-${n}`}>{p.title}</h2>
          <dl className="mt-4 flex flex-wrap gap-x-10 gap-y-3 text-sm">
            {[["Project", p.type], ["Location", p.location], ["Interiors budget", p.budget]].map(([k, v]) => (
              <div key={k}>
                <dt className="text-[var(--color-ink-faint)]">{k}</dt>
                <dd className="mt-1">{v}</dd>
              </div>
            ))}
          </dl>
          <p className="lead mt-4" style={{ maxWidth: "44em" }}>{p.description}</p>
          <div className={`mt-8 gap-4 columns-1 sm:columns-2 ${p.images.length === 2 ? "" : "lg:columns-3"}`}>
            {p.images.map((img, i) => (
              <button
                key={img.src}
                type="button"
                onClick={() => setOpen({ p: n, i })}
                className="relative mb-4 block w-full cursor-zoom-in overflow-hidden rounded-2xl break-inside-avoid"
                aria-label={`View larger: ${img.alt}`}
                aria-haspopup="dialog"
              >
                <Image src={img.src} alt={img.alt} width={1200} height={900} sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="h-auto w-full" />
              </button>
            ))}
          </div>
        </section>
      ))}

      {open && (
        <Lightbox
          images={projects[open.p].images}
          index={open.i}
          onClose={() => setOpen(null)}
          onNavigate={(i) => setOpen({ p: open.p, i })}
        />
      )}
    </div>
  );
}
