"use client";

import { useEffect, useCallback, useRef } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import type { GalleryImage } from "@/lib/gallery";

export default function Lightbox({
  images,
  index,
  onClose,
  onNavigate,
}: {
  images: GalleryImage[];
  index: number;
  onClose: () => void;
  onNavigate: (index: number) => void;
}) {
  const image = images[index];
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const goPrev = useCallback(() => onNavigate((index - 1 + images.length) % images.length), [index, images.length, onNavigate]);
  const goNext = useCallback(() => onNavigate((index + 1) % images.length), [index, images.length, onNavigate]);

  /* Focus moves into the viewer when it opens, stays inside while it is
     open, and goes back to the photo that opened it on close (WCAG 2.4.3). */
  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    return () => opener?.focus?.();
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "ArrowRight") goNext();
      if (e.key === "Tab") {
        const items = dialogRef.current?.querySelectorAll<HTMLElement>("button");
        if (!items || items.length === 0) return;
        const first = items[0];
        const last = items[items.length - 1];
        const active = document.activeElement;
        if (e.shiftKey && active === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && active === last) {
          e.preventDefault();
          first.focus();
        } else if (!dialogRef.current?.contains(active)) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose, goPrev, goNext]);

  if (!image) return null;

  /* Portalled to <body>: the page content sits inside `.page-enter`, whose
     entrance animation leaves it a containing block for `position: fixed`
     descendants even after it ends, which sized this viewer to the whole
     page and pushed the photo off-screen. */
  return createPortal(
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={image.alt}
      className="lightbox fixed inset-0 z-[200] flex items-center justify-center p-4 md:p-10"
      /* The same dark liquid glass as the rest of the site: a deep night tint
         over a blurred, saturated view of the page behind, with a soft gold
         glow at the top. Controls are light, so they read on the dark glass. */
      style={{
        background:
          "radial-gradient(70% 55% at 50% 0%, rgba(232,184,112,.14), transparent 70%), linear-gradient(180deg, rgba(8,14,24,.78), rgba(6,10,18,.88))",
        WebkitBackdropFilter: "blur(26px) saturate(150%)",
        backdropFilter: "blur(26px) saturate(150%)",
        color: "#f3efe6",
      }}
      onClick={onClose}
    >
      <button
        ref={closeRef}
        type="button"
        aria-label="Close"
        onClick={onClose}
        className="absolute top-5 right-5 md:top-8 md:right-8 flex items-center justify-center w-10 h-10 rounded-full text-[#f3efe6] bg-white/10 ring-1 ring-white/20 transition-colors hover:bg-white/20 cursor-pointer"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M6 6l12 12M18 6L6 18" /></svg>
      </button>

      <button
        type="button"
        aria-label="Previous image"
        onClick={(e) => { e.stopPropagation(); goPrev(); }}
        className="absolute left-2 md:left-6 top-1/2 -translate-y-1/2 flex items-center justify-center w-10 h-10 md:w-12 md:h-12 rounded-full text-[#f3efe6] bg-white/10 ring-1 ring-white/20 transition-colors hover:bg-white/20 cursor-pointer"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M15 6l-6 6 6 6" /></svg>
      </button>
      <button
        type="button"
        aria-label="Next image"
        onClick={(e) => { e.stopPropagation(); goNext(); }}
        className="absolute right-2 md:right-6 top-1/2 -translate-y-1/2 flex items-center justify-center w-10 h-10 md:w-12 md:h-12 rounded-full text-[#f3efe6] bg-white/10 ring-1 ring-white/20 transition-colors hover:bg-white/20 cursor-pointer"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M9 6l6 6-6 6" /></svg>
      </button>

      <div
        className="lightbox-figure relative w-full h-full max-w-[1200px] max-h-[85vh] rounded-2xl overflow-hidden shadow-[0_40px_90px_-30px_rgba(0,0,0,.9)] ring-1 ring-white/15"
        onClick={(e) => e.stopPropagation()}
      >
        <Image src={image.src} alt={image.alt} fill sizes="90vw" className="object-contain" priority />
      </div>

      <p className="absolute bottom-5 left-1/2 -translate-x-1/2 text-xs text-white/60 tracking-wide">
        {image.alt} of {images.length}
      </p>
    </div>,
    document.body,
  );
}
