import createImageUrlBuilder from "@sanity/image-url";
import { sanityClient } from "@/lib/sanity";
import type { Guide, GuidePhoto, GuideSummary, SanityImage } from "@/lib/types";

// Published articles only, so an unfinished draft never reaches the live site.
//
// To read drafts on your own computer: GUIDES_PREVIEW=1 npm run dev
// It is ignored in production builds.
const showDrafts =
  process.env.NODE_ENV === "development" && process.env.GUIDES_PREVIEW === "1";

const guidesClient = sanityClient.withConfig({
  perspective: showDrafts ? "previewDrafts" : "published",
});

const SUMMARY_FIELDS = `
  _id, title, "slug": slug.current, summary, heroImage, "updatedAt": _updatedAt
`;

export async function getGuides(): Promise<GuideSummary[]> {
  return guidesClient.fetch(
    `*[_type == "guide" && defined(slug.current)] | order(firstPublished desc) { ${SUMMARY_FIELDS} }`
  );
}

export async function getGuide(slug: string): Promise<Guide | null> {
  return guidesClient.fetch(
    `*[_type == "guide" && slug.current == $slug][0] {
      ${SUMMARY_FIELDS}, seoTitle, firstPublished, lastChecked, body
    }`,
    { slug }
  );
}

const imageBuilder = createImageUrlBuilder({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET!,
});

export function guideImageUrl(image: SanityImage | GuidePhoto, width: number, height: number) {
  return imageBuilder.image(image).width(width).height(height).fit("crop").url();
}
