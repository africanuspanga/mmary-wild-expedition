import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { Clock, Calendar, ArrowRight } from "lucide-react"
import { supabase } from "@/lib/supabase"

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Safari tips, travel guides, and stories from Tanzania — Serengeti, Ngorongoro, Kilimanjaro, Zanzibar, and beyond.",
  alternates: { canonical: "/blog" },
}

// Always fetch fresh from Supabase on every request — this keeps the free-tier
// Supabase project active and ensures new posts appear immediately.
export const dynamic = "force-dynamic"

async function getBlogs() {
  const { data, error } = await supabase
    .from("blogs")
    .select("slug, title, excerpt, image_url, category, read_time, published_at")
    .eq("is_published", true)
    .order("published_at", { ascending: false })
  if (error || !data) return []
  return data
}

function formatDate(dateString: string) {
  return new Date(dateString).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  })
}

export default async function BlogPage() {
  const blogs = await getBlogs()

  return (
    <>
      {/* Hero */}
      <section className="relative h-[40vh] min-h-[280px] flex items-center justify-center">
        <Image
          src="/SERENGETI 1.jpg"
          alt="Tanzania safari stories"
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 hero-overlay" />
        <div className="relative z-10 text-center text-white px-4">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold mb-4">
            Safari Stories & Travel Tips
          </h1>
          <p className="text-lg text-white/80 max-w-2xl mx-auto">
            Guides, insights, and inspiration from the heart of Tanzania
          </p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom">
          {blogs.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-gray-500">New stories are coming soon. Check back shortly!</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {blogs.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="group bg-white rounded-2xl overflow-hidden shadow-md card-hover border border-gray-100 flex flex-col"
                >
                  <div className="relative h-52 overflow-hidden">
                    <Image
                      src={post.image_url || "/SERENGETI 1.jpg"}
                      alt={post.title}
                      fill
                      className="object-cover img-zoom"
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                    {post.category && (
                      <span className="absolute top-4 left-4 bg-brand-orange text-white text-xs font-semibold px-3 py-1.5 rounded-full">
                        {post.category}
                      </span>
                    )}
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <div className="flex items-center gap-4 text-xs text-gray-400 mb-3">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" />
                        {formatDate(post.published_at)}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        {post.read_time}
                      </span>
                    </div>
                    <h2 className="font-heading font-bold text-lg text-brand-blue mb-2 group-hover:text-brand-orange transition-colors">
                      {post.title}
                    </h2>
                    <p className="text-gray-600 text-sm leading-relaxed mb-4 line-clamp-3 flex-1">
                      {post.excerpt}
                    </p>
                    <span className="flex items-center gap-1 text-sm font-medium text-brand-blue group-hover:text-brand-orange transition-colors mt-auto">
                      Read More
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          )}

          {/* CTA */}
          <div className="text-center mt-14">
            <p className="text-gray-600 mb-4">Ready to experience Tanzania for yourself?</p>
            <Link href="/itineraries" className="btn-primary">
              Browse Safari Itineraries
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
