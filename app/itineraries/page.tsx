import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { Clock, Check, ArrowRight } from "lucide-react"
import { supabase } from "@/lib/supabase"
import { safaris } from "@/lib/safaris-data"

export const metadata: Metadata = {
  title: "Itineraries",
  description:
    "Explore our Tanzania safari itineraries — from 3-day adventures to week-long expeditions across Serengeti, Ngorongoro, Tarangire, Ruaha, and more.",
  alternates: { canonical: "/itineraries" },
}

export const revalidate = 60

async function getItineraries() {
  try {
    const { data, error } = await supabase
      .from("itineraries")
      .select("*")
      .order("sort_order", { ascending: true })
    if (error || !data || data.length === 0) throw error
    return data
  } catch {
    return safaris.map((s, i) => ({
      slug: s.slug,
      title: s.title,
      duration: s.duration,
      card_description: s.description.slice(0, 120) + "...",
      description: s.description,
      image_url: s.image,
      highlights: s.highlights,
      inclusions: s.inclusions,
      exclusions: s.exclusions,
      itinerary_days: s.itinerary,
      pricing_tiers: [],
      is_featured: false,
      sort_order: i,
    }))
  }
}

export default async function ItinerariesPage() {
  const itineraries = await getItineraries()

  return (
    <>
      {/* Hero */}
      <section className="relative h-[50vh] min-h-[350px] flex items-center justify-center">
        <Image
          src="/Big-Five-safaris-Tanzania.webp"
          alt="Tanzania Safari"
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 hero-overlay" />
        <div className="relative z-10 text-center text-white px-4">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold mb-4">
            Tanzania Safari Itineraries
          </h1>
          <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto">
            Explore Africa&apos;s most famous wildlife destinations with expert local guides
          </p>
        </div>
      </section>

      {/* Intro */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center mb-14">
            <h2 className="heading-primary mb-6">Our Safari Itineraries</h2>
            <p className="text-gray-600 leading-relaxed">
              Our safari itineraries take you deep into Tanzania&apos;s most
              breathtaking national parks and wildlife reserves. Experience the
              Great Migration in Serengeti, the Big Five in Ngorongoro Crater,
              elephants in Tarangire, and the wild untouched landscapes of Ruaha.
            </p>
          </div>

          {/* What's included */}
          <div className="bg-brand-sand rounded-2xl p-8 mb-14">
            <h3 className="heading-secondary text-center mb-6">
              Every Safari Includes
            </h3>
            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 max-w-3xl mx-auto">
              {[
                "Professional safari guide",
                "4x4 safari vehicle with pop-up roof",
                "Park entry arrangements",
                "Comfortable accommodation",
                "Full board meals",
                "Custom itinerary",
              ].map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <Check className="w-5 h-5 text-brand-orange shrink-0" />
                  <span className="text-gray-700 text-sm">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Safari Cards */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {itineraries.map((item: any) => (
              <Link
                key={item.slug}
                href={`/itineraries/${item.slug}`}
                className="group bg-white rounded-2xl overflow-hidden shadow-md card-hover border border-gray-100"
              >
                <div className="relative h-56 overflow-hidden">
                  <Image
                    src={item.image_url || item.image || "/Big-Five-safaris-Tanzania.webp"}
                    alt={item.title}
                    fill
                    className="object-cover img-zoom"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <div className="absolute top-4 left-4 bg-brand-orange text-white text-xs font-semibold px-3 py-1.5 rounded-full flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5" />
                    {item.duration}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-heading font-bold text-lg text-brand-blue mb-2 group-hover:text-brand-orange transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed mb-4 line-clamp-3">
                    {item.card_description || item.description}
                  </p>
                  <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                    <span className="font-heading font-bold text-brand-orange">
                      {item.pricing_tiers && item.pricing_tiers.length > 0
                        ? `From $${Math.min(...item.pricing_tiers.map((t: any) => t.price))} per person`
                        : item.price || "Contact for pricing"}
                    </span>
                    <span className="flex items-center gap-1 text-sm font-medium text-brand-blue group-hover:text-brand-orange transition-colors">
                      View Details
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* CTA */}
          <div className="text-center mt-14">
            <p className="text-gray-600 mb-4">
              Don&apos;t see exactly what you&apos;re looking for?
            </p>
            <Link href="/contact" className="btn-primary">
              Request a Custom Itinerary
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
