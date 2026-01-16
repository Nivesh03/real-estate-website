import { listing, listingImage, user } from './schema'
import { db } from './index'

async function seed() {
  console.log('🌱 Seeding Philadelphia Real Estate Data...')

  // Create an Agent
  const agentId = crypto.randomUUID()
  await db.insert(user).values({
    id: agentId,
    name: 'Philly Agent',
    email: 'agent@phillyrealestate.com',
    emailVerified: true,
    role: 'agent',
    createdAt: new Date(),
    updatedAt: new Date(),
  })

  const phillyListings = [
    {
      title: 'Modern Rittenhouse Condo',
      description:
        'Stunning modern condo in the heart of Rittenhouse Square with floor-to-ceiling windows.',
      price: 850000,
      address: '1800 Walnut St',
      city: 'Philadelphia',
      state: 'PA',
      zipCode: '19103',
      latitude: 39.9494,
      longitude: -75.1718,
      bedrooms: 2,
      bathrooms: 2,
      sqft: 1200,
    },
    {
      title: 'Fishtown Industrial Loft',
      description:
        'Authentic industrial loft with exposed brick and original timber beams.',
      price: 525000,
      address: '1200 Frankford Ave',
      city: 'Philadelphia',
      state: 'PA',
      zipCode: '19125',
      latitude: 39.9715,
      longitude: -75.1326,
      bedrooms: 1,
      bathrooms: 1.5,
      sqft: 1500,
    },
    {
      title: 'University City Family Home',
      description:
        'Spacious Victorian home perfect for families or investment near UPenn.',
      price: 750000,
      address: '4200 Spruce St',
      city: 'Philadelphia',
      state: 'PA',
      zipCode: '19104',
      latitude: 39.9522,
      longitude: -75.1932,
      bedrooms: 4,
      bathrooms: 3,
      sqft: 2800,
    },
    {
      title: 'Old City Historic Loft',
      description: 'Charming loft in a historic building with harbor views.',
      price: 650000,
      address: '200 Arch St',
      city: 'Philadelphia',
      state: 'PA',
      zipCode: '19106',
      latitude: 39.9526,
      longitude: -75.1432,
      bedrooms: 2,
      bathrooms: 2,
      sqft: 1350,
    },
    {
      title: 'Northern Liberties Modern Townhome',
      description:
        'Newly built townhome with roof deck and city skyline views.',
      price: 925000,
      address: '800 N 2nd St',
      city: 'Philadelphia',
      state: 'PA',
      zipCode: '19123',
      latitude: 39.9634,
      longitude: -75.1408,
      bedrooms: 3,
      bathrooms: 3.5,
      sqft: 2400,
    },
  ]

  const placeholderImages = [
    'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1600607687940-c52dd6d45d97?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=800&q=80',
  ]

  for (const item of phillyListings) {
    const listingId = crypto.randomUUID()
    await db.insert(listing).values({
      id: listingId,
      ...item,
      agentId: agentId,
      status: 'active',
    })

    // Add 3 random images for each listing
    for (let i = 0; i < 3; i++) {
      await db.insert(listingImage).values({
        id: crypto.randomUUID(),
        listingId: listingId,
        url: placeholderImages[
          Math.floor(Math.random() * placeholderImages.length)
        ],
        order: i,
      })
    }
  }

  console.log('✅ Seeding completed!')
}

seed().catch((err) => {
  console.error('❌ Seeding failed:', err)
  process.exit(1)
})
