import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import GuideBody from "@/components/guides/GuideBody";
import PhotoCredit from "@/components/guides/PhotoCredit";
import { getGuide, getGuides, guideImageUrl } from "@/lib/guides";
import { BOLT_ROOMS_URL } from "@/lib/bolt";

const SITE_URL = "https://www.thedandelion.in";
const RESORT_NAME = "The Dandelion – Colonels’ Jungle Resort";
const WA_LINK =
  "https://wa.me/917764006404?text=Hi%2C%20I%20read%20your%20travel%20guide%20and%20I%27d%20like%20to%20enquire%20about%20a%20stay.";

// Edits published in Sanity appear within 15 minutes, without a deploy.
export const revalidate = 900;

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const guides = await getGuides();
  return guides.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const guide = await getGuide(slug);
  if (!guide) return {};

  const title = guide.seoTitle ?? guide.title;
  const images = guide.heroImage?.asset
    ? [
        {
          url: guideImageUrl(guide.heroImage, 1200, 630),
          width: 1200,
          height: 630,
          alt: guide.heroImage.alt ?? guide.title,
        },
      ]
    : undefined;

  return {
    title,
    description: guide.summary,
    openGraph: {
      type: "article",
      title: guide.title,
      description: guide.summary,
      url: `${SITE_URL}/guides/${guide.slug}`,
      siteName: RESORT_NAME,
      publishedTime: guide.firstPublished,
      modifiedTime: guide.updatedAt,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: guide.title,
      description: guide.summary,
      images,
    },
  };
}

function formatDate(date: string) {
  return new Date(date).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

export default async function GuidePage({ params }: Props) {
  const { slug } = await params;
  const guide = await getGuide(slug);
  if (!guide) notFound();

  const resort = { "@type": "Organization", name: RESORT_NAME, url: SITE_URL };
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title,
    description: guide.summary,
    datePublished: guide.firstPublished,
    dateModified: guide.updatedAt,
    mainEntityOfPage: `${SITE_URL}/guides/${guide.slug}`,
    ...(guide.heroImage?.asset ? { image: guideImageUrl(guide.heroImage, 1200, 630) } : {}),
    author: resort,
    publisher: resort,
  };

  return (
    <article>
      <script
        type="application/ld+json"
        // Escaped because the text is typed into the CMS by hand.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />

      <header className="relative min-h-[60vh] flex items-end overflow-hidden bg-forest">
        {guide.heroImage?.asset && (
          <Image
            src={guideImageUrl(guide.heroImage, 2000, 1200)}
            alt={guide.heroImage.alt ?? ""}
            fill
            priority
            className="object-cover object-center"
            sizes="100vw"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/20" />
        <div className="relative z-10 mx-auto w-full max-w-3xl px-4 sm:px-6 pt-28 pb-10 md:pb-14">
          <Link
            href="/guides"
            className="font-body text-xs tracking-[0.18em] uppercase text-cream/85 hover:text-gold transition-colors"
          >
            Travel Guides
          </Link>
          <h1 className="mt-3 font-heading text-4xl sm:text-5xl md:text-6xl text-cream font-light leading-tight">
            {guide.title}
          </h1>
          {guide.lastChecked && (
            <p className="mt-4 font-body text-sm text-cream/80">
              Facts last checked {formatDate(guide.lastChecked)}
            </p>
          )}
          {guide.heroImage?.credit?.name && (
            <p className="mt-2 font-body text-xs text-cream/80">
              <PhotoCredit credit={guide.heroImage.credit} />
            </p>
          )}
        </div>
      </header>

      <div className="bg-cream py-12 md:py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <p className="font-body text-lg md:text-xl text-brown-dark leading-relaxed">
            {guide.summary}
          </p>
          <GuideBody body={guide.body ?? []} />
        </div>
      </div>

      <section className="bg-forest py-14 md:py-18">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 text-center">
          <h2 className="font-heading text-3xl md:text-4xl text-cream font-medium">
            Break the Journey With Us
          </h2>
          <p className="mt-4 mb-7 font-body text-sm text-cream/80 leading-relaxed">
            Cottages, huts and a garden kitchen, 500 m off the Bangalore–Goa highway near Ramnagar.
          </p>
          {/* Booking leads: someone who has just read a guide is a warm lead, so the
              primary action is live availability, not an enquiry. Bolt opens in its own
              tab — it carries no link home, so keeping this tab is what lets them return. */}
          <div className="flex flex-wrap justify-center gap-3">
            <a
              href={BOLT_ROOMS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 whitespace-nowrap bg-gold text-brown-dark font-body font-semibold text-sm tracking-wide px-7 py-3.5 rounded hover:bg-gold/90 transition-colors"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="3" y="4" width="18" height="18" rx="2" />
                <path d="M16 2v4M8 2v4M3 10h18" />
              </svg>
              Check Availability &amp; Book
            </a>
            <Link
              href="/accommodation"
              className="whitespace-nowrap border border-cream/30 text-cream font-body font-semibold text-sm tracking-wide px-7 py-3.5 rounded hover:bg-cream/10 transition-colors"
            >
              See Cottages &amp; Huts
            </Link>
          </div>
          <p className="mt-5 font-body text-sm text-cream/70">
            Questions first?{" "}
            <a
              href={WA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-gold underline underline-offset-2 hover:text-cream transition-colors"
            >
              Enquire on WhatsApp
            </a>
          </p>
        </div>
      </section>
    </article>
  );
}
