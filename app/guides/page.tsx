import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getGuides, guideImageUrl } from "@/lib/guides";

export const metadata: Metadata = {
  title: "Travel Guides",
  description:
    "Practical guides to the road between Bangalore and Goa, Dandeli forest and the Western Ghats, from The Dandelion – Colonels’ Jungle Resort near Ramnagar.",
};

// Articles published in Sanity appear within 15 minutes, without a deploy.
export const revalidate = 900;

export default async function GuidesPage() {
  const guides = await getGuides();
  if (guides.length === 0) notFound();

  return (
    <>
      <section className="bg-forest pt-32 pb-14 md:pt-40 md:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="font-body text-[10px] tracking-[0.22em] uppercase text-earthen mb-3">
            From the edge of the forest
          </p>
          <h1 className="font-heading text-5xl sm:text-6xl text-cream font-light leading-tight">
            Travel Guides
          </h1>
          <p className="mt-4 max-w-xl font-body text-base text-cream/80 leading-relaxed">
            The roads, the forest and the places around us, from people who live here.
          </p>
        </div>
      </section>

      <section className="bg-cream py-14 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {guides.map((guide) => (
            <Link
              key={guide._id}
              href={`/guides/${guide.slug}`}
              className="group rounded-xl overflow-hidden border border-earthen/30 bg-white/60 flex flex-col"
            >
              <div className="relative aspect-[3/2] overflow-hidden">
                {guide.heroImage?.asset && (
                  <Image
                    src={guideImageUrl(guide.heroImage, 900, 600)}
                    alt={guide.heroImage.alt ?? ""}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                )}
              </div>
              <div className="p-6 flex flex-col gap-3 flex-1">
                <h2 className="font-heading text-2xl text-gold-dark font-medium leading-snug">
                  {guide.title}
                </h2>
                <p className="font-body text-sm text-brown-body leading-relaxed flex-1">
                  {guide.summary}
                </p>
                <span className="font-body text-sm font-semibold text-gold-dark group-hover:underline">
                  Read the guide
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
