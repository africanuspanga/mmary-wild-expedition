"use client"

import { useState, useEffect, createContext, useContext } from "react"
import { X } from "lucide-react"

// --- Context for opening modal from anywhere ---
interface BookingContextType {
  open: (page?: string) => void
}

const BookingContext = createContext<BookingContextType>({ open: () => {} })

export function useBooking() {
  return useContext(BookingContext)
}

export function BookingProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false)
  const [page, setPage] = useState("")

  function open(p?: string) {
    setPage(p || "Website")
    setIsOpen(true)
  }

  return (
    <BookingContext.Provider value={{ open }}>
      {children}
      {isOpen && <BookingModal page={page} onClose={() => setIsOpen(false)} />}
    </BookingContext.Provider>
  )
}

// --- Modal Component ---
interface ModalProps {
  page: string
  onClose: () => void
}

const countryCodes = [
  { code: "+255", label: "TZ +255" },
  { code: "+1", label: "US +1" },
  { code: "+44", label: "UK +44" },
  { code: "+49", label: "DE +49" },
  { code: "+33", label: "FR +33" },
  { code: "+39", label: "IT +39" },
  { code: "+34", label: "ES +34" },
  { code: "+31", label: "NL +31" },
  { code: "+61", label: "AU +61" },
  { code: "+91", label: "IN +91" },
  { code: "+86", label: "CN +86" },
  { code: "+81", label: "JP +81" },
  { code: "+82", label: "KR +82" },
  { code: "+971", label: "AE +971" },
  { code: "+27", label: "ZA +27" },
  { code: "+254", label: "KE +254" },
  { code: "+256", label: "UG +256" },
  { code: "+250", label: "RW +250" },
]

function BookingModal({ page, onClose }: ModalProps) {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    countryCode: "+255",
    phone: "",
    arrivalDate: "",
    groupSize: "",
    children: "no",
    childrenCount: "",
    days: "",
    budget: "",
    requirements: "",
  })
  const [sending, setSending] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState("")

  // Prevent body scroll when modal is open
  useEffect(() => {
    document.body.style.overflow = "hidden"
    return () => {
      document.body.style.overflow = ""
    }
  }, [])

  function update(field: string, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSending(true)
    setError("")

    try {
      const res = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          phone: form.phone ? `${form.countryCode} ${form.phone}` : "",
          page,
        }),
      })

      if (!res.ok) {
        const data = await res.json()
        throw new Error(data.error || "Failed to send")
      }

      setSuccess(true)
    } catch (err: any) {
      setError(err.message)
    } finally {
      setSending(false)
    }
  }

  const inputClass =
    "w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-brand-orange focus:border-transparent outline-none transition-all bg-white"

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />

      {/* Modal */}
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white z-10 flex items-center justify-between px-6 py-4 border-b border-gray-100 rounded-t-2xl">
          <div>
            <h2 className="font-heading font-bold text-lg text-brand-blue">Book Your Adventure</h2>
            <p className="text-gray-400 text-xs mt-0.5">We&apos;ll get back to you within 24 hours</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {success ? (
          <div className="p-8 text-center">
            <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 className="font-heading font-bold text-xl text-brand-blue mb-2">
              Inquiry Sent!
            </h3>
            <p className="text-gray-500 text-sm mb-6">
              Thank you! Our team will review your inquiry and get back to you within 24 hours.
            </p>
            <button onClick={onClose} className="btn-primary">
              Close
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            {error && (
              <div className="bg-red-50 text-red-700 text-sm px-4 py-3 rounded-lg">{error}</div>
            )}

            {/* Full Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Full Name <span className="text-red-400">*</span>
              </label>
              <input
                type="text"
                required
                value={form.fullName}
                onChange={(e) => update("fullName", e.target.value)}
                className={inputClass}
                placeholder="John Smith"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email <span className="text-red-400">*</span>
              </label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => update("email", e.target.value)}
                className={inputClass}
                placeholder="john@example.com"
              />
            </div>

            {/* Phone with country code */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
              <div className="flex gap-2">
                <select
                  value={form.countryCode}
                  onChange={(e) => update("countryCode", e.target.value)}
                  className="px-3 py-2.5 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-brand-orange focus:border-transparent outline-none bg-white w-28 shrink-0"
                >
                  {countryCodes.map((c) => (
                    <option key={c.code} value={c.code}>
                      {c.label}
                    </option>
                  ))}
                </select>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) => update("phone", e.target.value)}
                  className={`${inputClass} flex-1`}
                  placeholder="750 562 208"
                />
              </div>
            </div>

            {/* Arrival Date & Group Size */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">When are you coming?</label>
                <input
                  type="date"
                  value={form.arrivalDate}
                  onChange={(e) => update("arrivalDate", e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Group Size</label>
                <select
                  value={form.groupSize}
                  onChange={(e) => update("groupSize", e.target.value)}
                  className={inputClass}
                >
                  <option value="">Select</option>
                  <option value="1">1 Person</option>
                  <option value="2">2 People</option>
                  <option value="3-4">3-4 People</option>
                  <option value="5-6">5-6 People</option>
                  <option value="7-10">7-10 People</option>
                  <option value="10+">10+ People</option>
                </select>
              </div>
            </div>

            {/* Days & Budget */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">How many days?</label>
                <select
                  value={form.days}
                  onChange={(e) => update("days", e.target.value)}
                  className={inputClass}
                >
                  <option value="">Select</option>
                  <option value="1-3">1-3 Days</option>
                  <option value="4-5">4-5 Days</option>
                  <option value="6-7">6-7 Days</option>
                  <option value="8-10">8-10 Days</option>
                  <option value="10+">10+ Days</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Budget Level</label>
                <select
                  value={form.budget}
                  onChange={(e) => update("budget", e.target.value)}
                  className={inputClass}
                >
                  <option value="">Select</option>
                  <option value="Budget">Budget</option>
                  <option value="Mid-Range">Mid-Range</option>
                  <option value="Luxury">Luxury</option>
                  <option value="Ultra-Luxury">Ultra-Luxury</option>
                </select>
              </div>
            </div>

            {/* Children */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Traveling with children?</label>
              <div className="flex items-center gap-4">
                <select
                  value={form.children}
                  onChange={(e) => update("children", e.target.value)}
                  className={`${inputClass} w-24`}
                >
                  <option value="no">No</option>
                  <option value="yes">Yes</option>
                </select>
                {form.children === "yes" && (
                  <input
                    type="number"
                    min="1"
                    max="10"
                    value={form.childrenCount}
                    onChange={(e) => update("childrenCount", e.target.value)}
                    className={`${inputClass} w-32`}
                    placeholder="How many?"
                  />
                )}
              </div>
            </div>

            {/* Special Requirements */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Special Requirements
              </label>
              <textarea
                value={form.requirements}
                onChange={(e) => update("requirements", e.target.value)}
                rows={3}
                className={inputClass}
                placeholder="Any dietary needs, mobility requirements, special interests..."
              />
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={sending}
              className="w-full bg-brand-orange hover:bg-brand-orange-dark text-white font-semibold py-3.5 rounded-full transition-colors disabled:opacity-50 shadow-lg"
            >
              {sending ? "Sending..." : "Send Booking Inquiry"}
            </button>

            <p className="text-xs text-gray-400 text-center">
              No payment required. We&apos;ll contact you with a personalized quote.
            </p>
          </form>
        )}
      </div>
    </div>
  )
}
