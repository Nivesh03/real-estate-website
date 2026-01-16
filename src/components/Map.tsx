import { useEffect, useRef, useState } from 'react'
import 'maplibre-gl/dist/maplibre-gl.css'

interface MapProps {
  center: [number, number]
  zoom: number
  geojson: any
  onBoundsChange?: (bounds: {
    minLat: number
    maxLat: number
    minLng: number
    maxLng: number
  }) => void
  onMarkerClick?: (id: string) => void
}

export function ListingMap({
  center,
  zoom,
  geojson,
  onBoundsChange,
  onMarkerClick,
}: MapProps) {
  const mapContainer = useRef<HTMLDivElement>(null)
  const map = useRef<any>(null)
  const markers = useRef<Array<any>>([])
  const [isClient, setIsClient] = useState(false)
  const [mapLoaded, setMapLoaded] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    setIsClient(true)
  }, [])

  useEffect(() => {
    if (!isClient || !mapContainer.current) return

    let mapInstance: any

    const initMap = async () => {
      try {
        const maplibregl = (await import('maplibre-gl')).default

        if (map.current) return

        mapInstance = new maplibregl.Map({
          container: mapContainer.current!,
          style:
            'https://tiles.basemaps.cartocdn.com/gl/dark-matter-gl-style/style.json',
          center: center,
          zoom: zoom,
          trackResize: true,
        })

        map.current = mapInstance

        mapInstance.on('load', () => {
          setMapLoaded(true)
          setTimeout(() => {
            mapInstance.resize()
          }, 100)

          const bounds = mapInstance.getBounds()
          if (bounds && onBoundsChange) {
            onBoundsChange({
              minLat: bounds.getSouth(),
              maxLat: bounds.getNorth(),
              minLng: bounds.getWest(),
              maxLng: bounds.getEast(),
            })
          }
        })

        mapInstance.on('error', (e: any) => {
          console.error('MapLibre error:', e)
          // Don't show UI error for minor things, but log it
        })

        mapInstance.on('moveend', () => {
          const bounds = mapInstance.getBounds()
          if (bounds && onBoundsChange) {
            onBoundsChange({
              minLat: bounds.getSouth(),
              maxLat: bounds.getNorth(),
              minLng: bounds.getWest(),
              maxLng: bounds.getEast(),
            })
          }
        })
      } catch (err: any) {
        setError(err.message || 'Failed to initialize map')
      }
    }

    initMap()

    const currentContainer = mapContainer.current
    const resizeObserver = new ResizeObserver(() => {
      if (map.current) {
        map.current.resize()
      }
    })

    resizeObserver.observe(currentContainer)

    return () => {
      resizeObserver.disconnect()
      if (map.current) {
        map.current.remove()
        map.current = null
      }
    }
  }, [isClient])

  const updateMarkers = (mapInstance: any, data: any, maplibregl: any) => {
    if (!mapInstance || !data || !data.features) return

    markers.current.forEach((m) => m.remove())
    markers.current = []

    data.features.forEach((feature: any) => {
      const { id, price, title } = feature.properties
      const coordinates = feature.geometry.coordinates

      if (!coordinates || coordinates.length < 2) return

      const [lng, lat] = coordinates

      const el = document.createElement('div')
      el.className = 'price-marker'
      el.innerHTML = `<span>$${(price / 1000).toFixed(0)}k</span>`

      try {
        const marker = new maplibregl.Marker({ element: el })
          .setLngLat([lng, lat])
          .setPopup(
            new maplibregl.Popup({ offset: 25, className: 'glass-popup' })
              .setHTML(`
                <div class="p-2 min-w-[150px]">
                  <h4 class="font-bold text-slate-900 text-sm mb-1">${title}</h4>
                  <p class="text-xs text-gold font-black">$${new Intl.NumberFormat().format(price)}</p>
                  <a href="/listings/${id}" class="text-[10px] text-blue-600 font-bold uppercase tracking-wider mt-2 inline-block hover:text-blue-800 transition-colors">Details</a>
                </div>
              `),
          )
          .addTo(mapInstance)

        // Add click listener to marker for external logic if needed
        el.addEventListener('click', () => {
          onMarkerClick?.(id)
        })

        markers.current.push(marker)
      } catch (e) {
        console.error('Failed to add marker:', e)
      }
    })
  }

  useEffect(() => {
    if (map.current && mapLoaded && isClient) {
      import('maplibre-gl').then((maplibregl) => {
        updateMarkers(map.current, geojson, maplibregl.default)
      })
    }
  }, [geojson, mapLoaded, isClient])

  if (!isClient) {
    return (
      <div className="w-full h-full bg-charcoal flex items-center justify-center text-gold font-display text-xl">
        Loading...
      </div>
    )
  }

  if (error) {
    return (
      <div className="w-full h-full bg-charcoal flex items-center justify-center text-red-500 p-4 text-center">
        {error}
      </div>
    )
  }

  return (
    <div className="w-full h-full relative bg-charcoal">
      {!mapLoaded && (
        <div className="absolute inset-0 z-10 bg-charcoal flex items-center justify-center">
          <div className="text-gold font-display text-lg animate-pulse">
            Establishing Connection...
          </div>
        </div>
      )}
      <div ref={mapContainer} className="absolute inset-0 w-full h-full" />
      <style>{`
        .price-marker {
          background: oklch(0.85 0.12 85);
          color: oklch(0.12 0.02 260);
          padding: 6px 12px;
          border-radius: 20px;
          font-weight: 900;
          font-size: 13px;
          cursor: pointer;
          box-shadow: 0 4px 15px rgba(0,0,0,0.4);
          transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
          border: 2px solid white;
          display: flex;
          align-items: center;
          justify-content: center;
          white-space: nowrap;
          z-index: 1;
        }
        .price-marker:hover {
          transform: scale(1.15) translateY(-2px);
          z-index: 50;
          background: white;
          box-shadow: 0 8px 25px rgba(0,0,0,0.5);
        }
        .glass-popup .maplibregl-popup-content {
          background: rgba(255, 255, 255, 0.98) !important;
          backdrop-filter: blur(12px);
          border-radius: 12px !important;
          border: 1px solid rgba(0, 0, 0, 0.1);
          box-shadow: 0 10px 40px rgba(0,0,0,0.15) !important;
          padding: 12px !important;
        }
        .glass-popup .maplibregl-popup-tip {
          border-top-color: rgba(255, 255, 255, 0.98) !important;
        }
        .maplibregl-canvas {
          outline: none;
        }
      `}</style>
    </div>
  )
}
