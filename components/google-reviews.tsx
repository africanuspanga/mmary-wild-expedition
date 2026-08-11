import Image from "next/image"
import { Star, ExternalLink } from "lucide-react"
import ReviewCarousel from "@/components/review-carousel"

const GOOGLE_REVIEW_URL =
  "https://www.google.com/search?kgmid=/g/11wfs5mg4g&hl=en-TZ&q=Mmary+Wild+Expedition&shem=epsd1,ltae&shndl=30&source=sh/x/loc/osrp/m5/1&kgs=5a5d276eeb696a82&utm_source=epsd1,ltae,sh/x/loc/osrp/m5/1"

const googleReviews = [
  {
    name: "Jennifer Küsters",
    initial: "J",
    color: "#E91E63",
    meta: "2 reviews · 6 photos",
    time: "6 months ago",
    text: "Our 2-day safari in Selous/Nyerere National Park was absolutely unforgettable. We saw so much more wildlife than we ever expected, and the guides put in an incredible amount of effort to make the experience special. From start to finish, we felt completely taken care of. The entire organization — from hotel pickup to flights and the return transfer — was perfectly arranged. Highly recommended!",
  },
  {
    name: "Rona Selles",
    initial: "R",
    color: "#8E24AA",
    meta: "Local Guide · 10 reviews · 10 photos",
    time: "10 months ago",
    text: "My cousin and I did the one day Safari with Mmary Wild Expedition and it was the best choice we could make. The communication and organization was on point and the Tour was great! Our guide explained everything, it was funny, lovely and we would recommend it for sure! Asante sana for this unforgettable experience 🙏❤️",
  },
  {
    name: "Claudia S",
    initial: "C",
    color: "#D81B60",
    meta: "2 reviews",
    time: "9 months ago",
    text: "I did a one day trip to Mikumi National Park. Was glad I could join a group, otherwise it would not have been possible. It was definitely worth its price. Andrew was a fantastic guide, very knowledgable and provided us with good sightings and good positions for viewing. We saw lions, a leopard, two herds of elefants at the waterhole and lots more. I have been to many self driving safaris and enjoyed profiting from the inside knowledge of the guides. I'd never have seen some sightings without a guide. Can definitely recommend the tour.",
  },
  {
    name: "Amy Matthews",
    initial: "A",
    color: "#795548",
    meta: "9 reviews",
    time: "a year ago",
    text: "This was an amazing Safari weekend. I would highly recommend. Very affordable price. The first day we went on Safari with our fantastic guide Peter who knew all of the great spots to see the big 5. We stayed at a lovely resort with terrific service, everyone was so pleasant. We went on a hiking day the next day with Paulo who was so informative and went at exactly the pace we wanted. And finished the evening with our cultural experience in a Masai village. Overall we were extremely happy with the tour and would recommend to anyone. Hussein was an highly organized and everything went so smoothly!!!!",
  },
  {
    name: "ines hamrouche",
    initial: "i",
    color: "#3949AB",
    meta: "2 reviews · 1 photo",
    time: "10 months ago",
    text: "The safari at mikumi national park was incredible. A real unforgettable experience from the pick up to the drop off, the team was so collaborative and the guides were so knowledgeable, super nice, and did there best so we can enjoy the most of it, the whole game drive was incredible. Won't hesitate to do it again in the future !",
  },
  {
    name: "Mariane Garcia",
    initial: "M",
    color: "#F4511E",
    meta: "1 review",
    time: "11 months ago",
    text: "We had an amazing safari to Mikumi National Park, Maasai village. We learnt alot from maasai people. Hussein is very professional and has a great team that provided us with the best service. Highly recommended!",
  },
]

function GoogleReviewCard({
  review,
}: {
  review: (typeof googleReviews)[number]
}) {
  return (
    <div className="bg-white rounded-2xl p-6 sm:p-7 shadow-md hover:shadow-xl transition-all duration-300 h-full flex flex-col border border-gray-100 hover:-translate-y-1">
      {/* Reviewer */}
      <div className="flex items-center gap-3 mb-4">
        <div
          className="w-11 h-11 rounded-full flex items-center justify-center text-white font-semibold text-lg shrink-0"
          style={{ backgroundColor: review.color }}
        >
          {review.initial}
        </div>
        <div className="min-w-0">
          <p className="font-semibold text-gray-900 text-sm truncate">
            {review.name}
          </p>
          <p className="text-gray-400 text-xs">{review.meta}</p>
        </div>
        {/* Google G */}
        <svg
          className="w-5 h-5 ml-auto shrink-0"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path
            fill="#4285F4"
            d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.27-4.74 3.27-8.1z"
          />
          <path
            fill="#34A853"
            d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84A11 11 0 0 0 12 23z"
          />
          <path
            fill="#FBBC05"
            d="M5.84 14.1a6.6 6.6 0 0 1 0-4.2V7.06H2.18a11 11 0 0 0 0 9.88l3.66-2.84z"
          />
          <path
            fill="#EA4335"
            d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15A11 11 0 0 0 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
          />
        </svg>
      </div>

      {/* Stars + time */}
      <div className="flex items-center gap-2 mb-3">
        <div className="flex gap-0.5">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} className="w-4 h-4 fill-[#FBBC05] text-[#FBBC05]" />
          ))}
        </div>
        <span className="text-gray-400 text-xs">{review.time}</span>
      </div>

      {/* Text */}
      <p className="text-gray-600 text-sm leading-relaxed flex-1">
        {review.text}
      </p>
    </div>
  )
}

export default function GoogleReviews() {
  return (
    <section className="section-padding bg-brand-sand relative overflow-hidden">
      <div className="container-custom relative">
        <div className="text-center mb-12">
          <p className="text-brand-orange font-semibold text-sm tracking-wider uppercase mb-3">
            Testimonials
          </p>
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="relative h-10 w-24 sm:h-12 sm:w-28">
              <Image
                src="/Google reviews logo.png"
                alt="Google Reviews"
                fill
                className="object-contain"
                sizes="112px"
              />
            </div>
          </div>
          <h2 className="heading-primary mb-4">What Our Guests Say on Google</h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            Real reviews from real travellers who explored Tanzania with Mmary
            Wild Expedition.
          </p>
        </div>

        <ReviewCarousel
          items={googleReviews.map((review) => (
            <GoogleReviewCard key={review.name} review={review} />
          ))}
        />

        {/* CTA */}
        <div className="text-center mt-12">
          <a
            href={GOOGLE_REVIEW_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary gap-2"
          >
            Leave a Review on Google
            <ExternalLink className="w-4 h-4" />
          </a>
          <p className="text-gray-400 text-xs mt-3">
            Visited us recently? We&rsquo;d love to hear about your experience
            on our Google Business Profile.
          </p>
        </div>
      </div>
    </section>
  )
}
