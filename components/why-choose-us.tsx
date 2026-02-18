import {
  MapPin,
  Shield,
  Car,
  Heart,
  Leaf,
  Users,
} from "lucide-react"

const reasons = [
  {
    icon: MapPin,
    title: "Expert Local Guides",
    description:
      "Our experienced Tanzanian guides have deep knowledge of the wildlife, landscapes, and culture that makes every safari extraordinary.",
  },
  {
    icon: Car,
    title: "Comfortable Vehicles",
    description:
      "Travel in well-maintained 4x4 vehicles with pop-up roofs designed for optimal wildlife viewing and photography.",
  },
  {
    icon: Heart,
    title: "Personalized Itineraries",
    description:
      "Every trip is custom-designed around your interests, timeframe, and budget to create your perfect Tanzania adventure.",
  },
  {
    icon: Shield,
    title: "Safe & Professional",
    description:
      "Your safety is our priority. We maintain the highest standards of professionalism and reliability throughout your journey.",
  },
  {
    icon: Leaf,
    title: "Responsible Tourism",
    description:
      "We are committed to sustainable practices that protect Tanzania's wildlife and support local communities.",
  },
  {
    icon: Users,
    title: "Community Support",
    description:
      "As a local company, we directly support Tanzanian communities, creating positive impact through every safari.",
  },
]

export default function WhyChooseUs() {
  return (
    <section className="section-padding bg-brand-blue relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-brand-orange/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

      <div className="container-custom relative">
        <div className="text-center mb-14">
          <p className="text-brand-orange-light font-semibold text-sm tracking-wider uppercase mb-3">
            Why Us
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white font-heading mb-4">
            Why Travel with Mmary Wild Expedition
          </h2>
          <p className="text-white/60 max-w-xl mx-auto">
            Six reasons travellers from around the world choose us for their Tanzanian adventure
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {reasons.map((reason) => (
            <div
              key={reason.title}
              className="group bg-white/[0.07] backdrop-blur-sm rounded-2xl p-6 sm:p-7 hover:bg-white/[0.14] transition-all duration-500 border border-white/[0.08] hover:border-white/[0.15]"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-brand-orange to-brand-orange-dark flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300">
                <reason.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-heading font-bold text-lg text-white mb-3">
                {reason.title}
              </h3>
              <p className="text-white/60 text-sm leading-relaxed group-hover:text-white/75 transition-colors">
                {reason.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
