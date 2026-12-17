"use client";

import { useState } from "react";
import Image from "next/image";
import type { GalleryImage } from "@/lib/gallery";
import Lightbox from "./Lightbox";

export type InteriorProject = {
  slug: string;
  title: string;
  type: string;
  location: string;
  budget: string;
  description: string;
  images: GalleryImage[];
};

/** One project's photos; each opens larger. */
export default function InteriorGallery({ images }: { images: GalleryImage[] }) {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <>
      <div className={`gap-4 columns-1 sm:columns-2 ${images.length === 2 ? "" : "lg:columns-3"}`}>
        {images.map((img, i) => (
          <button
            key={img.src}
            type="button"
            onClick={() => setOpen(i)}
            className="relative mb-4 block w-full cursor-zoom-in overflow-hidden rounded-2xl break-inside-avoid"
            aria-label={`View larger: ${img.alt}`}
            aria-haspopup="dialog"
          >
            <Image src={img.src} alt={img.alt} width={1200} height={900} sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="h-auto w-full" />
          </button>
        ))}
      </div>
      {open !== null && <Lightbox images={images} index={open} onClose={() => setOpen(null)} onNavigate={setOpen} />}
    </>
  );
}
