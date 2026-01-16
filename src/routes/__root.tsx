import {
  HeadContent,
  Scripts,
  createRootRouteWithContext,
  Link,
} from '@tanstack/react-router'
import { TanStackRouterDevtoolsPanel } from '@tanstack/react-router-devtools'
import { TanStackDevtools } from '@tanstack/react-devtools'
import { Menu, User, PhoneCall } from 'lucide-react'
import 'maplibre-gl/dist/maplibre-gl.css'

import TanStackQueryDevtools from '../integrations/tanstack-query/devtools'

import appCss from '../styles.css?url'

import type { QueryClient } from '@tanstack/react-query'

interface MyRouterContext {
  queryClient: QueryClient
}

export const Route = createRootRouteWithContext<MyRouterContext>()({
  head: () => ({
    meta: [
      {
        charSet: 'utf-8',
      },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1',
      },
      {
        title: 'GRAVITY ESTATES | Philadelphia Luxury Real Estate',
      },
      {
        name: 'description',
        content:
          'Discover the most prestigious properties in Philadelphia. From Rittenhouse Square to Fishtown, explore exclusive listings with Gravity Estates.',
      },
    ],
    links: [
      {
        rel: 'stylesheet',
        href: appCss,
      },
    ],
  }),

  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <head>
        <HeadContent />
      </head>
      <body>
        {/* Elegant Navigation Bar */}
        <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4">
          <div className="container mx-auto">
            <div className="glass-card px-8 py-4 rounded-full flex items-center justify-between">
              <Link to="/" className="flex items-center gap-2">
                <div className="w-8 h-8 bg-gold rounded-lg flex items-center justify-center">
                  <span className="text-charcoal font-black text-xl">G</span>
                </div>
                <span className="text-xl font-display font-bold text-white tracking-tight">
                  GRAVITY <span className="text-gold">ESTATES</span>
                </span>
              </Link>

              <div className="hidden md:flex items-center gap-8">
                <Link
                  to="/"
                  className="text-sm font-bold uppercase tracking-widest text-white/60 hover:text-gold transition-colors"
                >
                  Buy
                </Link>
                <Link
                  to="/"
                  className="text-sm font-bold uppercase tracking-widest text-white/60 hover:text-gold transition-colors"
                >
                  Sell
                </Link>
                <Link
                  to="/"
                  className="text-sm font-bold uppercase tracking-widest text-white/60 hover:text-gold transition-colors"
                >
                  Guide
                </Link>
                <Link
                  to="/"
                  className="text-sm font-bold uppercase tracking-widest text-white/60 hover:text-gold transition-colors"
                >
                  About
                </Link>
              </div>

              <div className="flex items-center gap-4">
                <button className="hidden lg:flex items-center gap-2 px-6 py-2 rounded-full border border-white/10 text-white hover:border-gold hover:text-gold transition-all">
                  <PhoneCall className="w-4 h-4" />
                  <span className="text-sm font-bold">Contact Us</span>
                </button>
                <div className="w-px h-8 bg-white/10 hidden md:block" />
                <Link
                  to="/login"
                  className="p-2 text-white/60 hover:text-gold transition-colors"
                >
                  <User className="w-5 h-5" />
                </Link>
                <button className="md:hidden p-2 text-white">
                  <Menu className="w-6 h-6" />
                </button>
              </div>
            </div>
          </div>
        </nav>

        {children}

        <TanStackDevtools
          config={{
            position: 'bottom-right',
          }}
          plugins={[
            {
              name: 'Tanstack Router',
              render: <TanStackRouterDevtoolsPanel />,
            },
            TanStackQueryDevtools,
          ]}
        />
        <Scripts />
      </body>
    </html>
  )
}
