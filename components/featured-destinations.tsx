import Link from "next/link"
import Image from "next/image"
import { ArrowRight } from "lucide-react"

const featured = [
  {
    name: "Serengeti National Park",
    tag: "Great Migration",
    image: "/SERENGETI 1.jpg",
    href: "/destinations/serengeti",
  },
  {
    name: "Ngorongoro Crater",
    tag: "Eighth Wonder",
    image: "/NGORONGORO.jpg",
    href: "/destinations/ngorongoro",
  },
  {
    name: "Tarangire National Park",
    tag: "Elephant Paradise",
    image: "/beautiful-african-elephant.jpg",
    href: "/destinations/tarangire",
  },
  {
    name: "Ruaha National Park",
    tag: "Hidden Wilderness",
    image: "/african-leopard-sitting-tree-looking-around-jungle.jpg",
    href: "/destinations/ruaha",
  },
  {
    name: "Zanzibar Island",
    tag: "Tropical Paradise",
    image: "/istockphoto-1306316004-612x612.jpg",
    href: "/destinations/zanzibar",
  },
  {
    name: "Mount Kilimanjaro",
    tag: "Roof of Africa",
    image: "/KILI 1.jpg",
    href: "/destinations/kilimanjaro",
  },
]

export default function FeaturedDestinations() {
  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="text-center mb-14">
          <p className="text-brand-orange font-semibold text-sm tracking-wider uppercase mb-3">
            Where to Go
          </p>
          <h2 className="heading-primary mb-4">Featured Destinations</h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            From the endless plains of Serengeti to the spice-scented shores of Zanzibar
          </p>
        </div>

        {/* Bento-style grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {featured.map((dest, i) => (
            <Link
              key={dest.name}
              href={dest.href}
              className={`group relative overflow-hidden rounded-2xl shadow-lg ${
                i === 0 ? "sm:col-span-2 lg:col-span-2 h-72 sm:h-80" : "h-64 sm:h-72"
              }`}
            >
              <Image
                src={dest.image}
                alt={dest.name}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes={i === 0 ? "(max-width: 1024px) 100vw, 66vw" : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
              <div className="absolute inset-0 bg-brand-blue/0 group-hover:bg-brand-blue/20 transition-colors duration-500" />

              <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6">
                <span className="inline-block bg-brand-orange/90 backdrop-blur-sm text-white text-xs font-semibold px-3 py-1 rounded-full mb-2">
                  {dest.tag}
                </span>
                <div className="flex items-end justify-between">
                  <h3 className="font-heading font-bold text-lg sm:text-xl text-white group-hover:text-brand-orange-light transition-colors">
                    {dest.name}
                  </h3>
                  <div className="w-9 h-9 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-2 group-hover:translate-x-0">
                    <ArrowRight className="w-4 h-4 text-white" />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link href="/destinations" className="btn-outline group inline-flex items-center gap-2">
            Explore All Destinations
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  )
}
