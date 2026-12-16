import type { Metadata } from "next";
import Link from "next/link";
import { getGalleryImages } from "@/lib/gallery";
import NightPage from "@/components/home/NightPage";
import DeepBand from "@/components/ds/DeepBand";
import InteriorProjects from "@/components/beyond-the-screen/InteriorProjects";

export const metadata: Metadata = {
  title: "Interiors | Ramya Yerramilli",
  description:
    "Residential and commercial interiors I designed over six years as an interior designer in Hyderabad, India, from spatial planning to materials and execution.",
};

/* Photos are numbered by their place in the sorted folder, starting at 1.
   Budgets were given in rupees; dollar figures assume about ₹92 to $1. */
const PROJECTS = [
  {
    title: "3 BHK apartment", type: "Residential apartment", location: "Hyderabad, India",
    budget: "About $16,000 (₹15 lakh)", photos: [1, 2, 3],
    description: "A kitchen in white and dark wood, and wardrobes that keep storage quiet, with angled wood inlays as the accent.",
  },
  {
    title: "2 BHK apartment in Madhapur", type: "2 BHK apartment", location: "Madhapur, Hyderabad, India",
    budget: "About $16,000 (₹15 lakh)", photos: [4, 5, 6, 9, 10],
    description: "Colour carries this home: a deep blue kitchen with warm wood, a marble-finish TV wall, and a bedroom in green and peach.",
  },
  {
    title: "Duplex house", type: "Independent duplex house", location: "Hyderabad, India",
    budget: "About $27,000 (₹25 lakh)", photos: [7, 8],
    description: "Two bedroom designs built around warm lighting, a panelled headboard wall and full-height wardrobes.",
  },
  {
    title: "4 BHK high-rise residence", type: "4 BHK high-rise apartment", location: "Hyderabad, India",
    budget: "About $326,000 (₹3 crore)", photos: [11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25],
    description: "A full home: formal and family living rooms, dining, a navy kitchen with an island, bedrooms including a children’s room, and a foyer with patterned stone floors.",
  },
  {
    title: "4 BHK high-rise penthouse", type: "4 BHK penthouse", location: "Hyderabad, India",
    budget: "About $543,000 (₹5 crore)", photos: [26, 27, 28, 29, 30, 31, 32],
    description: "Statement pieces throughout: a sculptural entry wall, black and white stone floors, branching chandeliers and a long marble dining table.",
  },
  {
    title: "Furniture and artifacts showroom", type: "Commercial showroom design", location: "Hyderabad, India",
    budget: "About $27,000 (₹25 lakh)", photos: [33, 34, 35, 36],
    description: "A showroom arranged in vignettes, so lighting, carved furniture, textiles and artifacts can be seen the way they might sit at home.",
  },
];

/**
 * Interiors: the spaces I designed before moving into product design, as its
 * own page. Photos come from public/img/beyond-the-screen/interiors (add or
 * remove files there and redeploy). Grouped by project; if you add or rename a
 * file, update the photo numbers in PROJECTS.
 */
export default function InteriorsPage() {
  const images = getGalleryImages("interiors");
  const projects = PROJECTS.map(({ photos, ...p }) => ({
    ...p,
    images: photos
      .map((n, i) => images[n - 1] && { ...images[n - 1], alt: `${p.title}, photo ${i + 1}` })
      .filter((img) => !!img),
  }));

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

      <InteriorProjects projects={projects} />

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
