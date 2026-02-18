"use client"

import { MapPin, Shield, Users, Headphones } from "lucide-react"

const badges = [
  {
    icon: MapPin,
    title: "Local Tanzanian Operator",
    description:
      "Born and raised in Tanzania, we know every hidden gem, seasonal migration pattern, and secret sunset spot that guidebooks miss.",
    gradient: "from-brand-orange/10 to-brand-orange/5",
    iconBg: "bg-brand-orange/10",
    iconColor: "text-brand-orange",
  },
  {
    icon: Shield,
    title: "Professional Safari Guides",
    description:
      "Our certified guides bring decades of field experience, wildlife knowledge, and a genuine passion for sharing Tanzania with the world.",
    gradient: "from-brand-blue/10 to-brand-blue/5",
    iconBg: "bg-brand-blue/10",
    iconColor: "text-brand-blue",
  },
  {
    icon: Users,
    title: "Tailor-Made Experiences",
    description:
      "No cookie-cutter tours here. Every itinerary is handcrafted around your interests, pace, and travel style — from honeymoons to family adventures.",
    gradient: "from-brand-orange-light/10 to-brand-orange-light/5",
    iconBg: "bg-brand-orange-light/10",
    iconColor: "text-brand-orange",
  },
  {
    icon: Headphones,
    title: "24/7 Dedicated Support",
    description:
      "From the moment you enquire to the day you fly home, our team is available around the clock to handle every detail and answer every question.",
    gradient: "from-emerald-500/10 to-emerald-500/5",
    iconBg: "bg-emerald-500/10",
    iconColor: "text-emerald-600",
  },
]

export default function TrustBadges() {
  return (
    <section className="section-padding bg-white relative overflow-hidden">
      {/* Subtle background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-orange/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-blue/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

      <div className="container-custom relative">
        <div className="text-center mb-14">
          <p className="text-brand-orange font-semibold text-sm tracking-wider uppercase mb-3">
            Why Travel With Us
          </p>
          <h2 className="heading-primary mb-4">
            Your Safari, Our Expertise
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto leading-relaxed">
            We combine deep local knowledge with world-class service to deliver
            safari experiences that go beyond the ordinary.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {badges.map((badge) => (
            <div
              key={badge.title}
              className={`group relative bg-gradient-to-br ${badge.gradient} rounded-2xl p-6 sm:p-8 border border-gray-100 hover:border-brand-orange/20 transition-all duration-500 hover:shadow-xl hover:shadow-brand-orange/5 hover:-translate-y-1`}
            >
              <div
                className={`${badge.iconBg} w-14 h-14 rounded-2xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}
              >
                <badge.icon className={`w-7 h-7 ${badge.iconColor}`} />
              </div>
              <h3 className="font-heading font-bold text-brand-blue text-lg mb-3">
                {badge.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {badge.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
