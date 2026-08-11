import Image from "next/image"
import { ExternalLink } from "lucide-react"
import ReviewCarousel from "@/components/review-carousel"

const TRIPADVISOR_REVIEW_URL =
  "https://www.tripadvisor.com/UserReviewEdit-g293748-d34483474-MMARY_WILD_EXPEDITION-Dar_es_Salaam_Dar_Es_Salaam_Region.html"

const tripAdvisorReviews = [
  {
    name: "Ashea V",
    location: "Italy · 1 contribution",
    title: "Safari",
    tripType: "Jun 2026 • Friends",
    text: "Our safari with Mmary Wild Expedition exceeded our expectations, from the first day we met to the end. Whenever you are planning for safari to Tanzania this is the right company 🥰",
  },
  {
    name: "Ingrid L",
    location: "Norway · 3 contributions",
    title: "Amazing Mikumi safari",
    tripType: "May 2026 • Couples",
    text: "We booked a two day safari to Mikumi with Mmary Wild Expedition and everything was perfect from start to finish. The guide was knowledgeable and friendly, the car was comfortable and we saw lions, elephants and giraffes up close. Great value for money — we would book with them again without hesitation.",
  },
  {
    name: "Erik S",
    location: "Sweden · 5 contributions",
    title: "Best safari company in Tanzania",
    tripType: "Apr 2026 • Family",
    text: "Travelling with two teenagers is not always easy, but the Mmary team made our Nyerere safari smooth and unforgettable. Boat safari on the Rufiji river, incredible wildlife and a guide who truly cared about our experience. Communication before the trip was fast and professional. Highly recommended!",
  },
]

function TripAdvisorBubbles() {
  return (
    <div className="flex gap-1 mb-3">
      {Array.from({ length: 5 }).map((_, i) => (
        <span
          key={i}
          className="w-4 h-4 rounded-full bg-[#00AA6C] inline-block"
          aria-hidden="true"
        />
      ))}
      <span className="sr-only">5 out of 5 bubbles</span>
    </div>
  )
}

function TripAdvisorCard({
  review,
}: {
  review: (typeof tripAdvisorReviews)[number]
}) {
  return (
    <div className="bg-white rounded-2xl p-6 sm:p-7 shadow-md hover:shadow-xl transition-all duration-300 h-full flex flex-col border border-gray-100 hover:-translate-y-1">
      {/* Reviewer */}
      <div className="flex items-center gap-3 mb-4">
        <div className="w-11 h-11 rounded-full bg-[#00AA6C]/10 flex items-center justify-center text-[#00AA6C] font-semibold text-lg shrink-0 border border-[#00AA6C]/20">
          {review.name.charAt(0)}
        </div>
        <div className="min-w-0">
          <p className="font-semibold text-gray-900 text-sm truncate">
            {review.name}
          </p>
          <p className="text-gray-400 text-xs">{review.location}</p>
        </div>
      </div>

      <TripAdvisorBubbles />

      {/* Title + trip info */}
      <p className="font-semibold text-gray-900 text-sm mb-1">
        {review.title}
      </p>
      <p className="text-gray-400 text-xs mb-3">{review.tripType}</p>

      {/* Text */}
      <p className="text-gray-600 text-sm leading-relaxed flex-1">
        {review.text}
      </p>
    </div>
  )
}

export default function TripAdvisorReviews() {
  return (
    <section className="section-padding bg-brand-cream relative overflow-hidden">
      <div className="container-custom relative">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="relative h-8 w-40 sm:h-10 sm:w-48">
              <Image
                src="/tripadvisor-logo.png"
                alt="TripAdvisor"
                fill
                className="object-contain"
                sizes="192px"
              />
            </div>
          </div>
          <h2 className="heading-primary mb-4">
            What Our Guests Say on TripAdvisor
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            Rated Excellent by travellers on the world&rsquo;s largest travel
            platform.
          </p>
        </div>

        <ReviewCarousel
          accent="green"
          items={tripAdvisorReviews.map((review) => (
            <TripAdvisorCard key={review.name} review={review} />
          ))}
        />

        {/* CTA */}
        <div className="text-center mt-12">
          <a
            href={TRIPADVISOR_REVIEW_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-[#00AA6C] text-white font-semibold rounded-full hover:bg-[#008f5b] transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
          >
            Leave a Review on TripAdvisor
            <ExternalLink className="w-4 h-4" />
          </a>
          <p className="text-gray-400 text-xs mt-3">
            Your review helps other travellers discover authentic Tanzanian
            adventures.
          </p>
        </div>
      </div>
    </section>
  )
}
