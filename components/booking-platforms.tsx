import { Globe } from "lucide-react"

const platforms = ["SafariBookings", "SafariGo"]

export default function BookingPlatforms() {
  return (
    <section className="bg-brand-blue py-14 px-4">
      <div className="container-custom text-center">
        <p className="text-white/70 text-sm sm:text-base max-w-2xl mx-auto mb-8">
          Mmary Wild Expedition is also available on
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-8">
          {platforms.map((platform) => (
            <div
              key={platform}
              className="flex items-center gap-3 bg-white/10 border border-white/20 rounded-full px-8 py-4 hover:bg-white/15 transition-colors"
            >
              <Globe className="w-5 h-5 text-brand-orange-light" />
              <span className="font-heading font-bold text-white text-lg sm:text-xl tracking-wide">
                {platform}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
