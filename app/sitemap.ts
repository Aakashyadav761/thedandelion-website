import type { MetadataRoute } from "next";
import { getGuides } from "@/lib/guides";

const BASE_URL = "https://www.thedandelion.in";

export const revalidate = 900;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const lastModified = new Date();
  const guides = await getGuides();

  return [
    { url: `${BASE_URL}/`, lastModified },
    { url: `${BASE_URL}/accommodation`, lastModified },
    { url: `${BASE_URL}/kitchen`, lastModified },
    { url: `${BASE_URL}/activities`, lastModified },
    { url: `${BASE_URL}/around-us`, lastModified },
    { url: `${BASE_URL}/galleries`, lastModified },
    { url: `${BASE_URL}/contact`, lastModified },
    { url: `${BASE_URL}/groups`, lastModified },
    { url: `${BASE_URL}/corporate`, lastModified },
    ...(guides.length > 0 ? [{ url: `${BASE_URL}/guides`, lastModified }] : []),
    ...guides.map((guide) => ({
      url: `${BASE_URL}/guides/${guide.slug}`,
      lastModified: guide.updatedAt,
    })),
  ];
}
