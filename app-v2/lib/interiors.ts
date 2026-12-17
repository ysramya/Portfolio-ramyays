import { getGalleryImages } from "@/lib/gallery";
import type { InteriorProject } from "@/components/beyond-the-screen/InteriorProjects";

/* Photos are numbered by their place in the sorted folder, starting at 1.
   Budgets were given in rupees; dollar figures assume about ₹92 to $1. */
const PROJECTS = [
  {
    slug: "3-bhk-apartment", title: "3 BHK apartment", type: "Residential apartment", location: "Hyderabad, India",
    budget: "About $16,000 (₹15 lakh)", photos: [1, 2, 3],
    description: "A kitchen in white and dark wood, and wardrobes that keep storage quiet, with angled wood inlays as the accent.",
  },
  {
    slug: "madhapur-2-bhk", title: "2 BHK apartment in Madhapur", type: "2 BHK apartment", location: "Madhapur, Hyderabad, India",
    budget: "About $16,000 (₹15 lakh)", photos: [4, 5, 6, 9, 10],
    description: "Colour carries this home: a deep blue kitchen with warm wood, a marble-finish TV wall, and a bedroom in green and peach.",
  },
  {
    slug: "duplex-house", title: "Duplex house", type: "Independent duplex house", location: "Hyderabad, India",
    budget: "About $27,000 (₹25 lakh)", photos: [7, 8],
    description: "Two bedroom designs built around warm lighting, a panelled headboard wall and full-height wardrobes.",
  },
  {
    slug: "high-rise-residence", title: "4 BHK high-rise residence", type: "4 BHK high-rise apartment", location: "Hyderabad, India",
    budget: "About $326,000 (₹3 crore)", photos: [11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25],
    description: "A full home: formal and family living rooms, dining, a navy kitchen with an island, bedrooms including a children’s room, and a foyer with patterned stone floors.",
  },
  {
    slug: "high-rise-penthouse", title: "4 BHK high-rise penthouse", type: "4 BHK penthouse", location: "Hyderabad, India",
    budget: "About $543,000 (₹5 crore)", photos: [26, 27, 28, 29, 30, 31, 32],
    description: "Statement pieces throughout: a sculptural entry wall, black and white stone floors, branching chandeliers and a long marble dining table.",
  },
  {
    slug: "furniture-showroom", title: "Furniture and artifacts showroom", type: "Commercial showroom design", location: "Hyderabad, India",
    budget: "About $27,000 (₹25 lakh)", photos: [33, 34, 35, 36],
    description: "A showroom arranged in vignettes, so lighting, carved furniture, textiles and artifacts can be seen the way they might sit at home.",
  },
];

/** Photos come from public/img/beyond-the-screen/interiors. If you add or rename a file, update the numbers above. */
export function getInteriorProjects(): InteriorProject[] {
  const images = getGalleryImages("interiors");
  return PROJECTS.map(({ photos, ...p }) => ({
    ...p,
    images: photos
      .map((n, i) => images[n - 1] && { ...images[n - 1], alt: `${p.title}, photo ${i + 1}` })
      .filter((img) => !!img),
  }));
}
