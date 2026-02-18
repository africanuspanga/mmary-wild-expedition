import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

export default function IntroSection() {
  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Image */}
          <div className="relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <Image
                src="/Tanzania-safari-tours-1024x682.jpg"
                alt="Safari experience in Tanzania"
                width={600}
                height={400}
                className="w-full h-[350px] sm:h-[400px] lg:h-[450px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-blue/20 to-transparent" />
            </div>
            {/* Floating badge */}
            <div className="absolute -bottom-4 -right-2 sm:right-4 bg-white rounded-2xl shadow-xl px-5 py-3 border border-gray-100">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-brand-orange/10 flex items-center justify-center">
                  <span className="text-lg">🇹🇿</span>
                </div>
                <div>
                  <p className="font-heading font-bold text-brand-blue text-sm">Trusted Local Experts</p>
                  <p className="text-xs text-gray-500">Based in Dar es Salaam</p>
                </div>
              </div>
            </div>
          </div>

          {/* Content */}
          <div>
            <p className="text-brand-orange font-semibold text-sm tracking-wider uppercase mb-3">
              Welcome to
            </p>
            <h2 className="heading-primary mb-6">Mmary Wild Expedition</h2>
            <div className="space-y-4 text-gray-600 leading-relaxed">
              <p>
                Mmary Wild Expedition is a trusted Tanzania-based tour company
                offering unforgettable safari experiences across Africa&apos;s most
                iconic destinations. We specialize in wildlife safaris, Zanzibar
                holidays, cultural tours, and mountain trekking adventures designed
                to showcase the true beauty of Tanzania.
              </p>
              <p>
                With expert local guides, comfortable safari vehicles, and
                carefully designed itineraries, we help travelers experience
                Tanzania safely, comfortably, and authentically.
              </p>
              <p>
                Whether you are traveling solo, as a couple, with family, or in a
                group, we create personalized journeys that turn your dream African
                adventure into reality.
              </p>
            </div>
            <Link href="/about" className="group inline-flex items-center gap-2 btn-primary mt-8">
              Learn More About Us
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
