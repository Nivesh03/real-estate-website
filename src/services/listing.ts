import { createServerFn } from '@tanstack/react-start'
import { and, eq, gte, lte } from 'drizzle-orm'
import { db } from '@/db'
import { listing } from '@/db/schema'

export const getListingsGeoJson = createServerFn({ method: 'GET' })
  .inputValidator(
    (d: {
      minLat?: number
      maxLat?: number
      minLng?: number
      maxLng?: number
      minPrice?: number
      maxPrice?: number
      minBeds?: number
      minBaths?: number
    }) => d,
  )
  .handler(async ({ data }) => {
    const {
      minLat,
      maxLat,
      minLng,
      maxLng,
      minPrice,
      maxPrice,
      minBeds,
      minBaths,
    } = data

    const conditions = []
    if (minLat !== undefined) conditions.push(gte(listing.latitude, minLat))
    if (maxLat !== undefined) conditions.push(lte(listing.latitude, maxLat))
    if (minLng !== undefined) conditions.push(gte(listing.longitude, minLng))
    if (maxLng !== undefined) conditions.push(lte(listing.longitude, maxLng))

    if (minPrice !== undefined) conditions.push(gte(listing.price, minPrice))
    if (maxPrice !== undefined) conditions.push(lte(listing.price, maxPrice))

    if (minBeds !== undefined) conditions.push(gte(listing.bedrooms, minBeds))
    if (minBaths !== undefined)
      conditions.push(gte(listing.bathrooms, minBaths))

    const results = await db
      .select()
      .from(listing)
      .where(conditions.length > 0 ? and(...conditions) : undefined)

    // Convert to GeoJSON FeatureCollection
    return {
      type: 'FeatureCollection',
      features: results.map((item) => ({
        type: 'Feature',
        geometry: {
          type: 'Point',
          coordinates: [item.longitude, item.latitude],
        },
        properties: {
          id: item.id,
          title: item.title,
          price: item.price,
          address: item.address,
          bedrooms: item.bedrooms,
          bathrooms: item.bathrooms,
          sqft: item.sqft,
          image:
            'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80', // Fallback or first image
        },
      })),
    }
  })

export const getListingById = createServerFn({ method: 'GET' })
  .inputValidator((id: string) => id)
  .handler(async ({ data: id }) => {
    const result = await db.query.listing.findFirst({
      where: eq(listing.id, id),
      with: {
        listingImage: true,
        agentId: true,
      },
    })
    return result
  })
