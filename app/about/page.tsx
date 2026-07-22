import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { Target, Eye, Heart, Shield, Leaf, Users, Star, Award } from "lucide-react"

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Mmary Wild Expedition — a trusted Tanzania-based tour company passionate about sharing Tanzania's wild beauty with the world.",
  alternates: { canonical: "/about" },
}

const values = [
  { icon: Heart, label: "Authenticity", description: "Genuine Tanzanian experiences that connect you to the real Africa" },
  { icon: Shield, label: "Safety", description: "Your security and comfort are our highest priority at all times" },
  { icon: Award, label: "Professionalism", description: "Expert guides and meticulous planning for flawless journeys" },
  { icon: Star, label: "Customer Satisfaction", description: "We go above and beyond to exceed your expectations" },
  { icon: Leaf, label: "Sustainability", description: "Responsible tourism that protects wildlife and habitats" },
  { icon: Users, label: "Community", description: "Supporting local communities through meaningful partnerships" },
]

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative h-[50vh] min-h-[350px] flex items-center justify-center">
        <Image
          src="/SERENGETI 2.jpg"
          alt="Safari in Tanzania"
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 hero-overlay" />
        <div className="relative z-10 text-center text-white px-4">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold mb-4">
            About Mmary Wild Expedition
          </h1>
          <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto">
            Passionate about sharing Tanzania&apos;s wild beauty with the world
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-brand-orange font-semibold text-sm tracking-wider uppercase mb-3">
                Our Story
              </p>
              <h2 className="heading-primary mb-6">Who We Are</h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  Mmary Wild Expedition was founded with a passion to share
                  Tanzania&apos;s incredible wildlife, landscapes, and culture with
                  travelers from around the world.
                </p>
                <p>
                  As a local Tanzanian tour operator, we bring deep knowledge,
                  authentic experiences, and professional service to every journey.
                  Our team of experienced guides knows the parks, the wildlife
                  behavior, and the hidden gems that make each safari truly special.
                </p>
                <p>
                  Our goal is simple: to create safe, unforgettable, and meaningful
                  travel experiences that connect travelers with the true spirit of
                  Africa.
                </p>
              </div>
            </div>
            <div className="relative rounded-2xl overflow-hidden shadow-2xl h-[400px]">
              <Image
                src="/Tanzania-safari-tours-1024x682.jpg"
                alt="Mmary Wild Expedition team"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-padding bg-brand-sand">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl p-8 shadow-md">
              <div className="w-14 h-14 rounded-xl bg-brand-orange flex items-center justify-center mb-5">
                <Target className="w-7 h-7 text-white" />
              </div>
              <h3 className="heading-secondary mb-4">Our Mission</h3>
              <p className="text-gray-600 leading-relaxed">
                To provide exceptional safari and travel experiences in Tanzania
                while promoting responsible tourism, conservation, and community
                development. We believe every journey should leave a positive
                impact on both the traveler and the places they visit.
              </p>
            </div>
            <div className="bg-white rounded-2xl p-8 shadow-md">
              <div className="w-14 h-14 rounded-xl bg-brand-blue flex items-center justify-center mb-5">
                <Eye className="w-7 h-7 text-white" />
              </div>
              <h3 className="heading-secondary mb-4">Our Vision</h3>
              <p className="text-gray-600 leading-relaxed">
                To become one of Tanzania&apos;s most trusted and respected safari
                companies known for authentic, safe, and unforgettable adventures.
                We aim to be the bridge that connects the world to the beauty and
                wonder of East Africa.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center mb-14">
            <p className="text-brand-orange font-semibold text-sm tracking-wider uppercase mb-3">
              What Drives Us
            </p>
            <h2 className="heading-primary">Our Values</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((value) => (
              <div
                key={value.label}
                className="text-center p-6 rounded-2xl hover:bg-brand-sand transition-colors"
              >
                <div className="w-14 h-14 rounded-xl bg-brand-orange/10 flex items-center justify-center mx-auto mb-4">
                  <value.icon className="w-7 h-7 text-brand-orange" />
                </div>
                <h3 className="font-heading font-bold text-lg text-brand-blue mb-2">
                  {value.label}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-brand-blue text-center">
        <div className="container-custom">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-4">
            Ready to Experience Tanzania?
          </h2>
          <p className="text-white/70 text-lg mb-8 max-w-xl mx-auto">
            Let us help you plan the safari adventure of a lifetime.
          </p>
          <Link href="/contact" className="btn-primary text-lg">
            Plan Your Safari
          </Link>
        </div>
      </section>
    </>
  )
}
