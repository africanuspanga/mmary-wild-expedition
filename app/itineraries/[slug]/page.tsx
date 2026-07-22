import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Clock, Check, X, MapPin, ArrowLeft } from "lucide-react"
import { supabase } from "@/lib/supabase"
import { safaris, getSafari } from "@/lib/safaris-data"
import BookNowButton from "@/components/book-now-button"

interface Props {
  params: { slug: string }
}

export const revalidate = 60

export async function generateStaticParams() {
  try {
    const { data } = await supabase.from("itineraries").select("slug")
    if (data && data.length > 0) return data.map((s) => ({ slug: s.slug }))
  } catch {}
  return safaris.map((s) => ({ slug: s.slug }))
}

async function getItinerary(slug: string) {
  try {
    const { data, error } = await supabase
      .from("itineraries")
      .select("*")
      .eq("slug", slug)
      .single()
    if (error || !data) throw error
    return data
  } catch {
    const s = getSafari(slug)
    if (!s) return null
    return {
      slug: s.slug,
      title: s.title,
      duration: s.duration,
      description: s.description,
      image_url: s.image,
      highlights: s.highlights,
      inclusions: s.inclusions,
      exclusions: s.exclusions,
      itinerary_days: s.itinerary,
      pricing_tiers: [],
      price: s.price,
    }
  }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const itinerary = await getItinerary(params.slug)
  if (!itinerary) return {}
  return {
    title: itinerary.title,
    description: itinerary.description,
    alternates: { canonical: `/itineraries/${params.slug}` },
    openGraph: {
      title: itinerary.title,
      description: itinerary.description,
      images: [itinerary.image_url || itinerary.image || "/og-image.jpg"],
    },
  }
}

export default async function ItineraryDetailPage({ params }: Props) {
  const itinerary = await getItinerary(params.slug)
  if (!itinerary) notFound()

  const imageUrl = itinerary.image_url || itinerary.image || "/Big-Five-safaris-Tanzania.webp"
  const days = itinerary.itinerary_days || []
  const pricingTiers = itinerary.pricing_tiers || []

  return (
    <>
      {/* Hero */}
      <section className="relative h-[50vh] min-h-[350px] flex items-end">
        <Image
          src={imageUrl}
          alt={itinerary.title}
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 hero-overlay" />
        <div className="relative z-10 container-custom px-4 pb-10">
          <Link
            href="/itineraries"
            className="inline-flex items-center gap-2 text-white/70 hover:text-white text-sm mb-4 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Itineraries
          </Link>
          <div className="flex items-center gap-3 mb-3">
            <span className="bg-brand-orange text-white text-xs font-semibold px-3 py-1.5 rounded-full flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5" />
              {itinerary.duration}
            </span>
          </div>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-white">
            {itinerary.title}
          </h1>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Main content */}
            <div className="lg:col-span-2 space-y-10">
              {/* Overview */}
              <div>
                <h2 className="heading-secondary mb-4">Overview</h2>
                <p className="text-gray-600 leading-relaxed">{itinerary.description}</p>
              </div>

              {/* Highlights */}
              {itinerary.highlights && itinerary.highlights.length > 0 && (
                <div>
                  <h2 className="heading-secondary mb-4">Safari Highlights</h2>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {itinerary.highlights.map((h: string) => (
                      <div key={h} className="flex items-start gap-2">
                        <Check className="w-5 h-5 text-brand-orange shrink-0 mt-0.5" />
                        <span className="text-gray-600 text-sm">{h}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Itinerary */}
              {days.length > 0 && (
                <div>
                  <h2 className="heading-secondary mb-6">Day-by-Day Itinerary</h2>
                  <div className="space-y-4">
                    {days.map((day: any) => (
                      <div
                        key={day.day}
                        className="bg-brand-sand rounded-xl p-6 border-l-4 border-brand-orange"
                      >
                        <div className="flex items-center gap-3 mb-2">
                          <span className="bg-brand-orange text-white text-xs font-bold w-8 h-8 rounded-full flex items-center justify-center">
                            {day.day}
                          </span>
                          <h3 className="font-heading font-bold text-brand-blue">
                            {day.title}
                          </h3>
                        </div>
                        <p className="text-gray-600 text-sm leading-relaxed ml-11">
                          {day.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Inclusions / Exclusions */}
              <div className="grid sm:grid-cols-2 gap-6">
                {itinerary.inclusions && itinerary.inclusions.length > 0 && (
                  <div className="bg-green-50 rounded-xl p-6">
                    <h3 className="font-heading font-bold text-green-800 mb-4">
                      What&apos;s Included
                    </h3>
                    <ul className="space-y-2.5">
                      {itinerary.inclusions.map((item: string) => (
                        <li key={item} className="flex items-start gap-2 text-sm text-green-700">
                          <Check className="w-4 h-4 shrink-0 mt-0.5" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {itinerary.exclusions && itinerary.exclusions.length > 0 && (
                  <div className="bg-red-50 rounded-xl p-6">
                    <h3 className="font-heading font-bold text-red-800 mb-4">
                      Not Included
                    </h3>
                    <ul className="space-y-2.5">
                      {itinerary.exclusions.map((item: string) => (
                        <li key={item} className="flex items-start gap-2 text-sm text-red-700">
                          <X className="w-4 h-4 shrink-0 mt-0.5" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 bg-brand-sand rounded-2xl p-7 space-y-6">
                {/* Pricing */}
                {pricingTiers.length > 0 ? (
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Pricing (per person)</p>
                    <div className="space-y-2">
                      {pricingTiers.map((tier: any, i: number) => (
                        <div
                          key={i}
                          className="flex items-center justify-between bg-white rounded-lg px-4 py-2.5"
                        >
                          <span className="text-sm text-gray-700">{tier.label}</span>
                          <span className="font-heading font-bold text-brand-orange">
                            ${tier.price.toLocaleString()}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div>
                    <p className="text-sm text-gray-500">Starting from</p>
                    <p className="text-3xl font-heading font-bold text-brand-orange">
                      {itinerary.price || "Contact us"}
                    </p>
                  </div>
                )}

                <div className="space-y-3 text-sm">
                  <div className="flex items-center gap-2 text-gray-600">
                    <Clock className="w-4 h-4 text-brand-blue" />
                    {itinerary.duration}
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <MapPin className="w-4 h-4 text-brand-blue" />
                    Tanzania
                  </div>
                </div>
                <BookNowButton
                  className="btn-primary w-full text-center"
                  page={itinerary.title}
                >
                  Book This Safari
                </BookNowButton>
                <a
                  href="https://wa.me/255750562208?text=Hello!%20I%27m%20interested%20in%20your%20safari%20package."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 bg-green-500 text-white px-6 py-3.5 rounded-full font-semibold hover:bg-green-600 transition-colors text-sm"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  Inquire on WhatsApp
                </a>
                <p className="text-xs text-gray-500 text-center">
                  Prices vary by season and group size. Contact us for a
                  personalized quote.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
