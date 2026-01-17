import { createFileRoute, redirect } from '@tanstack/react-router'
import {
  Building,
  ChevronRight,
  Clock,
  Heart,
  LayoutDashboard,
  Loader2,
  LogOut,
  MapPin,
  MessageSquare,
  Plus,
  Settings,
  TrendingUp,
  Users,
} from 'lucide-react'
import { authClient } from '@/lib/auth-client'
import { cn } from '@/lib/utils'
import { useAgentListings, useSavedListings } from '@/hooks/listing-hooks'
import { useSignOut } from '@/hooks/user-hooks'

export const Route = createFileRoute('/dashboard')({
  beforeLoad: async ({ location }) => {
    const { data: session } = await authClient.getSession()
    if (!session) {
      throw redirect({
        to: '/login',
        search: {
          redirect: location.href,
        },
      })
    }
    return { session }
  },
  component: DashboardPage,
})

function DashboardPage() {
  const { session } = Route.useRouteContext()
  const user = session.user as any
  const isAgent = user.role === 'agent'
  const signOutMutation = useSignOut()

  const { data: savedListings, isLoading: loadingSaved } = useSavedListings()
  const { data: agentListings, isLoading: loadingAgent } = useAgentListings()

  const stats = isAgent
    ? [
        {
          label: 'Total Listings',
          value: agentListings?.length.toString() || '0',
          icon: Building,
          color: 'text-gold',
        },
        {
          label: 'Active Leads',
          value: '18',
          icon: Users,
          color: 'text-blue-400',
        },
        {
          label: 'Commission YTD',
          value: '$142k',
          icon: TrendingUp,
          color: 'text-green-400',
        },
      ]
    : [
        {
          label: 'Saved Properties',
          value: savedListings?.length.toString() || '0',
          icon: Heart,
          color: 'text-red-400',
        },
        {
          label: 'Active Inquiries',
          value: '3',
          icon: MessageSquare,
          color: 'text-gold',
        },
        {
          label: 'Viewed Lately',
          value: '28',
          icon: TrendingUp,
          color: 'text-blue-400',
        },
      ]

  return (
    <div className="min-h-screen bg-charcoal pt-28 pb-12 px-6 text-white">
      <div className="container mx-auto max-w-7xl space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-white/5">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-gold text-[10px] font-black uppercase tracking-[0.3em]">
              <LayoutDashboard className="w-4 h-4" />
              {isAgent ? 'Advisor Console' : 'Member Portal'}
            </div>
            <h1 className="text-4xl md:text-5xl font-display font-black text-white">
              Welcome,{' '}
              <span className="text-gradient">{user.name.split(' ')[0]}</span>
            </h1>
            <p className="text-white/40 font-bold uppercase tracking-widest text-xs">
              {isAgent
                ? 'Managing your luxury listing portfolio'
                : 'Managing your Philadelphia portfolio'}
            </p>
          </div>

          <div className="flex items-center gap-3">
            {isAgent && (
              <button className="premium-button flex items-center gap-2 px-6 py-3">
                <Plus className="w-4 h-4" />
                New Listing
              </button>
            )}
            <button
              onClick={() => signOutMutation.mutate()}
              disabled={signOutMutation.isPending}
              className="flex items-center gap-2 px-6 py-3 rounded-xl bg-white/5 border border-white/10 text-white font-bold hover:bg-white/10 transition-all group disabled:opacity-50"
            >
              <LogOut className="w-4 h-4 text-white/40 group-hover:text-gold transition-colors" />
              {signOutMutation.isPending ? 'Signing Out...' : 'Sign Out'}
            </button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="glass-card p-8 rounded-3xl space-y-4 hover:border-gold/30 transition-all group cursor-default"
            >
              <div className="flex items-center justify-between">
                <div className={cn('p-3 rounded-2xl bg-white/5', stat.color)}>
                  <stat.icon className="w-6 h-6" />
                </div>
                <div className="w-2 h-2 rounded-full bg-gold/20 group-hover:bg-gold transition-colors" />
              </div>
              <div>
                <div className="text-4xl font-display font-black text-white">
                  {stat.value}
                </div>
                <div className="text-white/40 font-bold uppercase tracking-widest text-[10px]">
                  {stat.label}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {isAgent ? (
              <>
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-display font-bold text-white">
                    Your Listings
                  </h2>
                  <button className="text-gold text-xs font-black uppercase tracking-widest hover:underline flex items-center gap-2">
                    Manage All <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
                <div className="space-y-4">
                  {loadingAgent ? (
                    <div className="flex justify-center py-12">
                      <Loader2 className="w-8 h-8 animate-spin text-gold" />
                    </div>
                  ) : agentListings?.length === 0 ? (
                    <div className="glass-card p-12 rounded-3xl text-center space-y-4">
                      <Building className="w-12 h-12 text-white/10 mx-auto" />
                      <p className="text-white/40 font-bold">
                        No active listings in your portfolio.
                      </p>
                    </div>
                  ) : (
                    agentListings?.map((listing) => (
                      <div
                        key={listing.id}
                        className="glass-card p-6 rounded-3xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6 group hover:border-gold/30 transition-all"
                      >
                        <div className="flex items-center gap-6">
                          <div className="w-24 h-24 rounded-2xl bg-white/5 overflow-hidden">
                            <img
                              src={
                                listing.images[0]?.url ||
                                'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=200&q=80'
                              }
                              className="w-full h-full object-cover"
                              alt=""
                            />
                          </div>
                          <div className="space-y-1">
                            <h3 className="text-lg font-bold text-white group-hover:text-gold transition-colors">
                              {listing.title}
                            </h3>
                            <p className="text-white/40 text-sm font-bold">
                              {new Intl.NumberFormat('en-US', {
                                style: 'currency',
                                currency: 'USD',
                                maximumFractionDigits: 0,
                              }).format(listing.price)}
                            </p>
                            <span
                              className={cn(
                                'inline-block px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest',
                                listing.status === 'active'
                                  ? 'bg-green-500/10 text-green-400'
                                  : 'bg-gold/10 text-gold',
                              )}
                            >
                              {listing.status}
                            </span>
                          </div>
                        </div>
                        <div className="flex items-center gap-12 w-full md:w-auto">
                          <div className="text-center">
                            <p className="text-xl font-display font-black text-white">
                              0
                            </p>
                            <p className="text-[10px] font-black uppercase tracking-widest text-white/30">
                              Views
                            </p>
                          </div>
                          <div className="text-center">
                            <p className="text-xl font-display font-black text-white">
                              0
                            </p>
                            <p className="text-[10px] font-black uppercase tracking-widest text-white/30">
                              Leads
                            </p>
                          </div>
                          <button className="p-3 rounded-xl bg-white/5 border border-white/10 text-white/60 hover:text-gold hover:border-gold/50 transition-all">
                            <Settings className="w-5 h-5" />
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </>
            ) : (
              <>
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-display font-bold text-white">
                    Saved Residences
                  </h2>
                  <button className="text-gold text-xs font-black uppercase tracking-widest hover:underline flex items-center gap-2">
                    View All <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {loadingSaved ? (
                    <div className="col-span-full flex justify-center py-12">
                      <Loader2 className="w-8 h-8 animate-spin text-gold" />
                    </div>
                  ) : savedListings?.length === 0 ? (
                    <div className="col-span-full glass-card p-12 rounded-3xl text-center space-y-4">
                      <Heart className="w-12 h-12 text-white/10 mx-auto" />
                      <p className="text-white/40 font-bold">
                        You haven't saved any properties yet.
                      </p>
                    </div>
                  ) : (
                    savedListings?.map((prop) => (
                      <div key={prop.id} className="group cursor-pointer">
                        <div className="relative aspect-[4/3] rounded-3xl overflow-hidden mb-4">
                          <img
                            src={
                              prop.images[0]?.url ||
                              'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80'
                            }
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                            alt={prop.title}
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-transparent to-transparent opacity-60" />
                          <div className="absolute top-4 right-4">
                            <button className="p-3 rounded-full bg-charcoal/80 backdrop-blur-md border border-white/10 text-gold hover:bg-gold hover:text-charcoal transition-all">
                              <Heart className="w-4 h-4 fill-current" />
                            </button>
                          </div>
                        </div>
                        <div className="space-y-2">
                          <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-gold">
                            <MapPin className="w-3 h-3" />
                            {prop.city}
                          </div>
                          <h3 className="text-xl font-display font-bold text-white group-hover:text-gold transition-colors">
                            {prop.title}
                          </h3>
                          <div className="text-2xl font-display font-black text-white/90">
                            {new Intl.NumberFormat('en-US', {
                              style: 'currency',
                              currency: 'USD',
                              maximumFractionDigits: 0,
                            }).format(prop.price)}
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            <div className="glass-card p-8 rounded-3xl space-y-6">
              <h2 className="text-xl font-display font-bold text-white flex items-center gap-3">
                <Clock className="w-5 h-5 text-gold" />
                {isAgent ? 'Recent Leads' : 'Recent Activity'}
              </h2>

              <div className="space-y-6">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="flex gap-4 group">
                    <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                      {isAgent ? (
                        <Users className="w-4 h-4 text-gold" />
                      ) : (
                        <MessageSquare className="w-4 h-4 text-gold" />
                      )}
                    </div>
                    <div className="space-y-1">
                      <p className="text-white/80 text-sm font-bold leading-tight">
                        {isAgent
                          ? 'New inquiry from Sarah J.'
                          : 'Inquiry sent for Society Hill Federal'}
                      </p>
                      <p className="text-white/30 text-[10px] font-black uppercase tracking-widest">
                        2 hours ago
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <button className="w-full py-4 bg-white/5 border border-white/10 rounded-2xl text-white font-bold text-sm hover:bg-white/10 transition-all">
                {isAgent ? 'View Lead Pipeline' : 'Full Activity Log'}
              </button>
            </div>

            <div className="glass-card p-8 rounded-3xl bg-gold/5 border-gold/10 space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-gold flex items-center justify-center">
                <Settings className="w-6 h-6 text-charcoal" />
              </div>
              <h3 className="text-xl font-display font-bold text-white">
                {isAgent ? 'Agent Tooling' : 'Advisor Concierge'}
              </h3>
              <p className="text-white/60 text-sm leading-relaxed font-bold">
                {isAgent
                  ? 'Access market analytics, luxury staging services, and portfolio performance tools.'
                  : 'Your dedicated advisor is ready to assist with private showings or portfolio strategy.'}
              </p>
              <button className="premium-button w-full py-3 text-sm">
                {isAgent ? 'Open Toolkit' : 'Connect Now'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
