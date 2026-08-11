"use client"

import { useState, useEffect, useCallback } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"

/**
 * Shared auto-playing review carousel.
 * Shows 3 cards at a time on desktop, 2 on tablet, 1 on mobile.
 */
export default function ReviewCarousel({
  items,
  accent = "orange",
}: {
  items: React.ReactNode[]
  accent?: "orange" | "green"
}) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)
  const [touchStart, setTouchStart] = useState(0)
  const [touchEnd, setTouchEnd] = useState(0)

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

  const maxIndex = Math.max(0, items.length - visibleCount)

  const next = useCallback(() => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1))
  }, [maxIndex])

  const prev = () => {
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1))
  }

  // Auto-scroll
  useEffect(() => {
    if (!isAutoPlaying || items.length <= visibleCount) return
    const timer = setInterval(next, 4000)
    return () => clearInterval(timer)
  }, [isAutoPlaying, next, items.length, visibleCount])

  const pauseThenResume = () => {
    setIsAutoPlaying(false)
    setTimeout(() => setIsAutoPlaying(true), 8000)
  }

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

  const dotActive =
    accent === "green" ? "bg-[#00AA6C]" : "bg-brand-orange"

  return (
    <div className="relative">
      {/* Navigation Buttons */}
      {items.length > visibleCount && (
        <>
          <button
            onClick={() => { prev(); pauseThenResume() }}
            className="absolute -left-3 sm:-left-5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-12 sm:h-12 bg-white rounded-full shadow-lg flex items-center justify-center text-brand-blue hover:text-brand-orange hover:shadow-xl transition-all"
            aria-label="Previous reviews"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={() => { next(); pauseThenResume() }}
            className="absolute -right-3 sm:-right-5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-12 sm:h-12 bg-white rounded-full shadow-lg flex items-center justify-center text-brand-blue hover:text-brand-orange hover:shadow-xl transition-all"
            aria-label="Next reviews"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </>
      )}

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
          {items.map((item, i) => (
            <div
              key={i}
              className="flex-shrink-0 px-2 sm:px-3"
              style={{ width: `${100 / visibleCount}%` }}
            >
              {item}
            </div>
          ))}
        </div>
      </div>

      {/* Dots */}
      {items.length > visibleCount && (
        <div className="flex justify-center gap-2 mt-8">
          {Array.from({ length: maxIndex + 1 }).map((_, i) => (
            <button
              key={i}
              onClick={() => { setCurrentIndex(i); pauseThenResume() }}
              className={`transition-all duration-300 rounded-full ${
                i === currentIndex
                  ? `w-8 h-2.5 ${dotActive}`
                  : "w-2.5 h-2.5 bg-brand-blue/20 hover:bg-brand-blue/40"
              }`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  )
}
