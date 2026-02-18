import Link from "next/link"
import Image from "next/image"
import { Binoculars, Palmtree, Mountain, Users, ArrowRight } from "lucide-react"

const experiences = [
  {
    icon: Binoculars,
    title: "Wildlife Safaris",
    description: "Witness the Big Five and the Great Migration across Serengeti, Ngorongoro, Tarangire, and beyond.",
    image: "/SERENGETI 2.jpg",
    href: "/itineraries",
  },
  {
    icon: Palmtree,
    title: "Zanzibar Holidays",
    description: "Unwind on pristine white-sand beaches with turquoise waters and explore Stone Town's rich heritage.",
    image: "/istockphoto-1306316004-612x612.jpg",
    href: "/zanzibar",
  },
  {
    icon: Mountain,
    title: "Mountain Trekking",
    description: "Conquer Mount Kilimanjaro, the highest free-standing mountain in the world, with expert guides.",
    image: "/KILI 1.jpg",
    href: "/trekking",
  },
  {
    icon: Users,
    title: "Cultural Tours",
    description: "Connect with Maasai communities and experience the vibrant traditions of authentic Tanzanian life.",
    image: "/istockphoto-589581306-612x612.jpg",
    href: "/itineraries",
  },
]

export default function TopExperiences() {
  return (
    <section className="section-padding bg-brand-sand">
      <div className="container-custom">
        <div className="text-center mb-14">
          <p className="text-brand-orange font-semibold text-sm tracking-wider uppercase mb-3">
            What We Offer
          </p>
          <h2 className="heading-primary mb-4">Our Top Experiences</h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            Handcrafted adventures that bring you closer to the heart of Tanzania
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {experiences.map((exp) => (
            <Link
              key={exp.title}
              href={exp.href}
              className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-500 hover:-translate-y-1 border border-gray-100"
            >
              <div className="relative h-48 sm:h-52 overflow-hidden">
                <Image
                  src={exp.image}
                  alt={exp.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                <div className="absolute bottom-3 left-3 w-10 h-10 rounded-xl bg-brand-orange/90 backdrop-blur-sm flex items-center justify-center">
                  <exp.icon className="w-5 h-5 text-white" />
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-heading font-bold text-base sm:text-lg text-brand-blue mb-2 group-hover:text-brand-orange transition-colors">
                  {exp.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-3">
                  {exp.description}
                </p>
                <span className="inline-flex items-center gap-1 text-sm font-medium text-brand-orange opacity-0 group-hover:opacity-100 transition-opacity">
                  Learn More
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link href="/itineraries" className="btn-outline group inline-flex items-center gap-2">
            View All Itineraries
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  )
}
