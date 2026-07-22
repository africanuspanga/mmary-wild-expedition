import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { supabase } from "@/lib/supabase"
import { destinations as fallbackDestinations } from "@/lib/destinations-data"

export const metadata: Metadata = {
  title: "Destinations",
  description:
    "Explore Tanzania's most iconic safari destinations — Serengeti, Ngorongoro, Tarangire, Ruaha, Nyerere, Zanzibar, and Mount Kilimanjaro.",
  alternates: { canonical: "/destinations" },
}

export const revalidate = 60

async function getDestinations() {
  try {
    const { data, error } = await supabase
      .from("destinations")
      .select("*")
      .order("sort_order", { ascending: true })
    if (error || !data || data.length === 0) throw error
    return data
  } catch {
    return fallbackDestinations.map((d, i) => ({
      slug: d.slug,
      name: d.name,
      tagline: d.tagline,
      description: d.description,
      image_url: d.image,
      highlights: d.highlights,
      best_time: d.bestTime,
      activities: d.activities,
      sort_order: i,
    }))
  }
}

export default async function DestinationsPage() {
  const destinations = await getDestinations()

  return (
    <>
      {/* Hero */}
      <section className="relative h-[50vh] min-h-[350px] flex items-center justify-center">
        <Image
          src="/SERENGETI 1.jpg"
          alt="Tanzania destinations"
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 hero-overlay" />
        <div className="relative z-10 text-center text-white px-4">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold mb-4">
            Our Destinations
          </h1>
          <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto">
            Discover Tanzania&apos;s most breathtaking wildlife and nature destinations
          </p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {destinations.map((dest: any) => (
              <Link
                key={dest.slug}
                href={`/destinations/${dest.slug}`}
                className="group bg-white rounded-2xl overflow-hidden shadow-md card-hover border border-gray-100"
              >
                <div className="relative h-56 overflow-hidden">
                  <Image
                    src={dest.image_url || dest.image || "/SERENGETI 1.jpg"}
                    alt={dest.name}
                    fill
                    className="object-cover img-zoom"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  <span className="absolute bottom-4 left-4 bg-brand-orange text-white text-xs font-semibold px-3 py-1 rounded-full">
                    {dest.tagline}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="font-heading font-bold text-xl text-brand-blue mb-2 group-hover:text-brand-orange transition-colors">
                    {dest.name}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed line-clamp-3 mb-4">
                    {dest.description.slice(0, 150)}...
                  </p>
                  <span className="flex items-center gap-1 text-sm font-medium text-brand-orange">
                    Explore <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
