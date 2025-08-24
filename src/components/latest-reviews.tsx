'use client'

import Link from 'next/link'
import { Star, MapPin, Calendar } from 'lucide-react'
import { getInitials } from '@/lib/utils'

// Mock data - in real app this would come from API
const latestReviews = [
  {
    id: '1',
    businessName: 'Café Colombo',
    businessSlug: 'cafe-colombo',
    businessCategory: 'Café',
    businessLocation: 'Colombo 07',
    rating: 5,
    title: 'Amazing coffee and atmosphere!',
    content: 'The coffee here is absolutely fantastic. The atmosphere is cozy and perfect for working or catching up with friends. Staff is very friendly and the food is delicious too.',
    userName: 'Sarah Johnson',
    userInitials: 'SJ',
    date: '2024-01-15',
    helpful: 12
  },
  {
    id: '2',
    businessName: 'Zen Fitness Center',
    businessSlug: 'zen-fitness-center',
    businessCategory: 'Gym',
    businessLocation: 'Kandy',
    rating: 4,
    title: 'Great equipment and trainers',
    content: 'Excellent gym with modern equipment. The trainers are knowledgeable and helpful. Clean facilities and good variety of classes available.',
    userName: 'Michael Chen',
    userInitials: 'MC',
    date: '2024-01-14',
    helpful: 8
  },
  {
    id: '3',
    businessName: 'Beauty Haven Salon',
    businessSlug: 'beauty-haven-salon',
    businessCategory: 'Salon',
    businessLocation: 'Galle Fort',
    rating: 5,
    title: 'Best salon experience ever!',
    content: 'I had an amazing experience here. The stylist was professional and really listened to what I wanted. The result exceeded my expectations. Highly recommend!',
    userName: 'Priya Patel',
    userInitials: 'PP',
    date: '2024-01-13',
    helpful: 15
  }
]

export function LatestReviews() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {latestReviews.map((review) => (
        <div key={review.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          {/* Business Info */}
          <div className="mb-4">
            <Link
              href={`/business/${review.businessSlug}`}
              className="text-lg font-semibold text-gray-900 hover:text-primary transition-colors"
            >
              {review.businessName}
            </Link>
            <div className="flex items-center text-sm text-gray-500 mt-1">
              <span>{review.businessCategory}</span>
              <span className="mx-2">•</span>
              <MapPin className="w-4 h-4 mr-1" />
              <span>{review.businessLocation}</span>
            </div>
          </div>

          {/* Rating */}
          <div className="flex items-center mb-3">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-4 h-4 ${
                    i < review.rating
                      ? 'text-yellow-400 fill-current'
                      : 'text-gray-300'
                  }`}
                />
              ))}
            </div>
            <span className="ml-2 text-sm font-medium text-gray-900">
              {review.rating}.0
            </span>
          </div>

          {/* Review Title */}
          <h4 className="font-semibold text-gray-900 mb-2">
            {review.title}
          </h4>

          {/* Review Content */}
          <p className="text-gray-600 text-sm mb-4 line-clamp-3">
            {review.content}
          </p>

          {/* User Info & Date */}
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <div className="w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center text-sm font-semibold mr-3">
                {review.userInitials}
              </div>
              <div>
                <div className="text-sm font-medium text-gray-900">
                  {review.userName}
                </div>
                <div className="flex items-center text-xs text-gray-500">
                  <Calendar className="w-3 h-3 mr-1" />
                  {new Date(review.date).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric'
                  })}
                </div>
              </div>
            </div>
            <div className="text-xs text-gray-500">
              {review.helpful} helpful
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}