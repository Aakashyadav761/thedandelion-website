import type { Metadata } from "next";
import Image from "next/image";
import UnitSection, { type UnitData } from "@/components/accommodation/UnitSection";
import { sanityClient } from "@/lib/sanity";
import type { Room } from "@/lib/types";
import { getBoltRates, normaliseUnitName, BOLT_ROOMS_URL } from "@/lib/bolt";

/** Rates come from Bolt and move with demand — refresh them periodically. */
export const revalidate = 900;

export const metadata: Metadata = {
  title: "Accommodation",
  description:
    "Stay in a Cottage or Hut at The Dandelion – Colonels' Jungle Resort. Rustic comfort, warm hospitality, and forest views on the edge of Dandeli, Western Ghats.",
};

async function getPublishedRooms(): Promise<Room[]> {
  return sanityClient.fetch(
    `*[_type == "room" && isPublished == true] | order(unitType asc) {
      _id, _type, name, unitType, description, rateIncludes,
      maxAdults, extraPersonCharge, whatsappMessage, isPublished, facilities
    }`
  );
}

// Images stay hardcoded (Sanity images wired separately).
const unitImages: Record<string, { images: UnitData["images"]; imageLayout: "left" | "right" }> = {
  Cottages: {
    imageLayout: "left",
    images: [
      { src: "/images/cottage/IMG-20240418-WA0001.jpg", alt: "Cottage nestled among trees at The Dandelion" },
      { src: "/images/cottage/IMG-20240418-WA0002.jpg", alt: "Cottage exterior view" },
      { src: "/images/cottage/IMG-20240418-WA0003.jpg", alt: "Cottage verandah" },
      { src: "/images/cottage/IMG_3466.jpg",             alt: "Cottage garden path" },
      { src: "/images/cottage/IMG_3469.jpg",             alt: "Cottage room interior" },
      { src: "/images/cottage/IMG_3471.jpg",             alt: "Cottage interior and washroom" },
      { src: "/images/cottage/IMG-20240418-WA0011.jpg",  alt: "Cottage washroom" },
    ],
  },
  Huts: {
    imageLayout: "right",
    images: [
      { src: "/images/hut/IMG-20240418-WA0004.jpg",                                alt: "Hut at The Dandelion Resort" },
      { src: "/images/hut/IMG-20240418-WA0005.jpg",                                alt: "Hut exterior" },
      { src: "/images/hut/IMG-20240418-WA0006.jpg",                                alt: "Hut entrance and verandah" },
      { src: "/images/hut/20221214_114245.jpg",                                     alt: "Hut surrounded by forest" },
      { src: "/images/hut/20221214_114914.jpg",                                     alt: "Hut interior" },
      { src: "/images/hut/WhatsApp%20Image%202023-01-15%20at%204.52.00%20PM.jpeg", alt: "Hut room" },
      { src: "/images/hut/WhatsApp%20Image%202023-02-15%20at%207.21.49%20PM.jpeg", alt: "Hut washroom" },
    ],
  },
};

function buildUnitData(rooms: Room[], liveRates: Map<string, { price: number }>): UnitData[] {
  // Group rooms by unitType, take the first room's text fields as representative
  const byType = new Map<string, Room[]>();
  for (const room of rooms) {
    const arr = byType.get(room.unitType) ?? [];
    arr.push(room);
    byType.set(room.unitType, arr);
  }

  return Array.from(byType.entries()).map(([unitType, group]) => {
    const rep = group[0];
    const imgs = unitImages[unitType] ?? { imageLayout: "left" as const, images: [] };
    return {
      id: unitType.toLowerCase(),
      unitType,
      count: group.length,
      heading: unitType.replace(/s$/, ""), // "Cottages" → "Cottage"
      description: rep.description ?? "",
      // Price comes from Bolt only. Deliberately NOT falling back to the rate
      // stored in Sanity: a stale price is worse than no price.
      liveRate: liveRates.get(normaliseUnitName(unitType))?.price ?? null,
      rateIncludes: rep.rateIncludes ?? "room + breakfast",
      maxAdults: rep.maxAdults,
      extraPersonCharge: rep.extraPersonCharge ?? null,
      images: imgs.images,
      imageLayout: imgs.imageLayout,
      facilities: rep.facilities ?? [],
      whatsappMessage:
        rep.whatsappMessage ??
        `Hi, I'd like to enquire about a ${unitType.replace(/s$/, "")} at The Dandelion – Colonels' Jungle Resort.`,
    };
  });
}

export default async function AccommodationPage() {
  const [rooms, liveRates] = await Promise.all([getPublishedRooms(), getBoltRates()]);
  const units = buildUnitData(rooms, liveRates);
  return (
    <>
      {/* ─── Page hero ─── */}
      <section className="relative h-[55vh] min-h-[380px] flex items-end overflow-hidden">
        <Image
          src="/images/cottage/IMG-20240417-WA0019.jpg"
          alt="Accommodation at The Dandelion – Colonels' Jungle Resort"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />
        {/* Use the same px/max-w as all other sections so left edge aligns */}
        <div className="relative z-10 px-4 sm:px-6 lg:px-8 pb-12 md:pb-16 w-full max-w-7xl mx-auto">
          <p className="font-body text-[10px] tracking-[0.22em] uppercase text-earthen mb-3">
            Stay with us
          </p>
          <h1 className="font-heading text-5xl sm:text-6xl md:text-7xl text-cream font-light leading-none">
            Accommodation
          </h1>
          <p className="mt-4 font-body text-sm text-cream/60 tracking-wide">
            Check-in: 2:00&nbsp;PM &nbsp;·&nbsp; Check-out: 11:00&nbsp;AM
          </p>
          <a
            href={BOLT_ROOMS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 bg-gold text-brown-dark font-body font-semibold text-sm tracking-wide px-7 py-3.5 rounded hover:bg-gold/90 transition-colors"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="3" y="4" width="18" height="18" rx="2" />
              <path d="M16 2v4M8 2v4M3 10h18" />
            </svg>
            Check Availability &amp; Book
          </a>
        </div>
      </section>

      {/* ─── Page intro — cream with decorative rules (matches Home IntroSection style) ─── */}
      <section className="bg-cream py-12 md:py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 text-center">
          <div className="flex items-center justify-center gap-4 mb-6">
            <span className="h-px w-12 bg-earthen/50" />
            <span className="text-earthen text-xl leading-none">✦</span>
            <span className="h-px w-12 bg-earthen/50" />
          </div>
          <p className="font-body text-base md:text-lg text-brown-body leading-relaxed">
            Family and Couple oriented stays on 11 acres of forested land — each built to let you
            slow down and settle in. All rates are per-night and include breakfast. Rates vary by
            date — the prices below are live from our booking system.
          </p>
          <div className="flex items-center justify-center gap-4 mt-6">
            <span className="h-px w-12 bg-earthen/50" />
            <span className="text-earthen text-xl leading-none">✦</span>
            <span className="h-px w-12 bg-earthen/50" />
          </div>
        </div>
      </section>

      {/* ─── Cottage ─── */}
      <UnitSection unit={units[0]} />

      {/* ─── Divider between unit types — cream, no colour block ─── */}
      <div className="bg-cream py-6">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <span className="h-px flex-1 bg-earthen/30" />
            <span className="text-earthen leading-none">✦</span>
            <span className="h-px flex-1 bg-earthen/30" />
          </div>
        </div>
      </div>

      {/* ─── Hut ─── */}
      <UnitSection unit={units[1]} />

      {/* ─── Before You Arrive — forest, flows directly into the footer ─── */}
      <section className="bg-forest py-12 md:py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 text-center">
          <div className="flex items-center justify-center gap-4 mb-6">
            <span className="h-px w-12 bg-earthen/25" />
            <span className="text-earthen/60 text-xl leading-none">✦</span>
            <span className="h-px w-12 bg-earthen/25" />
          </div>
          <h2 className="font-heading text-3xl text-cream font-medium mb-5">
            Before You Arrive
          </h2>
          <p className="font-body text-sm text-cream/65 leading-relaxed mb-4">
            All rates are per night and inclusive of GST. The room rate includes breakfast for all
            in-room occupants. Additional charges apply for the Jacuzzi pool, à&nbsp;la&nbsp;carte
            dining at Dandelion Kitchen, guided walks, barbeque evenings, and outdoor games — all
            of which can be arranged on arrival or at the time of enquiry.
          </p>
          <p className="font-body text-sm text-cream/65 leading-relaxed">
            Children are welcome. Please mention the number of guests and any special requirements
            when you enquire so we can prepare accordingly.
          </p>
        </div>
      </section>
    </>
  );
}
