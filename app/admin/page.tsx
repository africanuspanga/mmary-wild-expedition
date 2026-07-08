import Link from "next/link"
import { Map, Compass, Newspaper, Plus } from "lucide-react"

export default function AdminDashboard() {
  return (
    <div>
      <h1 className="text-2xl font-heading font-bold text-gray-900 mb-2">Dashboard</h1>
      <p className="text-gray-500 text-sm mb-8">Manage your website content</p>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl">
        <Link
          href="/admin/itineraries"
          className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow group"
        >
          <Map className="w-10 h-10 text-brand-orange mb-4" />
          <h2 className="font-heading font-bold text-lg text-gray-900 mb-1 group-hover:text-brand-orange transition-colors">
            Itineraries
          </h2>
          <p className="text-gray-500 text-sm">Manage safari packages and pricing</p>
        </Link>

        <Link
          href="/admin/destinations"
          className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow group"
        >
          <Compass className="w-10 h-10 text-brand-blue mb-4" />
          <h2 className="font-heading font-bold text-lg text-gray-900 mb-1 group-hover:text-brand-orange transition-colors">
            Destinations
          </h2>
          <p className="text-gray-500 text-sm">Manage destination pages and content</p>
        </Link>

        <Link
          href="/admin/blogs"
          className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow group"
        >
          <Newspaper className="w-10 h-10 text-green-600 mb-4" />
          <h2 className="font-heading font-bold text-lg text-gray-900 mb-1 group-hover:text-brand-orange transition-colors">
            Blog Posts
          </h2>
          <p className="text-gray-500 text-sm">Write and manage blog articles</p>
        </Link>
      </div>

      <div className="mt-10">
        <h2 className="text-lg font-heading font-bold text-gray-900 mb-4">Quick Actions</h2>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/admin/itineraries/new"
            className="inline-flex items-center gap-2 bg-brand-orange text-white px-4 py-2.5 rounded-lg text-sm font-medium hover:bg-brand-orange-dark transition-colors"
          >
            <Plus className="w-4 h-4" />
            New Itinerary
          </Link>
          <Link
            href="/admin/destinations/new"
            className="inline-flex items-center gap-2 bg-brand-blue text-white px-4 py-2.5 rounded-lg text-sm font-medium hover:bg-brand-blue/90 transition-colors"
          >
            <Plus className="w-4 h-4" />
            New Destination
          </Link>
          <Link
            href="/admin/blogs/new"
            className="inline-flex items-center gap-2 bg-green-600 text-white px-4 py-2.5 rounded-lg text-sm font-medium hover:bg-green-700 transition-colors"
          >
            <Plus className="w-4 h-4" />
            New Blog Post
          </Link>
        </div>
      </div>
    </div>
  )
}
