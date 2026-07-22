import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Clock, Calendar, ArrowLeft, User } from "lucide-react"
import { supabase } from "@/lib/supabase"

interface Props {
  params: { slug: string }
}

// Always fetch fresh from Supabase on every request — this keeps the free-tier
// Supabase project active and ensures edits appear immediately.
export const dynamic = "force-dynamic"

async function getBlog(slug: string) {
  const { data, error } = await supabase
    .from("blogs")
    .select("*")
    .eq("slug", slug)
    .eq("is_published", true)
    .single()
  if (error || !data) return null
  return data
}

async function getRelatedBlogs(slug: string) {
  const { data } = await supabase
    .from("blogs")
    .select("slug, title, image_url, read_time")
    .eq("is_published", true)
    .neq("slug", slug)
    .order("published_at", { ascending: false })
    .limit(3)
  return data || []
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const blog = await getBlog(params.slug)
  if (!blog) return {}
  return {
    title: blog.title,
    description: blog.excerpt,
    alternates: { canonical: `/blog/${params.slug}` },
    openGraph: {
      type: "article",
      title: blog.title,
      description: blog.excerpt,
      images: [blog.image_url || "/og-image.jpg"],
    },
  }
}

function formatDate(dateString: string) {
  return new Date(dateString).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  })
}

// Renders content blocks: blank-line-separated paragraphs, "## " lines become headings
function renderContent(content: string) {
  return content
    .split(/\n\s*\n/)
    .map((block) => block.trim())
    .filter(Boolean)
    .map((block, i) => {
      if (block.startsWith("## ")) {
        return (
          <h2 key={i} className="heading-secondary !text-2xl mt-10 mb-4">
            {block.slice(3)}
          </h2>
        )
      }
      return (
        <p key={i} className="text-gray-600 leading-relaxed mb-5">
          {block}
        </p>
      )
    })
}

export default async function BlogDetailPage({ params }: Props) {
  const blog = await getBlog(params.slug)
  if (!blog) notFound()

  const related = await getRelatedBlogs(params.slug)

  return (
    <>
      {/* Hero */}
      <section className="relative h-[50vh] min-h-[350px] flex items-end">
        <Image
          src={blog.image_url || "/SERENGETI 1.jpg"}
          alt={blog.title}
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 hero-overlay" />
        <div className="relative z-10 container-custom px-4 pb-10">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-white/70 hover:text-white text-sm mb-4 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Blog
          </Link>
          {blog.category && (
            <span className="inline-block bg-brand-orange text-white text-xs font-semibold px-3 py-1.5 rounded-full mb-3">
              {blog.category}
            </span>
          )}
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-white max-w-4xl">
            {blog.title}
          </h1>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto">
            {/* Meta */}
            <div className="flex flex-wrap items-center gap-5 text-sm text-gray-400 pb-8 mb-8 border-b border-gray-100">
              <span className="flex items-center gap-1.5">
                <User className="w-4 h-4" />
                {blog.author}
              </span>
              <span className="flex items-center gap-1.5">
                <Calendar className="w-4 h-4" />
                {formatDate(blog.published_at)}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="w-4 h-4" />
                {blog.read_time}
              </span>
            </div>

            {/* Body */}
            <article>{renderContent(blog.content)}</article>

            {/* CTA */}
            <div className="bg-brand-sand rounded-2xl p-8 mt-12 text-center">
              <h3 className="heading-secondary mb-3">Ready for Your Own Adventure?</h3>
              <p className="text-gray-600 mb-6">
                Let our local experts craft the perfect Tanzania experience for you.
              </p>
              <div className="flex flex-wrap gap-3 justify-center">
                <Link href="/itineraries" className="btn-primary">
                  View Safari Packages
                </Link>
                <Link href="/contact" className="btn-outline">
                  Contact Us
                </Link>
              </div>
            </div>
          </div>

          {/* Related posts */}
          {related.length > 0 && (
            <div className="max-w-5xl mx-auto mt-16">
              <h2 className="heading-secondary text-center mb-8">More Stories</h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {related.map((post) => (
                  <Link
                    key={post.slug}
                    href={`/blog/${post.slug}`}
                    className="group bg-white rounded-2xl overflow-hidden shadow-md card-hover border border-gray-100"
                  >
                    <div className="relative h-40 overflow-hidden">
                      <Image
                        src={post.image_url || "/SERENGETI 1.jpg"}
                        alt={post.title}
                        fill
                        className="object-cover img-zoom"
                        sizes="(max-width: 640px) 100vw, 33vw"
                      />
                    </div>
                    <div className="p-5">
                      <h3 className="font-heading font-bold text-sm text-brand-blue group-hover:text-brand-orange transition-colors line-clamp-2">
                        {post.title}
                      </h3>
                      <p className="text-xs text-gray-400 mt-2 flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {post.read_time}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
