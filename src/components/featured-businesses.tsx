'use client'

import Link from 'next/link'
import { Star, MapPin, Clock, Phone } from 'lucide-react'
import { getPriceTierLabel, isOpenNow } from '@/lib/utils'

// Mock data - in real app this would come from API
const featuredBusinesses = [
  {
    id: '1',
    name: 'Café Colombo',
    slug: 'cafe-colombo',
    category: 'Café',
    city: 'Colombo',
    area: 'Colombo 07',
    rating: 4.8,
    reviewCount: 127,
    priceTier: 'MODERATE',
    image: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
    phone: '+94 11 234 5678',
    hours: {
      0: { open: 700, close: 2200 },
      1: { open: 700, close: 2200 },
      2: { open: 700, close: 2200 },
      3: { open: 700, close: 2200 },
      4: { open: 700, close: 2200 },
      5: { open: 700, close: 2300 },
      6: { open: 800, close: 2300 },
    },
    isVerified: true,
    plan: 'GOLD'
  },
  {
    id: '2',
    name: 'Zen Fitness Center',
    slug: 'zen-fitness-center',
    category: 'Gym',
    city: 'Kandy',
    area: 'Kandy City',
    rating: 4.6,
    reviewCount: 89,
    priceTier: 'PREMIUM',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
    phone: '+94 81 234 5678',
    hours: {
      0: { open: 600, close: 2200 },
      1: { open: 600, close: 2200 },
      2: { open: 600, close: 2200 },
      3: { open: 600, close: 2200 },
      4: { open: 600, close: 2200 },
      5: { open: 600, close: 2000 },
      6: { open: 700, close: 2000 },
    },
    isVerified: true,
    plan: 'PRO'
  },
  {
    id: '3',
    name: 'Beauty Haven Salon',
    slug: 'beauty-haven-salon',
    category: 'Salon',
    city: 'Galle',
    area: 'Galle Fort',
    rating: 4.9,
    reviewCount: 156,
    priceTier: 'PREMIUM',
    image: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
    phone: '+94 91 234 5678',
    hours: {
      0: { open: 900, close: 1900 },
      1: { open: 900, close: 1900 },
      2: { open: 900, close: 1900 },
      3: { open: 900, close: 1900 },
      4: { open: 900, close: 1900 },
      5: { open: 900, close: 1800 },
      6: { open: 1000, close: 1800 },
    },
    isVerified: true,
    plan: 'GOLD'
  },
  {
    id: '4',
    name: 'Spice Garden Restaurant',
    slug: 'spice-garden-restaurant',
    category: 'Restaurant',
    city: 'Jaffna',
    area: 'Jaffna City',
    rating: 4.7,
    reviewCount: 203,
    priceTier: 'MODERATE',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
    phone: '+94 21 234 5678',
    hours: {
      0: { open: 1100, close: 2300 },
      1: { open: 1100, close: 2300 },
      2: { open: 1100, close: 2300 },
      3: { open: 1100, close: 2300 },
      4: { open: 1100, close: 2300 },
      5: { open: 1100, close: 2400 },
      6: { open: 1100, close: 2400 },
    },
    isVerified: true,
    plan: 'PRO'
  },
  {
    id: '5',
    name: 'CoWork Lanka',
    slug: 'cowork-lanka',
    category: 'Co-working',
    city: 'Colombo',
    area: 'Colombo 03',
    rating: 4.5,
    reviewCount: 67,
    priceTier: 'PREMIUM',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
    phone: '+94 11 345 6789',
    hours: {
      0: { open: 800, close: 2000 },
      1: { open: 800, close: 2000 },
      2: { open: 800, close: 2000 },
      3: { open: 800, close: 2000 },
      4: { open: 800, close: 2000 },
      5: { open: 800, close: 1800 },
      6: { open: 900, close: 1700 },
    },
    isVerified: true,
    plan: 'GOLD'
  },
  {
    id: '6',
    name: 'Capture Moments Studio',
    slug: 'capture-moments-studio',
    category: 'Photographer',
    city: 'Kandy',
    area: 'Peradeniya',
    rating: 4.8,
    reviewCount: 94,
    priceTier: 'PREMIUM',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
    phone: '+94 81 345 6789',
    hours: {
      0: { open: 900, close: 1800 },
      1: { open: 900, close: 1800 },
      2: { open: 900, close: 1800 },
      3: { open: 900, close: 1800 },
      4: { open: 900, close: 1800 },
      5: { open: 900, close: 1700 },
      6: { open: 1000, close: 1600 },
    },
    isVerified: true,
    plan: 'PRO'
  }
]

export function FeaturedBusinesses() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {featuredBusinesses.map((business) => (
        <Link
          key={business.id}
          href={`/business/${business.slug}`}
          className="group block"
        >
          <div className="bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-200 border border-gray-100 overflow-hidden">
            {/* Image */}
            <div className="relative h-48 overflow-hidden">
              <img
                src={business.image}
                alt={business.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
              />
              {business.isVerified && (
                <div className="absolute top-3 right-3 bg-blue-500 text-white px-2 py-1 rounded-full text-xs font-semibold">
                  Verified
                </div>
              )}
              {business.plan !== 'FREE' && (
                <div className="absolute top-3 left-3 bg-secondary text-white px-2 py-1 rounded-full text-xs font-semibold">
                  {business.plan}
                </div>
              )}
            </div>

            {/* Content */}
            <div className="p-4">
              <div className="flex items-start justify-between mb-2">
                <h3 className="font-semibold text-gray-900 group-hover:text-primary transition-colors line-clamp-1">
                  {business.name}
                </h3>
                <span className="text-sm text-gray-500 font-medium">
                  {getPriceTierLabel(business.priceTier)}
                </span>
              </div>

              <p className="text-sm text-gray-600 mb-3">{business.category}</p>

              {/* Rating */}
              <div className="flex items-center mb-3">
                <div className="flex items-center">
                  <Star className="w-4 h-4 text-yellow-400 fill-current" />
                  <span className="ml-1 text-sm font-medium text-gray-900">
                    {business.rating}
                  </span>
                </div>
                <span className="mx-2 text-gray-300">•</span>
                <span className="text-sm text-gray-500">
                  {business.reviewCount} reviews
                </span>
              </div>

              {/* Location */}
              <div className="flex items-center text-sm text-gray-500 mb-3">
                <MapPin className="w-4 h-4 mr-1" />
                <span>{business.area}, {business.city}</span>
              </div>

              {/* Status & Contact */}
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <Clock className="w-4 h-4 mr-1" />
                  <span className={`text-sm font-medium ${
                    isOpenNow(business.hours) ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {isOpenNow(business.hours) ? 'Open' : 'Closed'}
                  </span>
                </div>
                <a
                  href={`tel:${business.phone}`}
                  onClick={(e) => e.stopPropagation()}
                  className="flex items-center text-sm text-gray-500 hover:text-primary transition-colors"
                >
                  <Phone className="w-4 h-4 mr-1" />
                  Call
                </a>
              </div>
            </div>
          </div>
        </Link>
      ))}
    </div>
  )
}