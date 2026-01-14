import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { useEffect, useState } from 'react'
import {
  List as ListIcon,
  Map as MapIcon,
  Search,
  SlidersHorizontal,
} from 'lucide-react'
import { PropertyCard } from '@/components/PropertyCard'
import { ListingMap } from '@/components/Map'
import { getListingsGeoJson } from '@/services/listing'

interface ListingsSearch {
  minPrice?: number
  maxPrice?: number
  minBeds?: number
  minBaths?: number
  lat?: number
  lng?: number
  zoom?: number
  minLat?: number
  maxLat?: number
  minLng?: number
  maxLng?: number
}

export const Route = createFileRoute('/listings/')({
  validateSearch: (search: Record<string, unknown>): ListingsSearch => {
    return {
      minPrice: Number(search.minPrice) || undefined,
      maxPrice: Number(search.maxPrice) || undefined,
      minBeds: Number(search.minBeds) || undefined,
      minBaths: Number(search.minBaths) || undefined,
      lat: Number(search.lat) || 39.9526,
      lng: Number(search.lng) || -75.1652,
      zoom: Number(search.zoom) || 12,
      minLat: Number(search.minLat) || undefined,
      maxLat: Number(search.maxLat) || undefined,
      minLng: Number(search.minLng) || undefined,
      maxLng: Number(search.maxLng) || undefined,
    }
  },
  loaderDeps: ({ search }) => search,
  loader: async ({ deps }) => {
    const geojson = await getListingsGeoJson({ data: deps })
    return { geojson }
  },
  component: ListingsPage,
})

function ListingsPage() {
  const { geojson } = Route.useLoaderData()
  const search = Route.useSearch()
  const navigate = useNavigate({ from: Route.fullPath })
  const [viewMode, setViewMode] = useState<'split' | 'map' | 'list'>('split')

  // Handle mobile responsive view
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setViewMode('list')
      } else {
        setViewMode('split')
      }
    }
    handleResize()
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const updateFilters = (newFilters: Partial<ListingsSearch>) => {
    navigate({
      search: (prev) => ({ ...prev, ...newFilters }),
      replace: true,
    })
  }

  const listings = geojson?.features?.map((f: any) => f.properties) || []

  return (
    <div className="flex flex-col h-screen pt-24 bg-charcoal overflow-hidden">
      {/* Filter Bar */}
      <div className="glass-card mx-6 mb-4 p-4 rounded-2xl flex flex-wrap items-center gap-4 border-white/10 z-20">
        <div className="flex-1 min-w-[200px] relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gold" />
          <input
            placeholder="Search Philadelphia neighborhoods..."
            className="w-full bg-white/5 border border-white/10 rounded-xl py-2 pl-10 pr-4 text-white focus:outline-none focus:border-gold/50"
          />
        </div>

        <div className="flex items-center gap-3">
          <select
            onChange={(e) =>
              updateFilters({ minPrice: Number(e.target.value) })
            }
            className="bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-sm text-white focus:outline-none"
            value={search.minPrice || ''}
          >
            <option value="">Min Price</option>
            <option value="100000">$100k</option>
            <option value="300000">$300k</option>
            <option value="500000">$500k</option>
            <option value="750000">$750k</option>
            <option value="1000000">$1M</option>
          </select>

          <select
            onChange={(e) => updateFilters({ minBeds: Number(e.target.value) })}
            className="bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-sm text-white focus:outline-none"
            value={search.minBeds || ''}
          >
            <option value="">Beds</option>
            <option value="1">1+ Bed</option>
            <option value="2">2+ Beds</option>
            <option value="3">3+ Beds</option>
            <option value="4">4+ Beds</option>
          </select>
        </div>

        <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-white hover:bg-white/10 transition-all">
          <SlidersHorizontal className="w-4 h-4" />
          <span className="text-sm font-bold">More Filters</span>
        </button>

        <div className="md:hidden flex items-center gap-2 ml-auto">
          <button
            onClick={() => setViewMode(viewMode === 'map' ? 'list' : 'map')}
            className="p-2 rounded-xl bg-gold text-charcoal shadow-lg"
          >
            {viewMode === 'map' ? (
              <ListIcon className="w-5 h-5" />
            ) : (
              <MapIcon className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex overflow-hidden relative">
        {/* Sidebar List */}
        <div
          className={`
          ${viewMode === 'list' || viewMode === 'split' ? 'w-full md:w-[40%] lg:w-[35%]' : 'hidden'}
          h-full overflow-y-auto px-6 pb-20 space-y-6 scroll-smooth
        `}
        >
          <div className="flex justify-between items-center py-4">
            <h2 className="text-xl font-display font-bold text-white">
              {listings.length} Properties Found
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6">
            {listings.map((item: any, idx: number) => (
              <PropertyCard
                key={item.id}
                {...item}
                index={idx}
                image="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80"
              />
            ))}
          </div>
        </div>

        {/* Map Area */}
        <div
          className={`
          ${viewMode === 'map' || viewMode === 'split' ? 'flex-1' : 'hidden'}
          h-full border-l border-white/10 relative min-h-[500px]
        `}
        >
          <ListingMap
            center={[search.lng || -75.1652, search.lat || 39.9526]}
            zoom={search.zoom || 12}
            geojson={geojson}
            onBoundsChange={(bounds) => {
              updateFilters({
                minLat: bounds.minLat,
                maxLat: bounds.maxLat,
                minLng: bounds.minLng,
                maxLng: bounds.maxLng,
              })
            }}
          />
        </div>
      </div>
    </div>
  )
}
