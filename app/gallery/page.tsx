import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Browse stunning photos from our Tanzania safari adventures, Zanzibar beaches, and Kilimanjaro treks.",
  alternates: { canonical: "/gallery" },
}

const images = [
  { src: "/SERENGETI 1.jpg", alt: "Serengeti savannah landscape", caption: "Serengeti National Park" },
  { src: "/NGORONGORO.jpg", alt: "Ngorongoro Crater", caption: "Ngorongoro Crater" },
  { src: "/SERENGETI 2.jpg", alt: "Safari vehicle in Serengeti", caption: "Safari Game Drive" },
  { src: "/beautiful-african-elephant.jpg", alt: "African elephant", caption: "Tarangire Elephants" },
  { src: "/Big-Five-safaris-Tanzania.webp", alt: "Big Five safari", caption: "Big Five Safari" },
  { src: "/african-leopard-sitting-tree-looking-around-jungle.jpg", alt: "Leopard in tree", caption: "Leopard Sighting" },
  { src: "/KILI 1.jpg", alt: "Mount Kilimanjaro", caption: "Mount Kilimanjaro" },
  { src: "/istockphoto-1306316004-612x612.jpg", alt: "Zanzibar beach", caption: "Zanzibar Paradise" },
  { src: "/beautiful-shot-huge-rhinoceros-with-blurred-background.jpg", alt: "Rhinoceros", caption: "Black Rhinoceros" },
  { src: "/wildlife.jpg", alt: "Tanzania wildlife", caption: "Wildlife Encounter" },
  { src: "/Tanzania-safari-tours-1024x682.jpg", alt: "Safari tour", caption: "Safari Experience" },
  { src: "/colorful-balloons-soar-tranquil-african-landscape-generated-by-ai.jpg", alt: "Hot air balloons over Africa", caption: "Balloon Safari" },
  { src: "/istockphoto-589581306-612x612.jpg", alt: "Cultural experience", caption: "Cultural Tour" },
  { src: "/istockphoto-939498916-612x612.jpg", alt: "Mountain trek", caption: "Mountain Trekking" },
  { src: "/wildlife phtogra[hy.jpg", alt: "Wildlife photography", caption: "Wildlife Photography" },
]

export default function GalleryPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative h-[40vh] min-h-[280px] flex items-center justify-center">
        <Image
          src="/wildlife.jpg"
          alt="Tanzania wildlife gallery"
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 hero-overlay" />
        <div className="relative z-10 text-center text-white px-4">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold mb-4">
            Gallery
          </h1>
          <p className="text-lg text-white/80">
            Moments captured from our Tanzania adventures
          </p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
            {images.map((img, i) => (
              <div
                key={i}
                className="break-inside-avoid rounded-2xl overflow-hidden shadow-md group relative"
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  width={600}
                  height={400}
                  className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                  <p className="text-white font-heading font-semibold text-sm">
                    {img.caption}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-14">
            <p className="text-gray-600 mb-4">
              Want to create your own unforgettable moments?
            </p>
            <Link href="/contact" className="btn-primary">
              Plan Your Safari
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
