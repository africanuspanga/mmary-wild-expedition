import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { Clock, MapPin, Star, ArrowRight } from "lucide-react"
import BookNowButton from "@/components/book-now-button"

export const metadata: Metadata = {
  title: "Zanzibar Beach Holidays",
  description:
    "Relax on Zanzibar's white sand beaches and crystal clear waters. Enjoy snorkeling, cultural tours, and luxury beach resorts with Mmary Wild Expedition.",
  alternates: { canonical: "/zanzibar" },
}

const tours = [
  {
    title: "Mnemba Island Snorkeling",
    image: "/mnemba 1.jpg",
    description:
      "Dive into the turquoise waters surrounding Mnemba Atoll, one of East Africa's top snorkeling spots. Swim alongside tropical fish, sea turtles, and dolphins in a protected marine reserve that feels like your own private paradise.",
    duration: "Half Day",
    highlight: "Marine Paradise",
  },
  {
    title: "Nakupenda Sandbank",
    image: "/Nakupenda sandbank.webp",
    description:
      "Step onto a disappearing island of pure white sand rising from the Indian Ocean. Nakupenda, meaning 'I love you' in Swahili, is a breathtaking sandbank where you can swim in crystal clear shallows and enjoy a fresh seafood lunch surrounded by nothing but ocean.",
    duration: "Full Day",
    highlight: "Disappearing Island",
  },
  {
    title: "Prison Island Adventure",
    image: "/Prison-Island-Tour-3-845x684.webp",
    description:
      "Visit the historic Changuu Island, home to giant Aldabra tortoises that are over 100 years old. Explore the island's fascinating history, from its days as a quarantine station to its beautiful coral reefs perfect for snorkeling.",
    duration: "Half Day",
    highlight: "Giant Tortoises",
  },
  {
    title: "Sunset Dhow Cruise",
    image: "/sunset 1.jpg",
    description:
      "Sail on a traditional wooden dhow as the sky transforms into shades of gold, orange, and crimson over the Indian Ocean. Sip on fresh juice, enjoy Swahili snacks, and let the gentle waves rock you into the most magical evening of your trip.",
    duration: "2-3 Hours",
    highlight: "Golden Hour Magic",
  },
  {
    title: "Mangapwani Slave Caves",
    image: "/Mangapwani Slave Cave.jpg",
    description:
      "Journey through one of Zanzibar's most powerful historical sites. The Mangapwani caves tell the story of the island's role in the East African slave trade, with underground chambers and a coral cavern that opens to the ocean. A deeply moving and educational experience.",
    duration: "Half Day",
    highlight: "Living History",
  },
  {
    title: "Safari Blue Ocean Tour",
    image: "/Safari blue 1.jpg",
    description:
      "The ultimate Zanzibar sea adventure. Sail through mangrove channels, snorkel over vibrant coral gardens, explore a sandbank, swim in a natural lagoon, and feast on a seafood barbecue on a secluded beach. This full day on the water is pure joy.",
    duration: "Full Day",
    highlight: "Best Seller",
  },
  {
    title: "Kizimkazi Dolphin Tour",
    image: "/Kizimkazi dolphins.webp",
    description:
      "Head to the southern tip of Zanzibar for a once in a lifetime encounter with bottlenose and humpback dolphins in their natural habitat. Watch them play and leap through the waves, then cool off with a swim in the warm Indian Ocean.",
    duration: "Half Day",
    highlight: "Wild Dolphins",
  },
  {
    title: "Spice Farm Tour",
    image: "/Spice Farm Tour.webp",
    description:
      "Discover why Zanzibar is called the Spice Island. Walk through lush plantations where cloves, vanilla, cinnamon, cardamom, and nutmeg grow wild. Taste fresh tropical fruits, learn about traditional medicine, and take home the aromas of the island.",
    duration: "Half Day",
    highlight: "Spice Island",
  },
  {
    title: "Jozani Forest Walk",
    image: "/Jozani 1.jpg",
    description:
      "Explore Zanzibar's only national park, home to the rare and endangered Red Colobus monkeys found nowhere else on Earth. Walk through ancient mahogany forests and mangrove boardwalks while spotting chameleons, butterflies, and tropical birds.",
    duration: "2-3 Hours",
    highlight: "Rare Wildlife",
  },
  {
    title: "Mangrove Kayaking",
    image: "/Mangrove Kayaking.jpg",
    description:
      "Paddle through the peaceful mangrove channels of Zanzibar on a guided kayaking adventure. Glide past towering mangrove roots, spot crabs and herons, and experience the island from a perspective most visitors never see. Peaceful, beautiful, and unforgettable.",
    duration: "2-3 Hours",
    highlight: "Eco Adventure",
  },
]

export default function ZanzibarPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative h-[60vh] min-h-[450px] flex items-center justify-center">
        <Image
          src="/White-Sands.webp"
          alt="White sand beach Zanzibar"
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/20 to-black/60" />
        <div className="relative z-10 text-center text-white px-4">
          <p className="text-brand-orange-light font-semibold text-sm tracking-wider uppercase mb-4">
            Tropical Paradise
          </p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold mb-4">
            Zanzibar Island Experiences
          </h1>
          <p className="text-lg md:text-xl text-white/85 max-w-2xl mx-auto">
            White sand beaches, turquoise waters, spice plantations, and adventures
            that will stay with you forever
          </p>
        </div>
      </section>

      {/* Intro */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="heading-primary mb-6">Your Zanzibar Adventure</h2>
            <p className="text-gray-600 leading-relaxed text-lg">
              Zanzibar is so much more than just a beach destination. From swimming with
              wild dolphins and exploring ancient slave caves to sailing on traditional dhows
              at sunset and discovering the Spice Island on foot, every day here is a new
              adventure. Let us show you the Zanzibar that most visitors never get to see.
            </p>
          </div>

          {/* Tour Cards */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {tours.map((tour) => (
              <div
                key={tour.title}
                className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-500 hover:-translate-y-1 border border-gray-100"
              >
                <div className="relative h-56 overflow-hidden">
                  <Image
                    src={tour.image}
                    alt={tour.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                  <div className="absolute top-4 left-4 flex gap-2">
                    <span className="bg-brand-orange text-white text-xs font-semibold px-3 py-1 rounded-full">
                      {tour.highlight}
                    </span>
                  </div>
                  <div className="absolute bottom-4 left-4 flex items-center gap-3">
                    <span className="flex items-center gap-1 text-white/90 text-xs font-medium">
                      <Clock className="w-3.5 h-3.5" />
                      {tour.duration}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-heading font-bold text-lg text-brand-blue mb-2 group-hover:text-brand-orange transition-colors">
                    {tour.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed line-clamp-3">
                    {tour.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Beach CTA */}
      <section className="relative py-24 overflow-hidden">
        <Image
          src="/Nakupenda sandbank.webp"
          alt="Zanzibar sandbank"
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-brand-blue/75" />
        <div className="relative z-10 container-custom px-4 text-center text-white">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold mb-4">
            Safari + Zanzibar Combo
          </h2>
          <p className="text-white/80 text-lg max-w-2xl mx-auto mb-8">
            Combine the thrill of a Tanzania wildlife safari with the relaxation
            of Zanzibar&apos;s stunning beaches. The best of both worlds in one
            unforgettable trip.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <BookNowButton className="btn-primary text-lg" page="Zanzibar Beach Holidays">
              Plan Your Trip
            </BookNowButton>
            <Link
              href="/itineraries/6-day-safari-zanzibar"
              className="btn-secondary group inline-flex items-center gap-2"
            >
              View Safari + Beach Package
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
