import { projects } from "./projects";

/**
 * Pictures the assistant may show. The model never makes up an image: it can
 * only name one of these ids, written as [[show:id]] at the end of a reply, and
 * the chat window swaps that tag for the matching card. Anything else is dropped.
 */
export type ShowCard = { id: string; label: string; src: string; href: string; alt: string };

export const SHOW_CARDS: ShowCard[] = [
  ...projects.map((p) => ({
    id: p.slug,
    label: p.title,
    src: p.image,
    href: `/projects/${p.slug}`,
    alt: `${p.title} case study preview`,
  })),
  {
    id: "about",
    label: "About Ramya",
    src: "/img/about/ramya-golden-gate-sunset.webp",
    href: "/about",
    alt: "Portrait of Ramya at sunset",
  },
];

const TAG = /\[\[\s*show:\s*([a-z-]+)\s*\]\]/gi;

/** Splits a reply into readable text and the picture cards it asked for (max 2). */
export function parseReply(raw: string): { text: string; cards: ShowCard[] } {
  const cards: ShowCard[] = [];
  const text = raw
    .replace(TAG, (_, id: string) => {
      const c = SHOW_CARDS.find((x) => x.id === id.toLowerCase());
      if (c && !cards.includes(c) && cards.length < 2) cards.push(c);
      return "";
    })
    .replace(/\*\*(.+?)\*\*/g, "$1")
    .replace(/^\s*[*-]\s+/gm, "• ")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
  return { text, cards };
}

/** Plain text for the voice: no links, tags or symbols read aloud. */
export function speakable(text: string): string {
  return text
    .replace(/https?:\/\/\S+|(?:ramyays\.com|linkedin\.com\/in)\/\S*/g, "the link on screen")
    .replace(/[\w.+-]+@[\w-]+(?:\.[\w-]+)+/g, "her email, shown on screen")
    .replace(/[•*_#]/g, "")
    .trim();
}
