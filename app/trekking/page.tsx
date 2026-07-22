import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { Mountain, Clock, TrendingUp, Shield } from "lucide-react"

export const metadata: Metadata = {
  title: "Mountain Trekking",
  description:
    "Climb Mount Kilimanjaro — Africa's highest peak — and other stunning Tanzanian mountains with experienced guides from Mmary Wild Expedition.",
  alternates: { canonical: "/trekking" },
}

const treks = [
  {
    name: "Mount Kilimanjaro",
    subtitle: "Africa's Highest Peak — 5,895m",
    description:
      "Conquer the Roof of Africa on one of several routes ranging from 5 to 9 days. Experience five distinct climate zones from rainforest to arctic summit.",
    image: "/KILI 1.jpg",
    routes: ["Marangu Route (5-6 days)", "Machame Route (6-7 days)", "Lemosho Route (7-8 days)", "Rongai Route (6-7 days)"],
    difficulty: "Moderate to Challenging",
  },
  {
    name: "Mount Meru",
    subtitle: "Tanzania's Second Highest Peak — 4,566m",
    description:
      "A stunning trek through Arusha National Park with incredible wildlife sightings and panoramic views of Kilimanjaro. Perfect acclimatization for Kilimanjaro climbers.",
    image: "/istockphoto-939498916-612x612.jpg",
    routes: ["3-Day Trek", "4-Day Trek"],
    difficulty: "Moderate",
  },
]

export default function TrekkingPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative h-[55vh] min-h-[400px] flex items-center justify-center">
        <Image
          src="/KILI 1.jpg"
          alt="Mount Kilimanjaro"
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 hero-overlay" />
        <div className="relative z-10 text-center text-white px-4">
          <p className="text-brand-orange-light font-semibold text-sm tracking-wider uppercase mb-4">
            Mountain Adventures
          </p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold mb-4">
            Mountain Trekking
          </h1>
          <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto">
            Climb Africa&apos;s highest peaks with experienced local mountain guides
          </p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom">
          {/* Trust points */}
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6 mb-16">
            {[
              { icon: Mountain, label: "Experienced Mountain Guides" },
              { icon: Shield, label: "Safety First Approach" },
              { icon: Clock, label: "Multiple Route Options" },
              { icon: TrendingUp, label: "High Summit Success Rate" },
            ].map((item) => (
              <div key={item.label} className="text-center">
                <div className="w-14 h-14 rounded-xl bg-brand-orange/10 flex items-center justify-center mx-auto mb-3">
                  <item.icon className="w-7 h-7 text-brand-orange" />
                </div>
                <p className="font-heading font-semibold text-brand-blue text-sm">
                  {item.label}
                </p>
              </div>
            ))}
          </div>

          {/* Treks */}
          <div className="space-y-12">
            {treks.map((trek, idx) => (
              <div
                key={trek.name}
                className={`grid lg:grid-cols-2 gap-10 items-center ${
                  idx % 2 ? "lg:flex-row-reverse" : ""
                }`}
              >
                <div className={idx % 2 ? "lg:order-2" : ""}>
                  <div className="relative h-[350px] rounded-2xl overflow-hidden shadow-xl">
                    <Image
                      src={trek.image}
                      alt={trek.name}
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                    />
                  </div>
                </div>
                <div className={idx % 2 ? "lg:order-1" : ""}>
                  <h2 className="heading-primary mb-2">{trek.name}</h2>
                  <p className="text-brand-orange font-semibold mb-4">
                    {trek.subtitle}
                  </p>
                  <p className="text-gray-600 leading-relaxed mb-6">
                    {trek.description}
                  </p>
                  <div className="mb-6">
                    <p className="font-semibold text-brand-blue text-sm mb-2">
                      Available Routes:
                    </p>
                    <ul className="space-y-1.5">
                      {trek.routes.map((route) => (
                        <li key={route} className="flex items-center gap-2 text-gray-600 text-sm">
                          <Mountain className="w-4 h-4 text-brand-orange" />
                          {route}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <p className="text-sm text-gray-500 mb-6">
                    Difficulty: <span className="font-semibold text-brand-blue">{trek.difficulty}</span>
                  </p>
                  <Link href="/contact" className="btn-primary">
                    Inquire About This Trek
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-brand-blue text-center">
        <div className="container-custom">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-4">
            Ready to Reach the Summit?
          </h2>
          <p className="text-white/70 text-lg mb-8 max-w-xl mx-auto">
            Contact us to plan your Kilimanjaro or Mount Meru trekking adventure.
          </p>
          <Link href="/contact" className="btn-primary text-lg">
            Plan Your Trek
          </Link>
        </div>
      </section>
    </>
  )
}
