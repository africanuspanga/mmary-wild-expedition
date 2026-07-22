"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Map, Compass, Newspaper, Plus, ArrowRight } from "lucide-react"

interface Section {
  href: string
  icon: typeof Map
  iconColor: string
  iconBg: string
  title: string
  description: string
  endpoint: string
  countLabel: (n: number) => string
}

const sections: Section[] = [
  {
    href: "/admin/itineraries",
    icon: Map,
    iconColor: "text-brand-orange",
    iconBg: "bg-brand-orange/10",
    title: "Itineraries",
    description: "Manage safari packages and pricing",
    endpoint: "/api/itineraries",
    countLabel: (n) => `${n} package${n === 1 ? "" : "s"}`,
  },
  {
    href: "/admin/destinations",
    icon: Compass,
    iconColor: "text-brand-blue",
    iconBg: "bg-brand-blue/10",
    title: "Destinations",
    description: "Manage destination pages and content",
    endpoint: "/api/destinations",
    countLabel: (n) => `${n} destination${n === 1 ? "" : "s"}`,
  },
  {
    href: "/admin/blogs",
    icon: Newspaper,
    iconColor: "text-green-600",
    iconBg: "bg-green-600/10",
    title: "Blog Posts",
    description: "Write and manage blog articles",
    endpoint: "/api/blogs",
    countLabel: (n) => `${n} post${n === 1 ? "" : "s"}`,
  },
]

export default function AdminDashboard() {
  const [counts, setCounts] = useState<Record<string, number | null>>({})

  useEffect(() => {
    sections.forEach((s) => {
      fetch(s.endpoint)
        .then((r) => (r.ok ? r.json() : []))
        .then((data) =>
          setCounts((prev) => ({
            ...prev,
            [s.endpoint]: Array.isArray(data) ? data.length : 0,
          }))
        )
        .catch(() => setCounts((prev) => ({ ...prev, [s.endpoint]: null })))
    })
  }, [])

  return (
    <div>
      <h1 className="text-xl sm:text-2xl font-heading font-bold text-gray-900 mb-2">
        Dashboard
      </h1>
      <p className="text-gray-500 text-sm mb-8">Manage your website content</p>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 max-w-4xl">
        {sections.map((s) => {
          const count = counts[s.endpoint]
          return (
            <Link
              key={s.href}
              href={s.href}
              className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 sm:p-6 hover:shadow-md hover:-translate-y-0.5 transition-all group"
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`w-12 h-12 rounded-xl ${s.iconBg} flex items-center justify-center`}>
                  <s.icon className={`w-6 h-6 ${s.iconColor}`} />
                </div>
                {count != null && (
                  <span className="text-xs font-medium text-gray-400 bg-gray-50 px-2.5 py-1 rounded-full">
                    {s.countLabel(count)}
                  </span>
                )}
              </div>
              <h2 className="font-heading font-bold text-lg text-gray-900 mb-1 group-hover:text-brand-orange transition-colors">
                {s.title}
              </h2>
              <p className="text-gray-500 text-sm mb-3">{s.description}</p>
              <span className="inline-flex items-center gap-1 text-sm font-medium text-brand-orange opacity-0 group-hover:opacity-100 transition-opacity">
                Manage
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </Link>
          )
        })}
      </div>

      <div className="mt-10">
        <h2 className="text-lg font-heading font-bold text-gray-900 mb-4">Quick Actions</h2>
        <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3 max-w-md sm:max-w-none">
          <Link
            href="/admin/itineraries/new"
            className="inline-flex items-center justify-center gap-2 bg-brand-orange text-white px-4 py-3 sm:py-2.5 rounded-lg text-sm font-medium hover:bg-brand-orange-dark transition-colors"
          >
            <Plus className="w-4 h-4" />
            New Itinerary
          </Link>
          <Link
            href="/admin/destinations/new"
            className="inline-flex items-center justify-center gap-2 bg-brand-blue text-white px-4 py-3 sm:py-2.5 rounded-lg text-sm font-medium hover:bg-brand-blue/90 transition-colors"
          >
            <Plus className="w-4 h-4" />
            New Destination
          </Link>
          <Link
            href="/admin/blogs/new"
            className="inline-flex items-center justify-center gap-2 bg-green-600 text-white px-4 py-3 sm:py-2.5 rounded-lg text-sm font-medium hover:bg-green-700 transition-colors"
          >
            <Plus className="w-4 h-4" />
            New Blog Post
          </Link>
        </div>
      </div>
    </div>
  )
}
