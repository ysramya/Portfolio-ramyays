import type { Metadata } from "next";
import { notFound } from "next/navigation";
import NightPage from "@/components/home/NightPage";
import DeepBand from "@/components/ds/DeepBand";
import InteriorGallery from "@/components/beyond-the-screen/InteriorProjects";
import { lato } from "@/components/case-study/lato";
import { getInteriorProjects } from "@/lib/interiors";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getInteriorProjects().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = getInteriorProjects().find((x) => x.slug === slug);
  return p ? { title: `${p.title} | Ramya Yerramilli`, description: p.description } : {};
}

/** An interior project on its own page, like the other case studies. */
export default async function InteriorPage({ params }: Props) {
  const { slug } = await params;
  const all = getInteriorProjects();
  const i = all.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const p = all[i];
  const next = all[(i + 1) % all.length];

  return (
    <NightPage>
      {/* Same type as the other case studies */}
      <div className={lato.className}>
      <DeepBand>
        <div className="wrap" style={{ paddingTop: "calc(var(--nav-h) + 40px)", paddingBottom: 28 }}>
          <p className="eyebrow eyebrow-rule">Interiors</p>
          <h1 className="mt-5" style={{ fontSize: "clamp(40px, 5vw, 68px)", fontFamily: "var(--font-bricolage), system-ui, sans-serif", fontWeight: 600 }}>{p.title}</h1>
          <p className="lead mt-5" style={{ maxWidth: "44em" }}>{p.description}</p>
          <dl className="mt-6 flex flex-wrap gap-x-10 gap-y-3 text-sm">
            {[["Project", p.type], ["Location", p.location], ["Interiors budget", p.budget]].map(([k, v]) => (
              <div key={k}>
                <dt className="text-[var(--muted)]">{k}</dt>
                <dd className="mt-1">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </DeepBand>

      <div className="wrap py-[clamp(24px,4vw,48px)]">
        <InteriorGallery images={p.images} />
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {/* A full load, so the home page opens on the Interiors tag. */}
          <a href="/#interiors" className="btn btn-outline">All interior projects</a>
          <a href={`/projects/interiors/${next.slug}`} className="btn">Next: {next.title} <span aria-hidden="true">&#8594;</span></a>
        </div>
      </div>
      </div>
    </NightPage>
  );
}
