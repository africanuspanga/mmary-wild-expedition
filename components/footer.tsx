import Link from "next/link"
import Image from "next/image"
import { MapPin, Phone, Mail, Instagram, Facebook } from "lucide-react"

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Itineraries", href: "/itineraries" },
  { label: "Destinations", href: "/destinations" },
  { label: "Trekking", href: "/trekking" },
  { label: "Zanzibar", href: "/zanzibar" },
  { label: "Gallery", href: "/gallery" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
]

const destinations = [
  { label: "Serengeti National Park", href: "/destinations/serengeti" },
  { label: "Ngorongoro Crater", href: "/destinations/ngorongoro" },
  { label: "Tarangire National Park", href: "/destinations/tarangire" },
  { label: "Ruaha National Park", href: "/destinations/ruaha" },
  { label: "Zanzibar Island", href: "/destinations/zanzibar" },
  { label: "Mount Kilimanjaro", href: "/destinations/kilimanjaro" },
]

const paymentLogos = [
  { src: "/payment logos/VISA-logo.png", alt: "Visa" },
  { src: "/payment logos/Mastercard-logo copy.svg", alt: "Mastercard" },
  { src: "/payment logos/UnionPay_logo.svg.png", alt: "UnionPay" },
  { src: "/payment logos/Discover logo.png", alt: "Discover" },
  { src: "/payment logos/M-pesa-logo-removebg-preview.png", alt: "M-Pesa" },
  { src: "/payment logos/airtel-money-logo.png", alt: "Airtel Money" },
  { src: "/payment logos/mixx-by-yass-tigo-pesa-400x300.png", alt: "Mixx by Yas" },
  { src: "/payment logos/halopesa.png", alt: "Halo Pesa" },
  { src: "/payment logos/selcom.webp", alt: "Selcom" },
]

export default function Footer() {
  return (
    <footer className="bg-brand-blue text-white">
      <div className="container-custom section-padding !py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand - Logo Only */}
          <div>
            <Link href="/" className="inline-block mb-5">
              <Image
                src="/MMARY LOGO.png"
                alt="Mmary Wild Expedition"
                width={80}
                height={80}
                className="h-20 w-auto brightness-110"
              />
            </Link>
            <p className="text-white/70 text-sm leading-relaxed mb-4">
              Wild Adventure Begins Here. Experience unforgettable wildlife safaris
              and authentic Tanzanian adventures with trusted local experts.
            </p>
            <div className="flex gap-3">
              <a
                href="https://wa.me/255750562208"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-green-500 transition-colors"
                aria-label="WhatsApp"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
              </a>
              <a
                href="https://instagram.com/mmarywildexpedition"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-pink-500 transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://facebook.com/mmarywildexpedition"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-blue-600 transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading font-bold text-lg mb-5">Quick Links</h3>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/70 hover:text-brand-orange-light transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Destinations */}
          <div>
            <h3 className="font-heading font-bold text-lg mb-5">
              Top Destinations
            </h3>
            <ul className="space-y-2.5">
              {destinations.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/70 hover:text-brand-orange-light transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-heading font-bold text-lg mb-5">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-sm text-white/70">
                <MapPin className="w-5 h-5 text-brand-orange-light shrink-0 mt-0.5" />
                Mbezi Africana, Dar es Salaam, Tanzania
              </li>
              <li>
                <a
                  href="tel:+255750562208"
                  className="flex items-center gap-3 text-sm text-white/70 hover:text-brand-orange-light transition-colors"
                >
                  <Phone className="w-5 h-5 text-brand-orange-light shrink-0" />
                  +255 750 562 208
                </a>
              </li>
              <li>
                <a
                  href="mailto:mmarywildexpedition@gmail.com"
                  className="flex items-center gap-3 text-sm text-white/70 hover:text-brand-orange-light transition-colors"
                >
                  <Mail className="w-5 h-5 text-brand-orange-light shrink-0" />
                  mmarywildexpedition@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* We Accept - scrolling payment logos */}
      <div className="border-t border-white/10">
        <div className="py-8">
          <p className="text-center text-white/60 text-xs font-semibold uppercase tracking-widest mb-6">
            We Accept
          </p>
          <div className="overflow-hidden">
            <div className="flex w-max animate-scroll-left gap-4 pr-4">
              {[...paymentLogos, ...paymentLogos].map((logo, i) => (
                <div
                  key={`${logo.alt}-${i}`}
                  className="bg-white rounded-lg px-5 py-3 flex items-center justify-center shrink-0"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={encodeURI(logo.src)}
                    alt={logo.alt}
                    className="h-8 sm:h-9 w-auto max-w-[110px] object-contain"
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="container-custom px-4 py-5 flex flex-col md:flex-row items-center justify-between gap-3 text-sm text-white/50">
          <p>
            &copy; {new Date().getFullYear()} Mmary Wild Expedition. All rights
            reserved.
          </p>
          <p>Wild Adventure Begins Here</p>
        </div>
      </div>
    </footer>
  )
}
