import type { Metadata } from "next";
import Link from "next/link";
import { getGalleryImages } from "@/lib/gallery";
import NightPage from "@/components/home/NightPage";
import DeepBand from "@/components/ds/DeepBand";
import BeyondReel from "@/components/beyond-the-screen/BeyondReel";

export const metadata: Metadata = {
  title: "Interiors | Ramya Yerramilli",
  description:
    "Residential and commercial interiors I designed over six years as an interior designer in Hyderabad, India, from spatial planning to materials and execution.",
};

/**
 * Interiors: the spaces I designed before moving into product design, as its
 * own page. Photos come from public/img/beyond-the-screen/interiors (add or
 * remove files there and redeploy). Shown in the same curved, draggable deck
 * as Beyond the Screen, with the full grid one click away.
 */
export default function InteriorsPage() {
  const images = getGalleryImages("interiors");

  return (
    <NightPage>
      <DeepBand>
        <div className="wrap" style={{ paddingTop: "calc(var(--nav-h) + 40px)", paddingBottom: 28 }}>
          <p className="eyebrow eyebrow-rule">Interior design · 2018 – 2024</p>
          <h1 className="mt-5">Interiors</h1>
          <p className="lead mt-5" style={{ maxWidth: "44em" }}>
            Before product design, I spent six years designing residential and commercial interiors in Hyderabad, India,
            from spatial planning to materials and execution. For me, a space is as much about how it feels as how it looks,
            and that habit of designing for how people live and move carries straight into my product work.
          </p>
        </div>
      </DeepBand>

      <BeyondReel
        id="projects"
        n="01"
        eyebrow="Selected spaces"
        title="Spaces I’ve designed"
        description="Bedrooms, living rooms, kitchens and dining spaces. Drag sideways to browse, or open any photo full size."
        images={images}
        empty="Interior projects coming soon."
      />

      <div className="wrap flex flex-wrap justify-center gap-3 pb-[clamp(40px,6vw,80px)]">
        <Link href="/beyond-the-screen" className="btn btn-outline">
          More beyond the screen <span aria-hidden="true">&#8594;</span>
        </Link>
        <Link href="/about" className="btn btn-outline">
          About me <span aria-hidden="true">&#8594;</span>
        </Link>
      </div>
    </NightPage>
  );
}
