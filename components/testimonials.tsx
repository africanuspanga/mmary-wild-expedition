"use client"

import { useState, useEffect, useCallback } from "react"
import Image from "next/image"
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react"

const reviews = [
  {
    name: "Giulia Ferretti",
    country: "Italy",
    flag: "🇮🇹",
    text: "We spent seven days in Serengeti and Ngorongoro with Mmary and it honestly exceeded every expectation. Our guide Baraka spotted a leopard resting in a tree that everyone else drove past. The camps were comfortable, the food was surprisingly great, and the whole trip felt personal — not like a conveyor belt tour. Already telling all our friends back in Milano.",
    rating: 5,
  },
  {
    name: "Thomas Richter",
    country: "Germany",
    flag: "🇩🇪",
    text: "I usually organise trips myself, but Tanzania felt complex so I trusted Mmary. Best decision. Everything ran like clockwork — airport transfers, parks, lodges, even a surprise bush breakfast. The Ngorongoro Crater was unreal, we saw rhino within the first hour. Very professional team and great value for what you get.",
    rating: 5,
  },
  {
    name: "Rachel Kim-Nguyen",
    country: "United States",
    flag: "🇺🇸",
    text: "My husband and I booked a 5-day northern circuit safari for our anniversary. Mmary customised it perfectly — extra time at Serengeti, a sunset stop near Lake Manyara, and a lodge with a view that made us cry. Our guide was so knowledgeable and patient. This was not a tourist trap, it was the real deal.",
    rating: 5,
  },
  {
    name: "Yuki Tanaka",
    country: "Japan",
    flag: "🇯🇵",
    text: "I was nervous about travelling solo in East Africa but the Mmary team made me feel safe from day one. The communication before the trip was excellent, and on the ground everything was seamless. Tarangire was my personal favourite — elephants everywhere. I will carry these memories for the rest of my life.",
    rating: 5,
  },
  {
    name: "Anders Holst",
    country: "Denmark",
    flag: "🇩🇰",
    text: "Third time in Africa but first time in Tanzania. Mmary put together a Serengeti–Zanzibar combo that was perfect. The safari part was thrilling — wildebeest crossings, lions hunting at dusk — and then Zanzibar was pure relaxation. The transition between bush and beach was handled smoothly. Highly recommend.",
    rating: 5,
  },
  {
    name: "Linnéa Bergström",
    country: "Sweden",
    flag: "🇸🇪",
    text: "We travelled as a family with two kids under 10 and Mmary handled it beautifully. They suggested family-friendly lodges, shorter drives, and activities the children loved. Watching our daughter see a giraffe for the first time up close was priceless. Genuine people who clearly love what they do. Tack så mycket!",
    rating: 5,
  },
]

const partnerLogos = [
  { src: "/tours reccomendation /tripadvisor-logo-vector-png-trip-advisor-logo-png-720.webp", alt: "TripAdvisor" },
  { src: "/tours reccomendation /google-reviews-logo.png", alt: "Google Reviews" },
  { src: "/tours reccomendation /get-your-guide-old6003.logowik.com-removebg-preview.png", alt: "GetYourGuide" },
  { src: "/tours reccomendation /Trustpilot4-removebg-preview.png", alt: "Trustpilot" },
  { src: "/tours reccomendation /Tanzania-tourist-board.jpg", alt: "Tanzania Tourist Board" },
  { src: "/tours reccomendation /association_for_the_promotion_of_tourism_to_africa_small-e1605455307548.jpg", alt: "APTA" },
]

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)
  const [touchStart, setTouchStart] = useState(0)
  const [touchEnd, setTouchEnd] = useState(0)

  // Number of cards visible at once
  const getVisibleCount = () => {
    if (typeof window === "undefined") return 3
    if (window.innerWidth < 640) return 1
    if (window.innerWidth < 1024) return 2
    return 3
  }

  const [visibleCount, setVisibleCount] = useState(3)

  useEffect(() => {
    const updateCount = () => setVisibleCount(getVisibleCount())
    updateCount()
    window.addEventListener("resize", updateCount)
    return () => window.removeEventListener("resize", updateCount)
  }, [])

  const maxIndex = reviews.length - visibleCount

  const next = useCallback(() => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1))
  }, [maxIndex])

  const prev = () => {
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1))
  }

  // Auto-scroll
  useEffect(() => {
    if (!isAutoPlaying) return
    const timer = setInterval(next, 4000)
    return () => clearInterval(timer)
  }, [isAutoPlaying, next])

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.targetTouches[0].clientX)
    setIsAutoPlaying(false)
  }

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX)
  }

  const handleTouchEnd = () => {
    if (touchStart - touchEnd > 50) next()
    if (touchEnd - touchStart > 50) prev()
    setTimeout(() => setIsAutoPlaying(true), 8000)
  }

  return (
    <section className="section-padding bg-brand-sand relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-10 left-10 text-brand-orange/5">
        <Quote className="w-48 h-48" />
      </div>
      <div className="absolute bottom-10 right-10 text-brand-blue/5 rotate-180">
        <Quote className="w-48 h-48" />
      </div>

      <div className="container-custom relative">
        <div className="text-center mb-14">
          <p className="text-brand-orange font-semibold text-sm tracking-wider uppercase mb-3">
            Testimonials
          </p>
          <h2 className="heading-primary mb-4">What Our Travellers Say</h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            Real stories from real travellers who explored Tanzania with us.
          </p>
        </div>

        {/* Carousel */}
        <div className="relative">
          {/* Navigation Buttons */}
          <button
            onClick={() => { prev(); setIsAutoPlaying(false); setTimeout(() => setIsAutoPlaying(true), 8000) }}
            className="absolute -left-3 sm:-left-5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-12 sm:h-12 bg-white rounded-full shadow-lg flex items-center justify-center text-brand-blue hover:text-brand-orange hover:shadow-xl transition-all"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={() => { next(); setIsAutoPlaying(false); setTimeout(() => setIsAutoPlaying(true), 8000) }}
            className="absolute -right-3 sm:-right-5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-12 sm:h-12 bg-white rounded-full shadow-lg flex items-center justify-center text-brand-blue hover:text-brand-orange hover:shadow-xl transition-all"
            aria-label="Next testimonial"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Cards Container */}
          <div
            className="overflow-hidden mx-4 sm:mx-8"
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{
                transform: `translateX(-${currentIndex * (100 / visibleCount)}%)`,
              }}
            >
              {reviews.map((review) => (
                <div
                  key={review.name}
                  className="flex-shrink-0 px-2 sm:px-3"
                  style={{ width: `${100 / visibleCount}%` }}
                >
                  <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-md hover:shadow-xl transition-all duration-300 h-full flex flex-col border border-gray-100 group hover:-translate-y-1">
                    {/* Stars */}
                    <div className="flex gap-0.5 mb-4">
                      {Array.from({ length: review.rating }).map((_, i) => (
                        <Star
                          key={i}
                          className="w-4 h-4 fill-brand-orange text-brand-orange"
                        />
                      ))}
                    </div>

                    {/* Quote */}
                    <p className="text-gray-600 text-sm leading-relaxed mb-6 flex-1">
                      &ldquo;{review.text}&rdquo;
                    </p>

                    {/* Reviewer */}
                    <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
                      <div className="w-11 h-11 rounded-full bg-gradient-to-br from-brand-sand to-brand-orange/10 flex items-center justify-center text-2xl border-2 border-white shadow-sm">
                        {review.flag}
                      </div>
                      <div>
                        <p className="font-heading font-semibold text-brand-blue text-sm">
                          {review.name}
                        </p>
                        <p className="text-gray-400 text-xs flex items-center gap-1.5">
                          <span>{review.flag}</span>
                          {review.country}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Dots */}
          <div className="flex justify-center gap-2 mt-8">
            {Array.from({ length: maxIndex + 1 }).map((_, i) => (
              <button
                key={i}
                onClick={() => { setCurrentIndex(i); setIsAutoPlaying(false); setTimeout(() => setIsAutoPlaying(true), 8000) }}
                className={`transition-all duration-300 rounded-full ${
                  i === currentIndex
                    ? "w-8 h-2.5 bg-brand-orange"
                    : "w-2.5 h-2.5 bg-brand-blue/20 hover:bg-brand-blue/40"
                }`}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Partner logos */}
        <div className="text-center mt-16 pt-12 border-t border-gray-200/60">
          <p className="text-gray-500 text-sm font-medium mb-8 uppercase tracking-wider">
            Trusted & Recommended By
          </p>
          <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-10">
            {partnerLogos.map((logo) => (
              <div
                key={logo.alt}
                className="relative h-10 sm:h-12 w-20 sm:w-28 hover:scale-110 transition-transform duration-300"
              >
                <Image
                  src={logo.src}
                  alt={logo.alt}
                  fill
                  className="object-contain"
                  sizes="112px"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
