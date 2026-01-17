import { Link, createFileRoute, useNavigate } from '@tanstack/react-router'
import {
  ArrowRight,
  Bath,
  BedDouble,
  Calendar,
  ChevronLeft,
  Heart,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Share2,
  ShieldCheck,
  Square,
  User,
} from 'lucide-react'
import { useState } from 'react'
import { toast } from 'sonner'
import { getListingById } from '@/services/listing'
import { ListingMap } from '@/components/Map'
import { authClient } from '@/lib/auth-client'
import { useSubmitInquiry, useToggleFavorite } from '@/hooks/user-action-hooks'

export const Route = createFileRoute('/listings/$id')({
  loader: async ({ params }) => {
    const listing = await getListingById({ data: params.id })
    if (!listing) throw new Error('Listing not found')
    return { listing }
  },
  component: PropertyDetailsPage,
})

function PropertyDetailsPage() {
  const { listing } = Route.useLoaderData()
  const navigate = useNavigate()
  const { data: session } = authClient.useSession()
  const toggleFavoriteMutation = useToggleFavorite()
  const submitInquiryMutation = useSubmitInquiry()

  const [activeImage, setActiveImage] = useState(0)
  const [message, setMessage] = useState('')

  const handleAction = async (action: () => Promise<void> | void) => {
    if (!session) {
      toast.error('Membership Required', {
        description: 'Please sign in to access exclusive features.',
        action: {
          label: 'Sign In',
          onClick: () =>
            navigate({
              to: '/login',
              search: { redirect: window.location.href },
            }),
        },
      })
      return
    }
    await action()
  }

  const toggleFavorite = () => {
    handleAction(() => {
      toggleFavoriteMutation.mutate(listing.id)
    })
  }

  const sendInquiry = () => {
    handleAction(() => {
      submitInquiryMutation.mutate({
        listingId: listing.id,
        name: session?.user.name || '',
        email: session?.user.email || '',
        message: message || `I am interested in ${listing.title}`,
      })
    })
  }

  const formattedPrice = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(listing.price)

  const geojson = {
    type: 'FeatureCollection',
    features: [
      {
        type: 'Feature',
        geometry: {
          type: 'Point',
          coordinates: [listing.longitude, listing.latitude],
        },
        properties: {
          id: listing.id,
          title: listing.title,
          price: listing.price,
        },
      },
    ],
  }

  return (
    <div className="min-h-screen bg-charcoal pb-20 pt-24">
      <div className="container mx-auto px-6">
        {/* Navigation & Actions */}
        <div className="flex items-center justify-between mb-8">
          <Link
            to="/listings"
            className="flex items-center gap-2 text-white/60 hover:text-gold transition-colors font-bold group"
          >
            <ChevronLeft className="w-5 h-5 transition-transform group-hover:-translate-x-1" />
            Back to Search
          </Link>
          <div className="flex gap-4">
            <button className="w-12 h-12 rounded-full glass-card flex items-center justify-center text-white hover:text-gold transition-all">
              <Share2 className="w-5 h-5" />
            </button>
            <button
              onClick={toggleFavorite}
              disabled={toggleFavoriteMutation.isPending}
              className="w-12 h-12 rounded-full glass-card flex items-center justify-center text-white hover:text-red-500 transition-all disabled:opacity-50"
            >
              {toggleFavoriteMutation.isPending ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <Heart className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {/* Cinematic Gallery */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-12">
          <div className="lg:col-span-8 group relative aspect-[16/9] rounded-[2rem] overflow-hidden glass-card">
            <img
              src={
                listing.images[activeImage]?.url ||
                'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80'
              }
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
              alt={listing.title}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
            <div className="absolute bottom-8 left-8 right-8 flex justify-between items-end">
              <div className="space-y-2">
                <span className="bg-gold text-charcoal px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest">
                  Featured Residence
                </span>
                <h1 className="text-4xl md:text-5xl font-display font-black text-white drop-shadow-2xl">
                  {listing.title}
                </h1>
              </div>
              <div className="text-white/60 text-sm font-bold bg-black/40 backdrop-blur-md px-4 py-2 rounded-xl">
                {activeImage + 1} / {listing.images.length || 1}
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 flex flex-col gap-4 overflow-y-auto max-h-[600px] pr-2 custom-scrollbar">
            {listing.images.map((img, idx) => (
              <button
                key={img.id}
                onClick={() => setActiveImage(idx)}
                className={`relative aspect-video rounded-2xl overflow-hidden transition-all duration-300 border-2 ${activeImage === idx ? 'border-gold shadow-lg shadow-gold/20 scale-[0.98]' : 'border-transparent opacity-60 hover:opacity-100'}`}
              >
                <img
                  src={img.url}
                  className="w-full h-full object-cover"
                  alt={`Gallery ${idx}`}
                />
              </button>
            ))}
          </div>
        </div>

        {/* Property Info Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-12">
            {/* Quick Stats Bar */}
            <div className="glass-card rounded-3xl p-8 grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-white/10">
              <div className="space-y-1 text-center md:text-left">
                <span className="text-white/40 text-[10px] uppercase tracking-widest font-black">
                  Price
                </span>
                <p className="text-2xl font-display font-black text-gold">
                  {formattedPrice}
                </p>
              </div>
              <div className="space-y-1 pl-8">
                <span className="text-white/40 text-[10px] uppercase tracking-widest font-black">
                  Bedrooms
                </span>
                <div className="flex items-center gap-2">
                  <BedDouble className="w-5 h-5 text-gold" />
                  <p className="text-xl font-bold text-white">
                    {listing.bedrooms}
                  </p>
                </div>
              </div>
              <div className="space-y-1 pl-8">
                <span className="text-white/40 text-[10px] uppercase tracking-widest font-black">
                  Bathrooms
                </span>
                <div className="flex items-center gap-2">
                  <Bath className="w-5 h-5 text-gold" />
                  <p className="text-xl font-bold text-white">
                    {listing.bathrooms}
                  </p>
                </div>
              </div>
              <div className="space-y-1 pl-8">
                <span className="text-white/40 text-[10px] uppercase tracking-widest font-black">
                  Square Feet
                </span>
                <div className="flex items-center gap-2">
                  <Square className="w-5 h-5 text-gold" />
                  <p className="text-xl font-bold text-white">
                    {listing.sqft.toLocaleString()}
                  </p>
                </div>
              </div>
            </div>

            {/* Detailed Description */}
            <div className="space-y-6">
              <h2 className="text-3xl font-display font-black text-white flex items-center gap-4">
                Property Overview
                <div className="h-px flex-1 bg-white/10" />
              </h2>
              <p className="text-white/70 text-lg leading-relaxed font-medium">
                {listing.description}
              </p>
            </div>

            {/* Features List */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="glass-card rounded-3xl p-8 space-y-4">
                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-gold" />
                  Interior Features
                </h3>
                <ul className="space-y-3">
                  {[
                    "Chef's Kitchen",
                    'Hardwood Floors',
                    'Smart Home Integration',
                    'Wine Cellar',
                    'Heated Floors',
                  ].map((f) => (
                    <li
                      key={f}
                      className="flex items-center gap-3 text-white/60 text-sm font-bold"
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-gold" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="glass-card rounded-3xl p-8 space-y-4">
                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-gold" />
                  Property Details
                </h3>
                <div className="space-y-4">
                  <div className="flex justify-between border-b border-white/5 pb-2">
                    <span className="text-white/40 text-xs font-bold uppercase">
                      Year Built
                    </span>
                    <span className="text-white text-sm font-black text-gold">
                      2022
                    </span>
                  </div>
                  <div className="flex justify-between border-b border-white/5 pb-2">
                    <span className="text-white/40 text-xs font-bold uppercase">
                      Property Type
                    </span>
                    <span className="text-white text-sm font-black">
                      Single Family
                    </span>
                  </div>
                  <div className="flex justify-between border-b border-white/5 pb-2">
                    <span className="text-white/40 text-xs font-bold uppercase">
                      HOA Fees
                    </span>
                    <span className="text-white text-sm font-black">
                      $450 / mo
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Map Location */}
            <div className="space-y-6">
              <h2 className="text-3xl font-display font-black text-white flex items-center gap-4">
                Location
                <div className="h-px flex-1 bg-white/10" />
              </h2>
              <div className="flex items-center gap-2 text-white/60 font-bold mb-4">
                <MapPin className="w-5 h-5 text-gold" />
                {listing.address}, {listing.city}, {listing.state}{' '}
                {listing.zipCode}
              </div>
              <div className="h-[400px] rounded-3xl overflow-hidden border border-white/10 shadow-2xl relative">
                <ListingMap
                  center={[listing.longitude, listing.latitude]}
                  zoom={15}
                  geojson={geojson}
                />
              </div>
            </div>
          </div>

          {/* Sticky Sidebar (Contact Agent) */}
          <div className="lg:col-span-1">
            <div className="sticky top-32 space-y-6">
              <div className="glass-card rounded-[2.5rem] p-8 space-y-8 border-gold/20 shadow-2xl shadow-gold/5">
                <div className="text-center space-y-4">
                  <div className="relative w-24 h-24 mx-auto">
                    <div className="absolute inset-0 bg-gold rounded-full blur-xl opacity-20" />
                    <img
                      src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=200&q=80"
                      className="relative w-full h-full object-cover rounded-full border-2 border-gold/50"
                      alt="Agent"
                    />
                  </div>
                  <div>
                    <h4 className="text-xl font-display font-black text-white">
                      Alexander Sterling
                    </h4>
                    <p className="text-gold text-xs font-black uppercase tracking-widest">
                      Senior Portfolio Advisor
                    </p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-white/40 text-[10px] uppercase tracking-widest font-black ml-4">
                      Inquiry Message
                    </label>
                    <textarea
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="I am interested in this property..."
                      className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white text-sm focus:outline-none focus:border-gold/50 min-h-[120px] resize-none"
                    />
                  </div>
                  <button
                    onClick={sendInquiry}
                    disabled={submitInquiryMutation.isPending}
                    className="premium-button w-full flex items-center justify-center gap-2 group py-4 disabled:opacity-50"
                  >
                    {submitInquiryMutation.isPending ? (
                      <Loader2 className="w-5 h-5 animate-spin text-charcoal" />
                    ) : (
                      <>
                        Send Inquiry
                        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                      </>
                    )}
                  </button>
                </div>

                <div className="flex justify-between items-center pt-6 border-t border-white/10">
                  <button className="flex items-center gap-2 text-white/60 hover:text-gold transition-colors font-bold text-xs">
                    <Phone className="w-4 h-4" />
                    Call
                  </button>
                  <div className="w-px h-4 bg-white/10" />
                  <button className="flex items-center gap-2 text-white/60 hover:text-gold transition-colors font-bold text-xs">
                    <Mail className="w-4 h-4" />
                    Email
                  </button>
                  <div className="w-px h-4 bg-white/10" />
                  <button className="flex items-center gap-2 text-white/60 hover:text-gold transition-colors font-bold text-xs">
                    <User className="w-4 h-4" />
                    Agent Profile
                  </button>
                </div>
              </div>

              {/* Safety/Trust Badge */}
              <div className="glass-card rounded-2xl p-4 flex items-center gap-4 border-white/5">
                <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center text-gold">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-white text-xs font-black">
                    Identity Verified
                  </p>
                  <p className="text-white/40 text-[10px] font-bold">
                    This agent is top-rated (4.9/5)
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(255, 255, 255, 0.05);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: oklch(0.85 0.12 85 / 0.3);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: oklch(0.85 0.12 85 / 0.6);
        }
      `}</style>
    </div>
  )
}
