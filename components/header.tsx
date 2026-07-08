"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { Menu, X, ChevronDown, Phone, Mail } from "lucide-react"

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  {
    label: "Destinations",
    href: "/destinations",
    children: [
      { label: "All Destinations", href: "/destinations" },
      { label: "Serengeti National Park", href: "/destinations/serengeti" },
      { label: "Ngorongoro Crater", href: "/destinations/ngorongoro" },
      { label: "Tarangire National Park", href: "/destinations/tarangire" },
      { label: "Ruaha National Park", href: "/destinations/ruaha" },
      { label: "Nyerere National Park", href: "/destinations/nyerere" },
      { label: "Zanzibar Island", href: "/destinations/zanzibar" },
      { label: "Mount Kilimanjaro", href: "/destinations/kilimanjaro" },
    ],
  },
  { label: "Itineraries", href: "/itineraries" },
  { label: "Zanzibar", href: "/zanzibar" },
  { label: "Trekking", href: "/trekking" },
  { label: "Gallery", href: "/gallery" },
  { label: "Blog", href: "/blog" },
]

const mobileNavLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  {
    label: "Destinations",
    href: "/destinations",
    children: [
      { label: "Serengeti", href: "/destinations/serengeti" },
      { label: "Ngorongoro", href: "/destinations/ngorongoro" },
      { label: "Tarangire", href: "/destinations/tarangire" },
      { label: "Ruaha", href: "/destinations/ruaha" },
      { label: "Nyerere", href: "/destinations/nyerere" },
      { label: "Zanzibar", href: "/destinations/zanzibar" },
      { label: "Kilimanjaro", href: "/destinations/kilimanjaro" },
    ],
  },
  { label: "Itineraries", href: "/itineraries" },
  { label: "Zanzibar", href: "/zanzibar" },
  { label: "Trekking", href: "/trekking" },
  { label: "Gallery", href: "/gallery" },
  { label: "Blog", href: "/blog" },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [openDropdown, setOpenDropdown] = useState<string | null>(null)
  const [mobileDropdown, setMobileDropdown] = useState<string | null>(null)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = ""
    }
    return () => { document.body.style.overflow = "" }
  }, [mobileOpen])

  return (
    <>
      {/* Top Bar - Email & Phone */}
      <div className="bg-brand-blue text-white text-xs sm:text-sm z-50 relative">
        <div className="container-custom px-4 py-2 flex items-center justify-between">
          <a
            href="mailto:mmarywildexpedition@gmail.com"
            className="flex items-center gap-1.5 hover:text-brand-orange-light transition-colors"
          >
            <Mail className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">mmarywildexpedition@gmail.com</span>
            <span className="sm:hidden">Email Us</span>
          </a>
          <a
            href="tel:+255750562208"
            className="flex items-center gap-1.5 hover:text-brand-orange-light transition-colors"
          >
            <Phone className="w-3.5 h-3.5" />
            +255 750 562 208
          </a>
        </div>
      </div>

      {/* Main Navbar */}
      <header
        className={`sticky top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/95 backdrop-blur-md shadow-lg py-1"
            : "bg-white py-2"
        }`}
      >
        <div className="container-custom flex items-center justify-between px-4">
          {/* Logo Only */}
          <Link href="/" className="flex items-center shrink-0">
            <Image
              src="/MMARY LOGO.png"
              alt="Mmary Wild Expedition"
              width={80}
              height={80}
              className={`w-auto transition-all duration-300 ${
                scrolled ? "h-14 md:h-16" : "h-16 md:h-20"
              }`}
              priority
            />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-0.5">
            {navLinks.map((link) => (
              <div
                key={link.label}
                className="relative group"
                onMouseEnter={() => link.children && setOpenDropdown(link.label)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <Link
                  href={link.href}
                  className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-gray-700 hover:text-brand-orange transition-colors rounded-lg"
                >
                  {link.label}
                  {link.children && <ChevronDown className="w-3.5 h-3.5" />}
                </Link>
                {link.children && openDropdown === link.label && (
                  <div className="absolute top-full left-0 mt-0 w-60 bg-white rounded-xl shadow-2xl border border-gray-100 py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                    {link.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-brand-sand hover:text-brand-orange transition-colors"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* Contact Button + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <Link
              href="/contact"
              className="hidden md:inline-flex btn-primary text-sm !px-6 !py-2.5"
            >
              Contact Us
            </Link>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 text-gray-700 hover:text-brand-orange transition-colors"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="lg:hidden fixed inset-0 top-[calc(var(--topbar-h,32px)+var(--nav-h,64px))] bg-white z-40 overflow-y-auto">
            <nav className="container-custom py-4 px-4 space-y-1">
              {mobileNavLinks.map((link) => (
                <div key={link.label}>
                  {link.children ? (
                    <button
                      onClick={() =>
                        setMobileDropdown(
                          mobileDropdown === link.label ? null : link.label
                        )
                      }
                      className="flex items-center justify-between w-full px-4 py-3 text-gray-700 font-medium hover:text-brand-orange hover:bg-brand-sand rounded-lg transition-colors"
                    >
                      {link.label}
                      <ChevronDown
                        className={`w-4 h-4 transition-transform ${
                          mobileDropdown === link.label ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                  ) : (
                    <Link
                      href={link.href}
                      className="block px-4 py-3 text-gray-700 font-medium hover:text-brand-orange hover:bg-brand-sand rounded-lg transition-colors"
                      onClick={() => setMobileOpen(false)}
                    >
                      {link.label}
                    </Link>
                  )}
                  {link.children && mobileDropdown === link.label && (
                    <div className="ml-4 space-y-0.5 pb-1">
                      <Link
                        href={link.href}
                        className="block px-4 py-2 text-sm text-gray-600 hover:text-brand-orange transition-colors"
                        onClick={() => setMobileOpen(false)}
                      >
                        All {link.label}
                      </Link>
                      {link.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="block px-4 py-2 text-sm text-gray-600 hover:text-brand-orange transition-colors"
                          onClick={() => setMobileOpen(false)}
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <div className="pt-4 border-t mt-2">
                <Link
                  href="/contact"
                  className="btn-primary w-full text-center"
                  onClick={() => setMobileOpen(false)}
                >
                  Contact Us
                </Link>
              </div>
            </nav>
          </div>
        )}
      </header>
    </>
  )
}
