"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { ArrowLeft } from "lucide-react"
import ImageUpload from "./image-upload"

interface BlogFormData {
  slug: string
  title: string
  excerpt: string
  content: string
  image_url: string
  category: string
  author: string
  read_time: string
  is_published: boolean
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

function estimateReadTime(content: string): string {
  const words = content.trim().split(/\s+/).length
  const minutes = Math.max(1, Math.round(words / 200))
  return `${minutes} min read`
}

export default function BlogForm({ initialData, isEdit }: Props) {
  const router = useRouter()
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState("")

  const [form, setForm] = useState<BlogFormData>({
    slug: initialData?.slug || "",
    title: initialData?.title || "",
    excerpt: initialData?.excerpt || "",
    content: initialData?.content || "",
    image_url: initialData?.image_url || "",
    category: initialData?.category || "",
    author: initialData?.author || "Mmary Wild Expedition",
    read_time: initialData?.read_time || "",
    is_published: initialData?.is_published ?? true,
  })

  function updateField(field: keyof BlogFormData, value: any) {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  function handleTitleChange(title: string) {
    updateField("title", title)
    if (!isEdit) {
      updateField("slug", slugify(title))
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSaving(true)
    setError("")

    const payload = {
      ...form,
      read_time: form.read_time || estimateReadTime(form.content),
    }

    try {
      const url = isEdit ? `/api/blogs/${initialData.id}` : "/api/blogs"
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

      router.push("/admin/blogs")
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
          onClick={() => router.push("/admin/blogs")}
          className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h1 className="text-2xl font-heading font-bold text-gray-900">
            {isEdit ? "Edit Blog Post" : "New Blog Post"}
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
              placeholder="e.g. Best Time to Visit the Serengeti"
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
              placeholder="best-time-to-visit-the-serengeti"
            />
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className={labelClass}>Category</label>
              <input
                type="text"
                value={form.category}
                onChange={(e) => updateField("category", e.target.value)}
                className={inputClass}
                placeholder="e.g. Safari Tips"
              />
            </div>
            <div>
              <label className={labelClass}>Author</label>
              <input
                type="text"
                value={form.author}
                onChange={(e) => updateField("author", e.target.value)}
                className={inputClass}
              />
            </div>
          </div>

          <div>
            <label className={labelClass}>Excerpt (short summary for listing cards)</label>
            <textarea
              required
              value={form.excerpt}
              onChange={(e) => updateField("excerpt", e.target.value)}
              rows={2}
              className={inputClass}
              placeholder="Short summary shown on the blog listing page"
            />
          </div>

          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              id="is_published"
              checked={form.is_published}
              onChange={(e) => updateField("is_published", e.target.checked)}
              className="w-4 h-4 rounded border-gray-300 text-brand-orange focus:ring-brand-orange"
            />
            <label htmlFor="is_published" className="text-sm text-gray-700">
              Published (visible on the website)
            </label>
          </div>
        </section>

        {/* Image */}
        <section className="bg-white rounded-xl border border-gray-100 p-6 space-y-4">
          <h2 className="font-heading font-bold text-gray-900">Cover Image</h2>
          <ImageUpload value={form.image_url} onChange={(url) => updateField("image_url", url)} />
        </section>

        {/* Content */}
        <section className="bg-white rounded-xl border border-gray-100 p-6 space-y-4">
          <h2 className="font-heading font-bold text-gray-900">Content</h2>
          <div>
            <label className={labelClass}>
              Article Body
              <span className="font-normal text-gray-400 ml-2">
                Separate paragraphs with a blank line. Start a line with ## for a section heading.
              </span>
            </label>
            <textarea
              required
              value={form.content}
              onChange={(e) => updateField("content", e.target.value)}
              rows={20}
              className={`${inputClass} font-mono text-xs leading-relaxed`}
              placeholder={"## A Section Heading\n\nFirst paragraph text...\n\nSecond paragraph text..."}
            />
            <p className="text-xs text-gray-400 mt-1.5">
              {form.content.trim() ? `${form.content.trim().split(/\s+/).length} words — ${estimateReadTime(form.content)}` : "Read time is calculated automatically"}
            </p>
          </div>
        </section>

        {/* Submit */}
        <div className="flex items-center gap-4">
          <button
            type="submit"
            disabled={saving}
            className="bg-brand-orange hover:bg-brand-orange-dark text-white font-semibold px-8 py-3 rounded-lg transition-colors disabled:opacity-50"
          >
            {saving ? "Saving..." : isEdit ? "Update Post" : "Publish Post"}
          </button>
          <button
            type="button"
            onClick={() => router.push("/admin/blogs")}
            className="text-gray-500 hover:text-gray-700 font-medium px-4 py-3 transition-colors"
          >
            Cancel
          </button>
        </div>
      </div>
    </form>
  )
}
