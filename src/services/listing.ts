import { createServerFn } from '@tanstack/react-start'
import { getRequest } from '@tanstack/react-start/server'
import { and, eq, gte, lte } from 'drizzle-orm'
import { z } from 'zod'
import { db } from '@/db'
import { favorite, listing } from '@/db/schema'
import { auth } from '@/lib/auth'
import { listingFilterSchema } from '@/types/schemas'

export const getListingsGeoJson = createServerFn({ method: 'GET' })
  .inputValidator(listingFilterSchema)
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
  .inputValidator(z.string())
  .handler(async ({ data: id }) => {
    const result = await db.query.listing.findFirst({
      where: eq(listing.id, id),
      with: {
        images: true,
        agent: true,
      },
    })
    return result
  })

export const getSavedListings = createServerFn({ method: 'GET' }).handler(
  async () => {
    const request = getRequest()
    const session = await auth.api.getSession({ headers: request.headers })
    if (!session) throw new Error('Unauthorized')

    const favorites = await db.query.favorite.findMany({
      where: eq(favorite.userId, session.user.id),
      with: {
        listing: {
          with: {
            images: true,
          },
        },
      },
    })

    return favorites.map((f) => f.listing)
  },
)

export const getAgentListings = createServerFn({ method: 'GET' }).handler(
  async () => {
    const request = getRequest()
    const session = await auth.api.getSession({ headers: request.headers })
    if (!session || (session.user as any).role !== 'agent') {
      throw new Error('Unauthorized')
    }

    return await db.query.listing.findMany({
      where: eq(listing.agentId, session.user.id),
      with: {
        images: true,
      },
    })
  },
)
