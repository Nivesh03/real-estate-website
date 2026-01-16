import { createServerFn } from '@tanstack/react-start'
import { getRequest } from '@tanstack/react-start/server'
import { and, eq } from 'drizzle-orm'
import { db } from '@/db'
import { favorite, inquiry } from '@/db/schema'
import { auth } from '@/lib/auth'

export const toggleFavorite = createServerFn({ method: 'POST' })
  .inputValidator((listingId: string) => listingId)
  .handler(async ({ data: listingId }) => {
    const request = getRequest()

    const session = await auth.api.getSession({ headers: request.headers })
    if (!session) {
      throw new Error('Unauthorized')
    }

    const userId = session.user.id

    const existing = await db.query.favorite.findFirst({
      where: and(
        eq(favorite.userId, userId),
        eq(favorite.listingId, listingId),
      ),
    })

    if (existing) {
      await db.delete(favorite).where(eq(favorite.id, existing.id))
      return { favorited: false }
    } else {
      await db.insert(favorite).values({
        id: crypto.randomUUID(),
        userId,
        listingId,
      })
      return { favorited: true }
    }
  })

export const submitInquiry = createServerFn({ method: 'POST' })
  .inputValidator(
    (data: {
      listingId: string
      name: string
      email: string
      phone?: string
      message: string
    }) => data,
  )
  .handler(async ({ data }) => {
    await db.insert(inquiry).values({
      id: crypto.randomUUID(),
      ...data,
    })
    return { success: true }
  })
