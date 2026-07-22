import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Check, Calendar, MapPin, ArrowLeft, Compass } from "lucide-react"
import { supabase } from "@/lib/supabase"
import { destinations as fallbackDestinations, getDestination as getFallbackDestination } from "@/lib/destinations-data"
import BookNowButton from "@/components/book-now-button"

interface Props {
  params: { slug: string }
}

export const revalidate = 60

export async function generateStaticParams() {
  try {
    const { data } = await supabase.from("destinations").select("slug")
    if (data && data.length > 0) return data.map((d) => ({ slug: d.slug }))
  } catch {}
  return fallbackDestinations.map((d) => ({ slug: d.slug }))
}

async function getDestination(slug: string) {
  try {
    const { data, error } = await supabase
      .from("destinations")
      .select("*")
      .eq("slug", slug)
      .single()
    if (error || !data) throw error
    return data
  } catch {
    const d = getFallbackDestination(slug)
    if (!d) return null
    return {
      slug: d.slug,
      name: d.name,
      tagline: d.tagline,
      description: d.description,
      image_url: d.image,
      highlights: d.highlights,
      best_time: d.bestTime,
      activities: d.activities,
    }
  }
}

async function getAllDestinations() {
  try {
    const { data, error } = await supabase
      .from("destinations")
      .select("slug, name, tagline, image_url")
      .order("sort_order", { ascending: true })
    if (error || !data || data.length === 0) throw error
    return data
  } catch {
    return fallbackDestinations.map((d) => ({
      slug: d.slug,
      name: d.name,
      tagline: d.tagline,
      image_url: d.image,
    }))
  }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const dest = await getDestination(params.slug)
  if (!dest) return {}
  return {
    title: dest.name,
    description: dest.description.slice(0, 160),
    alternates: { canonical: `/destinations/${params.slug}` },
    openGraph: {
      title: dest.name,
      description: dest.description.slice(0, 160),
      images: [dest.image_url || dest.image || "/og-image.jpg"],
    },
  }
}

export default async function DestinationDetailPage({ params }: Props) {
  const dest = await getDestination(params.slug)
  if (!dest) notFound()

  const allDestinations = await getAllDestinations()
  const imageUrl = dest.image_url || dest.image || "/SERENGETI 1.jpg"

  return (
    <>
      {/* Hero */}
      <section className="relative h-[55vh] min-h-[400px] flex items-end">
        <Image
          src={imageUrl}
          alt={dest.name}
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 hero-overlay" />
        <div className="relative z-10 container-custom px-4 pb-10">
          <Link
            href="/destinations"
            className="inline-flex items-center gap-2 text-white/70 hover:text-white text-sm mb-4 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> All Destinations
          </Link>
          <span className="inline-block bg-brand-orange text-white text-xs font-semibold px-3 py-1.5 rounded-full mb-3">
            {dest.tagline}
          </span>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-white">
            {dest.name}
          </h1>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Main */}
            <div className="lg:col-span-2 space-y-10">
              {/* Overview */}
              <div>
                <h2 className="heading-secondary mb-4">Overview</h2>
                <p className="text-gray-600 leading-relaxed">{dest.description}</p>
              </div>

              {/* Highlights */}
              {dest.highlights && dest.highlights.length > 0 && (
                <div>
                  <h2 className="heading-secondary mb-4">Wildlife Highlights</h2>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {dest.highlights.map((h: string) => (
                      <div key={h} className="flex items-start gap-2">
                        <Check className="w-5 h-5 text-brand-orange shrink-0 mt-0.5" />
                        <span className="text-gray-600 text-sm">{h}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Activities */}
              {dest.activities && dest.activities.length > 0 && (
                <div>
                  <h2 className="heading-secondary mb-4">Activities</h2>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {dest.activities.map((a: string) => (
                      <div key={a} className="flex items-center gap-2">
                        <Compass className="w-4 h-4 text-brand-blue shrink-0" />
                        <span className="text-gray-600 text-sm">{a}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Best Time */}
              {dest.best_time && (
                <div className="bg-brand-sand rounded-xl p-6">
                  <div className="flex items-start gap-3">
                    <Calendar className="w-6 h-6 text-brand-orange shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-heading font-bold text-brand-blue mb-2">
                        Best Time to Visit
                      </h3>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        {dest.best_time}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 space-y-6">
                <div className="bg-brand-sand rounded-2xl p-7 space-y-5">
                  <h3 className="font-heading font-bold text-lg text-brand-blue">
                    Visit {dest.name}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    Let us design the perfect safari itinerary including{" "}
                    {dest.name}. Every trip is customized to your preferences.
                  </p>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <MapPin className="w-4 h-4 text-brand-blue" />
                    Tanzania
                  </div>
                  <BookNowButton
                    className="btn-primary w-full text-center"
                    page={dest.name}
                  >
                    Plan Your Visit
                  </BookNowButton>
                  <a
                    href="https://wa.me/255750562208?text=Hello!%20I%27m%20interested%20in%20visiting%20this%20destination."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 bg-green-500 text-white px-6 py-3.5 rounded-full font-semibold hover:bg-green-600 transition-colors text-sm"
                  >
                    Inquire on WhatsApp
                  </a>
                </div>

                {/* Related destinations */}
                <div className="bg-white border border-gray-100 rounded-2xl p-7">
                  <h4 className="font-heading font-bold text-sm text-brand-blue mb-4">
                    Other Destinations
                  </h4>
                  <div className="space-y-3">
                    {allDestinations
                      .filter((d: any) => d.slug !== dest.slug)
                      .slice(0, 4)
                      .map((d: any) => (
                        <Link
                          key={d.slug}
                          href={`/destinations/${d.slug}`}
                          className="flex items-center gap-3 hover:bg-brand-sand rounded-lg p-2 -mx-2 transition-colors"
                        >
                          <div className="relative w-12 h-12 rounded-lg overflow-hidden shrink-0">
                            <Image
                              src={d.image_url || d.image || "/SERENGETI 1.jpg"}
                              alt={d.name}
                              fill
                              className="object-cover"
                              sizes="48px"
                            />
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-brand-blue">
                              {d.name}
                            </p>
                            <p className="text-xs text-gray-500">{d.tagline}</p>
                          </div>
                        </Link>
                      ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-20 overflow-hidden">
        <Image
          src={imageUrl}
          alt={dest.name}
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-brand-blue/80" />
        <div className="relative z-10 container-custom px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-4">
            Ready to Visit {dest.name}?
          </h2>
          <p className="text-white/70 text-lg mb-8 max-w-xl mx-auto">
            Contact us today and let us design your perfect Tanzania adventure.
          </p>
          <BookNowButton className="btn-primary text-lg" page={dest.name}>
            Start Planning
          </BookNowButton>
        </div>
      </section>
    </>
  )
}
