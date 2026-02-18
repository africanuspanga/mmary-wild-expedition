"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Plus, Trash2, ArrowLeft, GripVertical } from "lucide-react"
import ImageUpload from "./image-upload"

interface PricingTier {
  label: string
  price: number
}

interface ItineraryDay {
  day: number
  title: string
  description: string
}

interface ItineraryFormData {
  slug: string
  title: string
  duration: string
  card_description: string
  description: string
  image_url: string
  highlights: string[]
  inclusions: string[]
  exclusions: string[]
  itinerary_days: ItineraryDay[]
  pricing_tiers: PricingTier[]
  is_featured: boolean
  sort_order: number
}

interface Props {
  initialData?: any
  isEdit?: boolean
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
}

export default function ItineraryForm({ initialData, isEdit }: Props) {
  const router = useRouter()
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState("")

  const [form, setForm] = useState<ItineraryFormData>({
    slug: initialData?.slug || "",
    title: initialData?.title || "",
    duration: initialData?.duration || "",
    card_description: initialData?.card_description || "",
    description: initialData?.description || "",
    image_url: initialData?.image_url || "",
    highlights: initialData?.highlights || [""],
    inclusions: initialData?.inclusions || [""],
    exclusions: initialData?.exclusions || [""],
    itinerary_days: initialData?.itinerary_days || [{ day: 1, title: "", description: "" }],
    pricing_tiers: initialData?.pricing_tiers || [{ label: "", price: 0 }],
    is_featured: initialData?.is_featured || false,
    sort_order: initialData?.sort_order ?? 0,
  })

  function updateField(field: keyof ItineraryFormData, value: any) {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  function handleTitleChange(title: string) {
    updateField("title", title)
    if (!isEdit) {
      updateField("slug", slugify(title))
    }
  }

  // String list helpers
  function addToList(field: "highlights" | "inclusions" | "exclusions") {
    updateField(field, [...form[field], ""])
  }
  function updateListItem(field: "highlights" | "inclusions" | "exclusions", index: number, value: string) {
    const updated = [...form[field]]
    updated[index] = value
    updateField(field, updated)
  }
  function removeFromList(field: "highlights" | "inclusions" | "exclusions", index: number) {
    updateField(field, form[field].filter((_, i) => i !== index))
  }

  // Day helpers
  function addDay() {
    const nextDay = form.itinerary_days.length + 1
    updateField("itinerary_days", [...form.itinerary_days, { day: nextDay, title: "", description: "" }])
  }
  function updateDay(index: number, field: keyof ItineraryDay, value: any) {
    const updated = [...form.itinerary_days]
    updated[index] = { ...updated[index], [field]: value }
    updateField("itinerary_days", updated)
  }
  function removeDay(index: number) {
    const updated = form.itinerary_days
      .filter((_, i) => i !== index)
      .map((d, i) => ({ ...d, day: i + 1 }))
    updateField("itinerary_days", updated)
  }

  // Pricing helpers
  function addPricingTier() {
    updateField("pricing_tiers", [...form.pricing_tiers, { label: "", price: 0 }])
  }
  function updatePricingTier(index: number, field: keyof PricingTier, value: any) {
    const updated = [...form.pricing_tiers]
    updated[index] = { ...updated[index], [field]: value }
    updateField("pricing_tiers", updated)
  }
  function removePricingTier(index: number) {
    updateField("pricing_tiers", form.pricing_tiers.filter((_, i) => i !== index))
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSaving(true)
    setError("")

    // Clean up empty entries
    const payload = {
      ...form,
      highlights: form.highlights.filter(Boolean),
      inclusions: form.inclusions.filter(Boolean),
      exclusions: form.exclusions.filter(Boolean),
      itinerary_days: form.itinerary_days.filter((d) => d.title),
      pricing_tiers: form.pricing_tiers.filter((t) => t.label && t.price > 0),
    }

    try {
      const url = isEdit ? `/api/itineraries/${initialData.id}` : "/api/itineraries"
      const method = isEdit ? "PUT" : "POST"

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })

      if (!res.ok) {
        const data = await res.json()
        throw new Error(data.error || "Failed to save")
      }

      router.push("/admin/itineraries")
      router.refresh()
    } catch (err: any) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  const inputClass = "w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-brand-orange focus:border-transparent outline-none transition-all"
  const labelClass = "block text-sm font-medium text-gray-700 mb-1.5"

  return (
    <form onSubmit={handleSubmit} className="max-w-3xl">
      <div className="flex items-center gap-4 mb-8">
        <button
          type="button"
          onClick={() => router.push("/admin/itineraries")}
          className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h1 className="text-2xl font-heading font-bold text-gray-900">
            {isEdit ? "Edit Itinerary" : "New Itinerary"}
          </h1>
        </div>
      </div>

      {error && (
        <div className="bg-red-50 text-red-700 text-sm px-4 py-3 rounded-lg mb-6">{error}</div>
      )}

      <div className="space-y-8">
        {/* Basic Info */}
        <section className="bg-white rounded-xl border border-gray-100 p-6 space-y-4">
          <h2 className="font-heading font-bold text-gray-900">Basic Information</h2>

          <div>
            <label className={labelClass}>Title</label>
            <input
              type="text"
              required
              value={form.title}
              onChange={(e) => handleTitleChange(e.target.value)}
              className={inputClass}
              placeholder="e.g. 3-Day Serengeti & Ngorongoro Safari"
            />
          </div>

          <div>
            <label className={labelClass}>Slug</label>
            <input
              type="text"
              required
              value={form.slug}
              onChange={(e) => updateField("slug", e.target.value)}
              className={inputClass}
              placeholder="3-day-serengeti-ngorongoro"
            />
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className={labelClass}>Duration</label>
              <input
                type="text"
                required
                value={form.duration}
                onChange={(e) => updateField("duration", e.target.value)}
                className={inputClass}
                placeholder="e.g. 3 Days / 2 Nights"
              />
            </div>
            <div>
              <label className={labelClass}>Sort Order</label>
              <input
                type="number"
                value={form.sort_order}
                onChange={(e) => updateField("sort_order", parseInt(e.target.value) || 0)}
                className={inputClass}
              />
            </div>
          </div>

          <div>
            <label className={labelClass}>Card Description (short, for listing)</label>
            <textarea
              value={form.card_description}
              onChange={(e) => updateField("card_description", e.target.value)}
              rows={2}
              className={inputClass}
              placeholder="Short description for the listing card"
            />
          </div>

          <div>
            <label className={labelClass}>Full Description</label>
            <textarea
              required
              value={form.description}
              onChange={(e) => updateField("description", e.target.value)}
              rows={4}
              className={inputClass}
              placeholder="Detailed description for the detail page"
            />
          </div>

          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              id="is_featured"
              checked={form.is_featured}
              onChange={(e) => updateField("is_featured", e.target.checked)}
              className="w-4 h-4 rounded border-gray-300 text-brand-orange focus:ring-brand-orange"
            />
            <label htmlFor="is_featured" className="text-sm text-gray-700">
              Featured on homepage
            </label>
          </div>
        </section>

        {/* Image */}
        <section className="bg-white rounded-xl border border-gray-100 p-6 space-y-4">
          <h2 className="font-heading font-bold text-gray-900">Image</h2>
          <ImageUpload value={form.image_url} onChange={(url) => updateField("image_url", url)} />
        </section>

        {/* Pricing Tiers */}
        <section className="bg-white rounded-xl border border-gray-100 p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-heading font-bold text-gray-900">Pricing Tiers</h2>
            <button
              type="button"
              onClick={addPricingTier}
              className="inline-flex items-center gap-1 text-sm text-brand-orange hover:text-brand-orange-dark font-medium"
            >
              <Plus className="w-4 h-4" /> Add Tier
            </button>
          </div>
          {form.pricing_tiers.map((tier, i) => (
            <div key={i} className="flex items-center gap-3">
              <input
                type="text"
                value={tier.label}
                onChange={(e) => updatePricingTier(i, "label", e.target.value)}
                className={`${inputClass} flex-1`}
                placeholder="e.g. 1 Person"
              />
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">$</span>
                <input
                  type="number"
                  value={tier.price || ""}
                  onChange={(e) => updatePricingTier(i, "price", parseInt(e.target.value) || 0)}
                  className={`${inputClass} pl-7 w-32`}
                  placeholder="USD"
                />
              </div>
              <button
                type="button"
                onClick={() => removePricingTier(i)}
                className="p-2 text-gray-300 hover:text-red-500 transition-colors"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </section>

        {/* Highlights */}
        <section className="bg-white rounded-xl border border-gray-100 p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-heading font-bold text-gray-900">Highlights</h2>
            <button
              type="button"
              onClick={() => addToList("highlights")}
              className="inline-flex items-center gap-1 text-sm text-brand-orange hover:text-brand-orange-dark font-medium"
            >
              <Plus className="w-4 h-4" /> Add
            </button>
          </div>
          {form.highlights.map((item, i) => (
            <div key={i} className="flex items-center gap-3">
              <input
                type="text"
                value={item}
                onChange={(e) => updateListItem("highlights", i, e.target.value)}
                className={`${inputClass} flex-1`}
                placeholder="Enter highlight"
              />
              <button
                type="button"
                onClick={() => removeFromList("highlights", i)}
                className="p-2 text-gray-300 hover:text-red-500 transition-colors"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </section>

        {/* Inclusions */}
        <section className="bg-white rounded-xl border border-gray-100 p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-heading font-bold text-gray-900">Inclusions</h2>
            <button
              type="button"
              onClick={() => addToList("inclusions")}
              className="inline-flex items-center gap-1 text-sm text-brand-orange hover:text-brand-orange-dark font-medium"
            >
              <Plus className="w-4 h-4" /> Add
            </button>
          </div>
          {form.inclusions.map((item, i) => (
            <div key={i} className="flex items-center gap-3">
              <input
                type="text"
                value={item}
                onChange={(e) => updateListItem("inclusions", i, e.target.value)}
                className={`${inputClass} flex-1`}
                placeholder="Enter inclusion"
              />
              <button
                type="button"
                onClick={() => removeFromList("inclusions", i)}
                className="p-2 text-gray-300 hover:text-red-500 transition-colors"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </section>

        {/* Exclusions */}
        <section className="bg-white rounded-xl border border-gray-100 p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-heading font-bold text-gray-900">Exclusions</h2>
            <button
              type="button"
              onClick={() => addToList("exclusions")}
              className="inline-flex items-center gap-1 text-sm text-brand-orange hover:text-brand-orange-dark font-medium"
            >
              <Plus className="w-4 h-4" /> Add
            </button>
          </div>
          {form.exclusions.map((item, i) => (
            <div key={i} className="flex items-center gap-3">
              <input
                type="text"
                value={item}
                onChange={(e) => updateListItem("exclusions", i, e.target.value)}
                className={`${inputClass} flex-1`}
                placeholder="Enter exclusion"
              />
              <button
                type="button"
                onClick={() => removeFromList("exclusions", i)}
                className="p-2 text-gray-300 hover:text-red-500 transition-colors"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </section>

        {/* Day-by-Day Itinerary */}
        <section className="bg-white rounded-xl border border-gray-100 p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-heading font-bold text-gray-900">Day-by-Day Itinerary</h2>
            <button
              type="button"
              onClick={addDay}
              className="inline-flex items-center gap-1 text-sm text-brand-orange hover:text-brand-orange-dark font-medium"
            >
              <Plus className="w-4 h-4" /> Add Day
            </button>
          </div>
          {form.itinerary_days.map((day, i) => (
            <div key={i} className="border border-gray-100 rounded-lg p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="bg-brand-orange text-white text-xs font-bold w-7 h-7 rounded-full flex items-center justify-center">
                  {day.day}
                </span>
                <button
                  type="button"
                  onClick={() => removeDay(i)}
                  className="p-1 text-gray-300 hover:text-red-500 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
              <input
                type="text"
                value={day.title}
                onChange={(e) => updateDay(i, "title", e.target.value)}
                className={inputClass}
                placeholder="Day title"
              />
              <textarea
                value={day.description}
                onChange={(e) => updateDay(i, "description", e.target.value)}
                rows={3}
                className={inputClass}
                placeholder="Day description"
              />
            </div>
          ))}
        </section>

        {/* Submit */}
        <div className="flex items-center gap-4">
          <button
            type="submit"
            disabled={saving}
            className="bg-brand-orange hover:bg-brand-orange-dark text-white font-semibold px-8 py-3 rounded-lg transition-colors disabled:opacity-50"
          >
            {saving ? "Saving..." : isEdit ? "Update Itinerary" : "Create Itinerary"}
          </button>
          <button
            type="button"
            onClick={() => router.push("/admin/itineraries")}
            className="text-gray-500 hover:text-gray-700 font-medium px-4 py-3 transition-colors"
          >
            Cancel
          </button>
        </div>
      </div>
    </form>
  )
}
