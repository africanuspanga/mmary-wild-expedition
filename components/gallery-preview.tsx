"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

const images = [
  { src: "/SERENGETI 1.jpg", alt: "Serengeti savannah" },
  { src: "/NGORONGORO.jpg", alt: "Ngorongoro Crater" },
  { src: "/beautiful-african-elephant.jpg", alt: "African elephant" },
  { src: "/KILI 1.jpg", alt: "Mount Kilimanjaro" },
  { src: "/istockphoto-1306316004-612x612.jpg", alt: "Zanzibar beach" },
  { src: "/african-leopard-sitting-tree-looking-around-jungle.jpg", alt: "Leopard in tree" },
  { src: "/SERENGETI 2.jpg", alt: "Safari game drive" },
  { src: "/wildlife.jpg", alt: "Tanzania wildlife" },
  { src: "/Big-Five-safaris-Tanzania.webp", alt: "Big Five safari" },
  { src: "/mnemba 1.jpg", alt: "Mnemba Island" },
  { src: "/colorful-balloons-soar-tranquil-african-landscape-generated-by-ai.jpg", alt: "Balloon safari" },
  { src: "/beautiful-shot-huge-rhinoceros-with-blurred-background.jpg", alt: "Rhinoceros" },
]

export default function GalleryPreview() {
  return (
    <section className="section-padding bg-white overflow-hidden">
      <div className="container-custom mb-10">
        <div className="text-center">
          <p className="text-brand-orange font-semibold text-sm tracking-wider uppercase mb-3">
            Gallery
          </p>
          <h2 className="heading-primary mb-4">Moments From the Wild</h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            Real moments from real adventures across Tanzania
          </p>
        </div>
      </div>

      {/* Scrolling Row 1 - left to right */}
      <div className="relative mb-4">
        <div className="flex gap-4 animate-scroll-left">
          {[...images.slice(0, 6), ...images.slice(0, 6)].map((img, i) => (
            <div
              key={i}
              className="relative w-72 h-48 shrink-0 rounded-xl overflow-hidden"
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover hover:scale-110 transition-transform duration-500"
                sizes="288px"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Scrolling Row 2 - right to left */}
      <div className="relative">
        <div className="flex gap-4 animate-scroll-right">
          {[...images.slice(6, 12), ...images.slice(6, 12)].map((img, i) => (
            <div
              key={i}
              className="relative w-72 h-48 shrink-0 rounded-xl overflow-hidden"
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover hover:scale-110 transition-transform duration-500"
                sizes="288px"
              />
            </div>
          ))}
        </div>
      </div>

      <div className="text-center mt-10">
        <Link
          href="/gallery"
          className="btn-outline group inline-flex items-center gap-2"
        >
          View Full Gallery
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    </section>
  )
}
