import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Starting database seed...')

  // Create categories
  console.log('Creating categories...')
  const categories = [
    { name: 'Cafés', slug: 'cafes' },
    { name: 'Restaurants', slug: 'restaurants' },
    { name: 'Salons', slug: 'salons' },
    { name: 'Gyms', slug: 'gyms' },
    { name: 'Photographers', slug: 'photographers' },
    { name: 'Co-working', slug: 'co-working' },
    { name: 'Tutors', slug: 'tutors' },
    { name: 'Repair Services', slug: 'repair-services' },
    { name: 'Car Care', slug: 'car-care' },
    { name: 'Clinics', slug: 'clinics' },
    { name: 'Florists', slug: 'florists' },
    { name: 'Event Venues', slug: 'event-venues' },
  ]

  for (const category of categories) {
    await prisma.category.upsert({
      where: { slug: category.slug },
      update: {},
      create: category,
    })
  }

  // Create cities
  console.log('Creating cities...')
  const cities = [
    { name: 'Colombo', slug: 'colombo', region: 'Western Province' },
    { name: 'Kandy', slug: 'kandy', region: 'Central Province' },
    { name: 'Galle', slug: 'galle', region: 'Southern Province' },
    { name: 'Jaffna', slug: 'jaffna', region: 'Northern Province' },
    { name: 'Anuradhapura', slug: 'anuradhapura', region: 'North Central Province' },
    { name: 'Trincomalee', slug: 'trincomalee', region: 'Eastern Province' },
    { name: 'Kurunegala', slug: 'kurunegala', region: 'North Western Province' },
    { name: 'Ratnapura', slug: 'ratnapura', region: 'Sabaragamuwa Province' },
    { name: 'Badulla', slug: 'badulla', region: 'Uva Province' },
    { name: 'Matara', slug: 'matara', region: 'Southern Province' },
  ]

  for (const city of cities) {
    await prisma.city.upsert({
      where: { slug: city.slug },
      update: {},
      create: city,
    })
  }

  // Create plans
  console.log('Creating plans...')
  const plans = [
    {
      code: 'FREE',
      name: 'Free',
      priceLkr: 0,
      perksJson: JSON.stringify({
        features: ['Basic listing', 'Up to 5 photos', 'Searchable'],
        limitations: ['No featured placement', 'Limited analytics']
      })
    },
    {
      code: 'PRO',
      name: 'Pro',
      priceLkr: 5000,
      perksJson: JSON.stringify({
        features: ['Featured in category', 'Up to 20 photos', 'Social links', 'Highlight card', 'Basic analytics'],
        limitations: ['No banner placement']
      })
    },
    {
      code: 'GOLD',
      name: 'Gold',
      priceLkr: 15000,
      perksJson: JSON.stringify({
        features: ['Top-of-category placement', 'Banner slot rotation', 'Promo badges', 'Advanced analytics', 'Priority support'],
        limitations: []
      })
    }
  ]

  for (const plan of plans) {
    await prisma.plan.upsert({
      where: { code: plan.code },
      update: {},
      create: plan,
    })
  }

  // Create admin user
  console.log('Creating admin user...')
  const adminUser = await prisma.user.upsert({
    where: { email: 'admin@urban8.com' },
    update: {},
    create: {
      name: 'Admin User',
      email: 'admin@urban8.com',
      role: 'ADMIN',
      emailVerified: new Date(),
    },
  })

  // Create sample businesses
  console.log('Creating sample businesses...')
  const sampleBusinesses = [
    {
      name: 'Café Colombo',
      slug: 'cafe-colombo',
      categorySlug: 'cafes',
      citySlug: 'colombo',
      area: 'Colombo 07',
      address: '123 Galle Road, Colombo 07',
      latitude: 6.9271,
      longitude: 79.8612,
      phone: '+94 11 234 5678',
      whatsapp: '+94 77 123 4567',
      website: 'https://cafecolombo.com',
      instagram: '@cafecolombo',
      priceTier: 'MODERATE',
      descriptionShort: 'Cozy café serving specialty coffee and delicious food',
      descriptionLong: 'Café Colombo is a charming café located in the heart of Colombo 07. We serve specialty coffee, fresh pastries, and delicious meals in a warm and welcoming atmosphere. Perfect for coffee lovers, remote workers, and anyone looking for a great dining experience.',
      hoursJson: JSON.stringify({
        0: { open: 700, close: 2200 },
        1: { open: 700, close: 2200 },
        2: { open: 700, close: 2200 },
        3: { open: 700, close: 2200 },
        4: { open: 700, close: 2200 },
        5: { open: 700, close: 2300 },
        6: { open: 800, close: 2300 },
      }),
      amenitiesJson: JSON.stringify(['wifi', 'parking', 'outdoor_seating', 'card_payments']),
      featuresJson: JSON.stringify(['halal', 'veg']),
      isVerified: true,
      plan: 'GOLD',
      planStatus: 'ACTIVE',
      planRenewAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days from now
    },
    {
      name: 'Zen Fitness Center',
      slug: 'zen-fitness-center',
      categorySlug: 'gyms',
      citySlug: 'kandy',
      area: 'Kandy City',
      address: '456 Peradeniya Road, Kandy',
      latitude: 7.2906,
      longitude: 80.6337,
      phone: '+94 81 234 5678',
      whatsapp: '+94 77 234 5678',
      website: 'https://zenfitness.lk',
      instagram: '@zenfitnesskandy',
      priceTier: 'PREMIUM',
      descriptionShort: 'Modern fitness center with state-of-the-art equipment',
      descriptionLong: 'Zen Fitness Center offers a comprehensive fitness experience with modern equipment, professional trainers, and a variety of classes. Our facilities include cardio equipment, weight training areas, yoga studios, and swimming pools.',
      hoursJson: JSON.stringify({
        0: { open: 600, close: 2200 },
        1: { open: 600, close: 2200 },
        2: { open: 600, close: 2200 },
        3: { open: 600, close: 2200 },
        4: { open: 600, close: 2200 },
        5: { open: 600, close: 2000 },
        6: { open: 700, close: 2000 },
      }),
      amenitiesJson: JSON.stringify(['parking', 'card_payments', 'reservations']),
      featuresJson: JSON.stringify(['wheelchair']),
      isVerified: true,
      plan: 'PRO',
      planStatus: 'ACTIVE',
      planRenewAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
    },
    {
      name: 'Beauty Haven Salon',
      slug: 'beauty-haven-salon',
      categorySlug: 'salons',
      citySlug: 'galle',
      area: 'Galle Fort',
      address: '789 Church Street, Galle Fort',
      latitude: 6.0535,
      longitude: 80.2210,
      phone: '+94 91 234 5678',
      whatsapp: '+94 77 345 6789',
      website: 'https://beautyhaven.lk',
      instagram: '@beautyhavengalle',
      priceTier: 'PREMIUM',
      descriptionShort: 'Premium salon offering hair, beauty, and spa services',
      descriptionLong: 'Beauty Haven Salon is a premium beauty destination offering a wide range of services including hair styling, beauty treatments, and spa services. Our experienced stylists and beauticians ensure you look and feel your best.',
      hoursJson: JSON.stringify({
        0: { open: 900, close: 1900 },
        1: { open: 900, close: 1900 },
        2: { open: 900, close: 1900 },
        3: { open: 900, close: 1900 },
        4: { open: 900, close: 1900 },
        5: { open: 900, close: 1800 },
        6: { open: 1000, close: 1800 },
      }),
      amenitiesJson: JSON.stringify(['parking', 'card_payments', 'reservations']),
      featuresJson: JSON.stringify(['wheelchair']),
      isVerified: true,
      plan: 'GOLD',
      planStatus: 'ACTIVE',
      planRenewAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
    },
    {
      name: 'Spice Garden Restaurant',
      slug: 'spice-garden-restaurant',
      categorySlug: 'restaurants',
      citySlug: 'jaffna',
      area: 'Jaffna City',
      address: '321 Temple Road, Jaffna',
      latitude: 9.6615,
      longitude: 80.0255,
      phone: '+94 21 234 5678',
      whatsapp: '+94 77 456 7890',
      website: 'https://spicegarden.lk',
      instagram: '@spicegardenjaffna',
      priceTier: 'MODERATE',
      descriptionShort: 'Authentic Sri Lankan cuisine in a beautiful garden setting',
      descriptionLong: 'Spice Garden Restaurant offers authentic Sri Lankan cuisine in a beautiful garden setting. Our menu features traditional dishes prepared with fresh, local ingredients and authentic spices.',
      hoursJson: JSON.stringify({
        0: { open: 1100, close: 2300 },
        1: { open: 1100, close: 2300 },
        2: { open: 1100, close: 2300 },
        3: { open: 1100, close: 2300 },
        4: { open: 1100, close: 2300 },
        5: { open: 1100, close: 2400 },
        6: { open: 1100, close: 2400 },
      }),
      amenitiesJson: JSON.stringify(['parking', 'outdoor_seating', 'card_payments', 'reservations']),
      featuresJson: JSON.stringify(['halal', 'veg']),
      isVerified: true,
      plan: 'PRO',
      planStatus: 'ACTIVE',
      planRenewAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
    },
    {
      name: 'CoWork Lanka',
      slug: 'cowork-lanka',
      categorySlug: 'co-working',
      citySlug: 'colombo',
      area: 'Colombo 03',
      address: '567 Marine Drive, Colombo 03',
      latitude: 6.9271,
      longitude: 79.8612,
      phone: '+94 11 345 6789',
      whatsapp: '+94 77 567 8901',
      website: 'https://coworklanka.com',
      instagram: '@coworklanka',
      priceTier: 'PREMIUM',
      descriptionShort: 'Modern co-working space for entrepreneurs and professionals',
      descriptionLong: 'CoWork Lanka provides modern, flexible workspace solutions for entrepreneurs, freelancers, and businesses. Our facilities include private offices, meeting rooms, event spaces, and networking opportunities.',
      hoursJson: JSON.stringify({
        0: { open: 800, close: 2000 },
        1: { open: 800, close: 2000 },
        2: { open: 800, close: 2000 },
        3: { open: 800, close: 2000 },
        4: { open: 800, close: 2000 },
        5: { open: 800, close: 1800 },
        6: { open: 900, close: 1700 },
      }),
      amenitiesJson: JSON.stringify(['wifi', 'parking', 'card_payments', 'reservations']),
      featuresJson: JSON.stringify(['wheelchair']),
      isVerified: true,
      plan: 'GOLD',
      planStatus: 'ACTIVE',
      planRenewAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
    },
  ]

  for (const businessData of sampleBusinesses) {
    const category = await prisma.category.findUnique({
      where: { slug: businessData.categorySlug }
    })
    const city = await prisma.city.findUnique({
      where: { slug: businessData.citySlug }
    })

    if (category && city) {
      await prisma.business.upsert({
        where: { slug: businessData.slug },
        update: {},
        create: {
          name: businessData.name,
          slug: businessData.slug,
          categoryId: category.id,
          cityId: city.id,
          area: businessData.area,
          address: businessData.address,
          latitude: businessData.latitude,
          longitude: businessData.longitude,
          phone: businessData.phone,
          whatsapp: businessData.whatsapp,
          website: businessData.website,
          instagram: businessData.instagram,
          priceTier: businessData.priceTier as any,
          descriptionShort: businessData.descriptionShort,
          descriptionLong: businessData.descriptionLong,
          hoursJson: businessData.hoursJson,
          amenitiesJson: businessData.amenitiesJson,
          featuresJson: businessData.featuresJson,
          isVerified: businessData.isVerified,
          plan: businessData.plan as any,
          planStatus: businessData.planStatus as any,
          planRenewAt: businessData.planRenewAt,
          ownerUserId: adminUser.id,
        },
      })
    }
  }

  // Create sample reviews
  console.log('Creating sample reviews...')
  const sampleReviews = [
    {
      businessSlug: 'cafe-colombo',
      rating: 5,
      title: 'Amazing coffee and atmosphere!',
      body: 'The coffee here is absolutely fantastic. The atmosphere is cozy and perfect for working or catching up with friends. Staff is very friendly and the food is delicious too.',
      userName: 'Sarah Johnson',
      userEmail: 'sarah@example.com',
    },
    {
      businessSlug: 'zen-fitness-center',
      rating: 4,
      title: 'Great equipment and trainers',
      body: 'Excellent gym with modern equipment. The trainers are knowledgeable and helpful. Clean facilities and good variety of classes available.',
      userName: 'Michael Chen',
      userEmail: 'michael@example.com',
    },
    {
      businessSlug: 'beauty-haven-salon',
      rating: 5,
      title: 'Best salon experience ever!',
      body: 'I had an amazing experience here. The stylist was professional and really listened to what I wanted. The result exceeded my expectations. Highly recommend!',
      userName: 'Priya Patel',
      userEmail: 'priya@example.com',
    },
  ]

  for (const reviewData of sampleReviews) {
    const business = await prisma.business.findUnique({
      where: { slug: reviewData.businessSlug }
    })

    if (business) {
      // Create or find user
      const user = await prisma.user.upsert({
        where: { email: reviewData.userEmail },
        update: {},
        create: {
          name: reviewData.userName,
          email: reviewData.userEmail,
          role: 'USER',
          emailVerified: new Date(),
        },
      })

      await prisma.review.upsert({
        where: {
          businessId_userId: {
            businessId: business.id,
            userId: user.id,
          }
        },
        update: {},
        create: {
          businessId: business.id,
          userId: user.id,
          rating: reviewData.rating,
          title: reviewData.title,
          body: reviewData.body,
          status: 'APPROVED',
        },
      })
    }
  }

  console.log('✅ Database seed completed successfully!')
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })