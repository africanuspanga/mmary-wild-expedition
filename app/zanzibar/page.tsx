import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { Palmtree, Anchor, Camera, Heart, Sun, Shell } from "lucide-react"

export const metadata: Metadata = {
  title: "Zanzibar Beach Holidays",
  description:
    "Relax on Zanzibar's white sand beaches and crystal clear waters. Enjoy snorkeling, cultural tours, and luxury beach resorts with Mmary Wild Expedition.",
}

const activities = [
  { icon: Sun, title: "Beach Relaxation", text: "Pristine white sand beaches and warm Indian Ocean waters" },
  { icon: Anchor, title: "Snorkeling & Diving", text: "Crystal clear waters teeming with marine life and coral reefs" },
  { icon: Camera, title: "Stone Town Tours", text: "Explore the UNESCO World Heritage Site with its rich history" },
  { icon: Shell, title: "Spice Tours", text: "Visit aromatic spice plantations and learn about Zanzibar's spice heritage" },
  { icon: Palmtree, title: "Dhow Sunset Cruise", text: "Sail on a traditional wooden dhow as the sun sets over the ocean" },
  { icon: Heart, title: "Honeymoon Packages", text: "Romantic beachfront experiences perfect for couples" },
]

export default function ZanzibarPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative h-[55vh] min-h-[400px] flex items-center justify-center">
        <Image
          src="/istockphoto-1306316004-612x612.jpg"
          alt="Zanzibar Beach"
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 hero-overlay" />
        <div className="relative z-10 text-center text-white px-4">
          <p className="text-brand-orange-light font-semibold text-sm tracking-wider uppercase mb-4">
            Tropical Paradise
          </p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold mb-4">
            Zanzibar Beach Holidays
          </h1>
          <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto">
            White sand beaches, crystal clear waters, and unforgettable island experiences
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center mb-14">
            <h2 className="heading-primary mb-6">Paradise Awaits</h2>
            <p className="text-gray-600 leading-relaxed">
              Zanzibar is a stunning tropical archipelago off the coast of Tanzania,
              famous for its pristine white sand beaches, crystal-clear turquoise
              waters, and rich cultural heritage. Perfect for honeymoon, relaxation,
              or safari combination trips.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-14">
            {activities.map((act) => (
              <div
                key={act.title}
                className="bg-brand-sand rounded-2xl p-6 hover:shadow-lg transition-shadow"
              >
                <div className="w-12 h-12 rounded-xl bg-brand-orange/10 flex items-center justify-center mb-4">
                  <act.icon className="w-6 h-6 text-brand-orange" />
                </div>
                <h3 className="font-heading font-bold text-lg text-brand-blue mb-2">
                  {act.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">{act.text}</p>
              </div>
            ))}
          </div>

          {/* Combo section */}
          <div className="bg-brand-blue rounded-2xl p-8 md:p-12 text-center text-white">
            <h3 className="text-2xl md:text-3xl font-heading font-bold mb-4">
              Safari + Zanzibar Combo
            </h3>
            <p className="text-white/70 max-w-2xl mx-auto mb-8">
              Combine the thrill of a Tanzania wildlife safari with the relaxation
              of Zanzibar&apos;s beautiful beaches. The perfect way to experience
              the best of both worlds.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact" className="btn-primary">
                Plan Your Trip
              </Link>
              <Link href="/itineraries/6-day-safari-zanzibar" className="btn-secondary">
                View Safari + Beach Package
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
