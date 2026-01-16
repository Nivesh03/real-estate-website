import { ArrowUpRight, Bath, BedDouble, MapPin, Square } from 'lucide-react'
import { Link } from '@tanstack/react-router'

interface PropertyCardProps {
  id: string
  title: string
  price: number
  address: string
  bedrooms: number
  bathrooms: number
  sqft: number
  image: string
  index: number
}

export function PropertyCard({
  id,
  title,
  price,
  address,
  bedrooms,
  bathrooms,
  sqft,
  image,
  index,
}: PropertyCardProps) {
  const formattedPrice = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(price)

  return (
    <div
      className="group relative glass-card overflow-hidden rounded-3xl transition-all duration-500 hover:-translate-y-2"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <div className="aspect-[4/5] overflow-hidden">
        <img
          src={image}
          alt={title}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent" />
      </div>

      <div className="absolute top-4 right-4">
        <span className="bg-gold text-charcoal px-4 py-1.5 rounded-full text-sm font-black shadow-2xl">
          For Sale
        </span>
      </div>

      <div className="absolute bottom-0 left-0 right-0 p-6 space-y-4 bg-gradient-to-t from-black/80 to-transparent backdrop-blur-[2px]">
        <div>
          <h3 className="text-2xl font-bold text-white mb-1 leading-tight group-hover:text-gold transition-colors drop-shadow-2xl">
            {title}
          </h3>
          <div className="flex items-center text-white text-sm font-bold drop-shadow-md">
            <MapPin className="w-3.5 h-3.5 mr-1 text-gold" />
            {address}
          </div>
        </div>

        <div className="text-3xl font-display font-black text-white drop-shadow-[0_4px_4px_rgba(0,0,0,0.5)]">
          {formattedPrice}
        </div>

        <div className="grid grid-cols-3 gap-4 pt-4 border-t border-white/30">
          <div className="flex flex-col gap-1">
            <span className="text-gold text-[10px] uppercase tracking-wider font-black">
              Beds
            </span>
            <div className="flex items-center text-white text-sm font-black">
              <BedDouble className="w-4 h-4 mr-1.5 text-gold" />
              {bedrooms}
            </div>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-gold text-[10px] uppercase tracking-wider font-black">
              Baths
            </span>
            <div className="flex items-center text-white text-sm font-black">
              <Bath className="w-4 h-4 mr-1.5 text-gold" />
              {bathrooms}
            </div>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-gold text-[10px] uppercase tracking-wider font-black">
              Sqft
            </span>
            <div className="flex items-center text-white text-sm font-black">
              <Square className="w-4 h-4 mr-1.5 text-gold" />
              {sqft}
            </div>
          </div>
        </div>

        <Link
          to="/listings/$id"
          params={{ id }}
          className="flex items-center justify-center w-full py-3 bg-white/10 hover:bg-gold hover:text-charcoal rounded-xl transition-all duration-300 group/btn"
        >
          <span className="font-semibold mr-2">View Details</span>
          <ArrowUpRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
        </Link>
      </div>
    </div>
  )
}
