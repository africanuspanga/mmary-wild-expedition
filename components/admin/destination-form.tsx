"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Plus, Trash2, ArrowLeft } from "lucide-react"
import ImageUpload from "./image-upload"

interface DestinationFormData {
  slug: string
  name: string
  tagline: string
  description: string
  image_url: string
  highlights: string[]
  best_time: string
  activities: string[]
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

export default function DestinationForm({ initialData, isEdit }: Props) {
  const router = useRouter()
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState("")

  const [form, setForm] = useState<DestinationFormData>({
    slug: initialData?.slug || "",
    name: initialData?.name || "",
    tagline: initialData?.tagline || "",
    description: initialData?.description || "",
    image_url: initialData?.image_url || "",
    highlights: initialData?.highlights || [""],
    best_time: initialData?.best_time || "",
    activities: initialData?.activities || [""],
    sort_order: initialData?.sort_order ?? 0,
  })

  function updateField(field: keyof DestinationFormData, value: any) {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  function handleNameChange(name: string) {
    updateField("name", name)
    if (!isEdit) {
      updateField("slug", slugify(name))
    }
  }

  // String list helpers
  function addToList(field: "highlights" | "activities") {
    updateField(field, [...form[field], ""])
  }
  function updateListItem(field: "highlights" | "activities", index: number, value: string) {
    const updated = [...form[field]]
    updated[index] = value
    updateField(field, updated)
  }
  function removeFromList(field: "highlights" | "activities", index: number) {
    updateField(field, form[field].filter((_, i) => i !== index))
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSaving(true)
    setError("")

    const payload = {
      ...form,
      highlights: form.highlights.filter(Boolean),
      activities: form.activities.filter(Boolean),
    }

    try {
      const url = isEdit ? `/api/destinations/${initialData.id}` : "/api/destinations"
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

      router.push("/admin/destinations")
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
          onClick={() => router.push("/admin/destinations")}
          className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h1 className="text-2xl font-heading font-bold text-gray-900">
            {isEdit ? "Edit Destination" : "New Destination"}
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
            <label className={labelClass}>Name</label>
            <input
              type="text"
              required
              value={form.name}
              onChange={(e) => handleNameChange(e.target.value)}
              className={inputClass}
              placeholder="e.g. Serengeti National Park"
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
              placeholder="serengeti"
            />
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className={labelClass}>Tagline</label>
              <input
                type="text"
                value={form.tagline}
                onChange={(e) => updateField("tagline", e.target.value)}
                className={inputClass}
                placeholder="e.g. Home of the Great Migration"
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
            <label className={labelClass}>Description</label>
            <textarea
              required
              value={form.description}
              onChange={(e) => updateField("description", e.target.value)}
              rows={5}
              className={inputClass}
              placeholder="Full destination description"
            />
          </div>

          <div>
            <label className={labelClass}>Best Time to Visit</label>
            <textarea
              value={form.best_time}
              onChange={(e) => updateField("best_time", e.target.value)}
              rows={2}
              className={inputClass}
              placeholder="e.g. June to October for the Great Migration river crossings..."
            />
          </div>
        </section>

        {/* Image */}
        <section className="bg-white rounded-xl border border-gray-100 p-6 space-y-4">
          <h2 className="font-heading font-bold text-gray-900">Image</h2>
          <ImageUpload value={form.image_url} onChange={(url) => updateField("image_url", url)} />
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

        {/* Activities */}
        <section className="bg-white rounded-xl border border-gray-100 p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-heading font-bold text-gray-900">Activities</h2>
            <button
              type="button"
              onClick={() => addToList("activities")}
              className="inline-flex items-center gap-1 text-sm text-brand-orange hover:text-brand-orange-dark font-medium"
            >
              <Plus className="w-4 h-4" /> Add
            </button>
          </div>
          {form.activities.map((item, i) => (
            <div key={i} className="flex items-center gap-3">
              <input
                type="text"
                value={item}
                onChange={(e) => updateListItem("activities", i, e.target.value)}
                className={`${inputClass} flex-1`}
                placeholder="Enter activity"
              />
              <button
                type="button"
                onClick={() => removeFromList("activities", i)}
                className="p-2 text-gray-300 hover:text-red-500 transition-colors"
              >
                <Trash2 className="w-4 h-4" />
              </button>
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
            {saving ? "Saving..." : isEdit ? "Update Destination" : "Create Destination"}
          </button>
          <button
            type="button"
            onClick={() => router.push("/admin/destinations")}
            className="text-gray-500 hover:text-gray-700 font-medium px-4 py-3 transition-colors"
          >
            Cancel
          </button>
        </div>
      </div>
    </form>
  )
}
