import { createFileRoute, Link } from '@tanstack/react-router'
import {
  Search,
  Map as MapIcon,
  ChevronRight,
  Play,
  Star,
  Building2,
  Users2,
  Trophy,
} from 'lucide-react'
import { PropertyCard } from '@/components/PropertyCard'
import { getListingsGeoJson } from '@/services/listing'

export const Route = createFileRoute('/')({
  component: LandingPage,
  loader: async () => {
    const geoJson = await getListingsGeoJson({ data: {} })
    // Return top 3 for featured
    return geoJson.features.slice(0, 3).map((f) => ({
      id: f.properties.id,
      title: f.properties.title,
      price: f.properties.price,
      address: f.properties.address,
      bedrooms: f.properties.bedrooms,
      bathrooms: f.properties.bathrooms,
      sqft: f.properties.sqft,
      image:
        'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80', // Fallback
    }))
  },
})

function LandingPage() {
  const featuredListings = Route.useLoaderData()

  return (
    <div className="min-h-screen">
      {/* Cinematic Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=2000&q=80"
            className="w-full h-full object-cover scale-105"
            alt="Luxury Philadelphia Property"
          />
          {/* Extremely robust overlays for text legibility */}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/60" />
          <div className="absolute inset-0 bg-black/40" />
        </div>

        <div className="container relative z-10 mx-auto px-6 text-center space-y-8 max-w-4xl">
          <div className="space-y-4 animate-reveal">
            <span className="inline-flex items-center gap-2 px-6 py-2.5 bg-gold text-charcoal rounded-full text-xs font-black uppercase tracking-[0.2em] shadow-2xl">
              <Star className="w-3.5 h-3.5 fill-charcoal" />
              Philadelphia's Premier Real Estate
            </span>
            <h1 className="text-6xl md:text-8xl font-display font-black text-white leading-[1.1] drop-shadow-[0_8px_8px_rgba(0,0,0,0.8)]">
              Elevating the Art of{' '}
              <span className="text-gradient">Modern Living</span>
            </h1>
            <p className="text-xl md:text-2xl text-white font-bold max-w-2xl mx-auto drop-shadow-[0_4px_4px_rgba(0,0,0,0.8)] leading-relaxed">
              Discover a curated collection of Philadelphia's most prestigious
              properties, where architectural excellence meets refined urban
              living.
            </p>
          </div>

          <div className="glass-card p-2 rounded-2xl md:rounded-full max-w-3xl mx-auto flex flex-col md:flex-row gap-2 animate-reveal delay-300 shadow-2xl border-white/20">
            <div className="flex-1 flex items-center px-6 gap-4 border-b md:border-b-0 md:border-r border-white/20">
              <Search className="w-5 h-5 text-gold" />
              <input
                placeholder="Search neighborhood, street, or zip..."
                className="w-full bg-transparent py-4 text-white font-bold focus:outline-none placeholder:text-white/60"
              />
            </div>
            <Link
              to="/" // Map page link later
              className="premium-button flex items-center justify-center gap-2 group"
            >
              <MapIcon className="w-4 h-4" />
              <span className="font-black">Explore Map</span>
              <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="flex justify-center gap-12 pt-8 animate-reveal delay-500 transition-all duration-500">
            <div className="flex flex-col items-center gap-2">
              <span className="text-3xl font-display font-black text-white drop-shadow-md">
                500+
              </span>
              <span className="text-xs uppercase tracking-widest text-gold font-black drop-shadow-sm">
                Sold
              </span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <span className="text-3xl font-display font-black text-white drop-shadow-md">
                4.9/5
              </span>
              <span className="text-xs uppercase tracking-widest text-gold font-black drop-shadow-sm">
                Rating
              </span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <span className="text-3xl font-display font-black text-white drop-shadow-md">
                $1.2B
              </span>
              <span className="text-xs uppercase tracking-widest text-gold font-black drop-shadow-sm">
                Volume
              </span>
            </div>
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/40 rounded-full flex justify-center p-2">
            <div className="w-1 h-2 bg-gold rounded-full" />
          </div>
        </div>
      </section>

      {/* Featured Collections */}
      <section className="py-32 px-6 container mx-auto bg-charcoal/20">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="space-y-4 max-w-xl">
            <h2 className="text-gold text-base font-black uppercase tracking-[0.5em]">
              Curated Portfolio
            </h2>
            <h3 className="text-5xl md:text-6xl font-display font-black text-white leading-tight drop-shadow-md">
              Exceptional Properties <br />
              <span className="font-normal italic text-gold underline underline-offset-8 decoration-gold/30">
                Tailored to You
              </span>
            </h3>
          </div>
          <Link
            to="/"
            className="text-white font-black hover:text-gold transition-colors flex items-center gap-3 group border-b-2 border-gold pb-2 text-lg shadow-sm"
          >
            View All Listings
            <ChevronRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredListings.map((property, idx) => (
            <PropertyCard key={property.id} {...property} index={idx} />
          ))}
        </div>
      </section>

      {/* Neighborhood Showcase - Asymmetric Layout */}
      <section className="py-32 bg-white/[0.02]">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 space-y-8">
              <div className="space-y-4">
                <h2 className="text-gold text-sm font-black uppercase tracking-[0.3em]">
                  The Collection
                </h2>
                <h3 className="text-6xl font-display font-black text-white leading-tight">
                  Philly's Finest <br />{' '}
                  <span className="text-gradient">Neighborhoods</span>
                </h3>
              </div>
              <p className="text-white font-bold text-lg leading-relaxed drop-shadow-sm">
                From the historic cobblestones of Society Hill to the
                avant-garde energy of Fishtown, explore the diverse tapestries
                that make Philadelphia one of America's most desirable urban
                escapes.
              </p>
              <div className="grid grid-cols-2 gap-8 py-8 border-y border-white/20">
                <div className="space-y-2">
                  <h4 className="text-white font-black text-xl">Rittenhouse</h4>
                  <p className="text-gold font-bold text-sm italic">
                    The Pinnacle of Luxury
                  </p>
                </div>
                <div className="space-y-2">
                  <h4 className="text-white font-black text-xl">Fishtown</h4>
                  <p className="text-gold font-bold text-sm italic">
                    Culture & Innovation
                  </p>
                </div>
              </div>
              <button className="premium-button">
                Explore Neighborhood Guide
              </button>
            </div>

            <div className="lg:col-span-7 grid grid-cols-2 gap-6 relative">
              <div className="space-y-6 pt-12">
                <div className="aspect-[4/5] rounded-3xl overflow-hidden glass-card group relative border-white/20">
                  <img
                    src="https://images.unsplash.com/photo-1514924013411-cbf25faa35bb?auto=format&fit=crop&w=800&q=80"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    alt="Society Hill"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent flex items-end p-6">
                    <div className="bg-black/80 backdrop-blur-md px-6 py-3 rounded-2xl border-2 border-gold/40 relative z-10 shadow-2xl">
                      <span className="text-white text-xl font-display font-black">
                        Society Hill
                      </span>
                    </div>
                  </div>
                </div>
                <div className="aspect-square rounded-3xl overflow-hidden glass-card group relative border-white/20">
                  <img
                    src="https://images.unsplash.com/photo-1580587771525-78b9daa3b914?auto=format&fit=crop&w=800&q=80"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    alt="Chestnut Hill"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent flex items-end p-6">
                    <div className="bg-black/80 backdrop-blur-md px-6 py-3 rounded-2xl border-2 border-gold/40 relative z-10 shadow-2xl">
                      <span className="text-white text-xl font-display font-black">
                        Chestnut Hill
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="space-y-6">
                <div className="aspect-square rounded-3xl overflow-hidden glass-card group relative border-white/20">
                  <img
                    src="https://images.unsplash.com/photo-1572120360610-d971b9d7767c?auto=format&fit=crop&w=800&q=80"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    alt="Fishtown"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent flex items-end p-6">
                    <div className="bg-black/80 backdrop-blur-md px-6 py-3 rounded-2xl border-2 border-gold/40 relative z-10 shadow-2xl">
                      <span className="text-white text-xl font-display font-black">
                        Fishtown
                      </span>
                    </div>
                  </div>
                </div>
                <div className="aspect-[4/5] rounded-3xl overflow-hidden glass-card group relative border-white/20">
                  <img
                    src="https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=800&q=80"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    alt="University City"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent flex items-end p-6">
                    <div className="bg-black/80 backdrop-blur-md px-6 py-3 rounded-2xl border-2 border-gold/40 relative z-10 shadow-2xl">
                      <span className="text-white text-xl font-display font-black">
                        University City
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust / Stats Section */}
      <section className="py-24 container mx-auto px-6">
        <div className="glass-card rounded-[4rem] p-12 md:p-20 grid grid-cols-1 md:grid-cols-3 gap-12 text-center items-center relative overflow-hidden border-white/20">
          <div className="absolute top-0 right-0 w-64 h-64 bg-gold/10 blur-[100px] rounded-full" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500/10 blur-[100px] rounded-full" />

          <div className="space-y-4">
            <Building2 className="w-12 h-12 text-gold mx-auto mb-4" />
            <h4 className="text-4xl font-display font-black text-white">
              $12.5B
            </h4>
            <p className="text-gold uppercase tracking-widest text-xs font-black">
              Closed Transaction Volume
            </p>
          </div>
          <div className="space-y-4 border-y md:border-y-0 md:border-x border-white/20 py-12 md:py-0">
            <Users2 className="w-12 h-12 text-gold mx-auto mb-4" />
            <h4 className="text-4xl font-display font-black text-white">
              450+
            </h4>
            <p className="text-gold uppercase tracking-widest text-xs font-black">
              Expert Local Advisors
            </p>
          </div>
          <div className="space-y-4">
            <Trophy className="w-12 h-12 text-gold mx-auto mb-4" />
            <h4 className="text-4xl font-display font-black text-white">#1</h4>
            <p className="text-gold uppercase tracking-widest text-xs font-black">
              Luxury Firm in Philadelphia
            </p>
          </div>
        </div>
      </section>

      {/* Footer / Final CTA */}
      <footer className="py-32 border-t border-white/20 mt-32 bg-black/20">
        <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-20">
          <div className="md:col-span-5 space-y-8">
            <h2 className="text-3xl font-display font-black text-white">
              GRAVITY <span className="text-gold">ESTATES</span>
            </h2>
            <p className="text-white font-bold max-w-sm leading-relaxed">
              Crafting unforgettable real estate experiences across Philadelphia
              with a focus on luxury, transparency, and innovation.
            </p>
            <div className="flex gap-4">
              {/* Social Icons Placeholder */}
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="w-12 h-12 rounded-full bg-white/5 border border-white/20 hover:border-gold hover:text-gold transition-all flex items-center justify-center cursor-pointer shadow-lg"
                >
                  <Play className="w-5 h-5 fill-current" />
                </div>
              ))}
            </div>
          </div>
          <div className="md:col-span-7 grid grid-cols-2 md:grid-cols-3 gap-12">
            <div className="space-y-6">
              <h5 className="text-gold font-black uppercase tracking-widest text-xs border-b border-gold/20 pb-2">
                Buy
              </h5>
              <ul className="space-y-4 text-white font-bold text-sm">
                <li className="hover:text-gold cursor-pointer transition-colors">
                  Featured Listings
                </li>
                <li className="hover:text-gold cursor-pointer transition-colors">
                  Neighborhood Guide
                </li>
                <li className="hover:text-gold cursor-pointer transition-colors">
                  Mortgage Calculator
                </li>
                <li className="hover:text-gold cursor-pointer transition-colors">
                  Off-Market Properties
                </li>
              </ul>
            </div>
            <div className="space-y-6">
              <h5 className="text-gold font-black uppercase tracking-widest text-xs border-b border-gold/20 pb-2">
                Sell
              </h5>
              <ul className="space-y-4 text-white font-bold text-sm">
                <li className="hover:text-gold cursor-pointer transition-colors">
                  Property Valuation
                </li>
                <li className="hover:text-gold cursor-pointer transition-colors">
                  Marketing Strategy
                </li>
                <li className="hover:text-gold cursor-pointer transition-colors">
                  Concierge Services
                </li>
                <li className="hover:text-gold cursor-pointer transition-colors">
                  Case Studies
                </li>
              </ul>
            </div>
            <div className="space-y-6">
              <h5 className="text-gold font-black uppercase tracking-widest text-xs border-b border-gold/20 pb-2">
                Company
              </h5>
              <ul className="space-y-4 text-white font-bold text-sm">
                <li className="hover:text-gold cursor-pointer transition-colors">
                  Our Story
                </li>
                <li className="hover:text-gold cursor-pointer transition-colors">
                  The Team
                </li>
                <li className="hover:text-gold cursor-pointer transition-colors">
                  Press & Media
                </li>
                <li className="hover:text-gold cursor-pointer transition-colors">
                  Contact
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div className="container mx-auto px-6 pt-20 flex flex-col md:flex-row justify-between text-white/40 text-[10px] uppercase tracking-[0.3em] font-black border-t border-white/5 mt-20 pt-10">
          <span>© 2026 GRAVITY ESTATES. ALL RIGHTS RESERVED.</span>
          <span>PHILADELPHIA, PENNSYLVANIA</span>
        </div>
      </footer>
    </div>
  )
}
