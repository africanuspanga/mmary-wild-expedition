import type { MetadataRoute } from "next"
import { destinations } from "@/lib/destinations-data"
import { safaris } from "@/lib/safaris-data"
import { supabase } from "@/lib/supabase"

const BASE_URL = "https://www.mmarywildexpedition.com"

// Fetch blog slugs at request time so new posts appear without a redeploy.
export const dynamic = "force-dynamic"

async function getBlogUrls(): Promise<MetadataRoute.Sitemap> {
  try {
    const { data, error } = await supabase
      .from("blogs")
      .select("slug, published_at")
      .eq("is_published", true)
    if (error || !data) return []
    return data.map((post) => ({
      url: `${BASE_URL}/blog/${post.slug}`,
      lastModified: post.published_at ?? undefined,
      changeFrequency: "monthly",
      priority: 0.6,
    }))
  } catch {
    return []
  }
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: BASE_URL, changeFrequency: "weekly", priority: 1.0 },
    { url: `${BASE_URL}/about`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/itineraries`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE_URL}/destinations`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE_URL}/zanzibar`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/trekking`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/blog`, changeFrequency: "weekly", priority: 0.7 },
    { url: `${BASE_URL}/gallery`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE_URL}/contact`, changeFrequency: "monthly", priority: 0.7 },
  ]

  const destinationUrls: MetadataRoute.Sitemap = destinations.map((d) => ({
    url: `${BASE_URL}/destinations/${d.slug}`,
    changeFrequency: "monthly",
    priority: 0.8,
  }))

  const itineraryUrls: MetadataRoute.Sitemap = safaris.map((s) => ({
    url: `${BASE_URL}/itineraries/${s.slug}`,
    changeFrequency: "monthly",
    priority: 0.7,
  }))

  const blogUrls = await getBlogUrls()

  return [...staticRoutes, ...destinationUrls, ...itineraryUrls, ...blogUrls]
}
