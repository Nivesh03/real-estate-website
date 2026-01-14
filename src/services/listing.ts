import { createServerFn } from '@tanstack/react-start'
import { db } from '@/db'
import { listing } from '@/db/schema'
import { eq, and, gte, lte } from 'drizzle-orm'

export const getListingsGeoJson = createServerFn({ method: 'GET' })
  .inputValidator(
    (d: {
      minLat?: number
      maxLat?: number
      minLng?: number
      maxLng?: number
    }) => d,
  )
  .handler(async ({ data }) => {
    const { minLat, maxLat, minLng, maxLng } = data

    const conditions = []
    if (minLat !== undefined) conditions.push(gte(listing.latitude, minLat))
    if (maxLat !== undefined) conditions.push(lte(listing.latitude, maxLat))
    if (minLng !== undefined) conditions.push(gte(listing.longitude, minLng))
    if (maxLng !== undefined) conditions.push(lte(listing.longitude, maxLng))

    const results = await db
      .select()
      .from(listing)
      .where(and(...conditions))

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
