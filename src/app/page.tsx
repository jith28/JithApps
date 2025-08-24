import { Suspense } from 'react'
import { Metadata } from 'next'
import { SearchBar } from '@/components/search-bar'
import { CategoryGrid } from '@/components/category-grid'
import { FeaturedBusinesses } from '@/components/featured-businesses'
import { LatestReviews } from '@/components/latest-reviews'
import { HeroBanner } from '@/components/hero-banner'
import { CitySelector } from '@/components/city-selector'

export const metadata: Metadata = {
  title: 'Discover Local Businesses in Sri Lanka',
  description: 'Find the best cafés, restaurants, salons, gyms, and more in Sri Lanka. Read reviews, get directions, and connect with local businesses.',
  openGraph: {
    title: 'Urban8 - Discover Local Businesses in Sri Lanka',
    description: 'Find the best local businesses in Sri Lanka. Read reviews, get directions, and connect with local services.',
  },
}

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Discover the Best
              <span className="text-primary block">Local Businesses</span>
              in Sri Lanka
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Find cafés, restaurants, salons, gyms, and more. Read reviews, get directions, and connect with local services.
            </p>
            
            {/* City Selector */}
            <div className="mb-8">
              <CitySelector />
            </div>
            
            {/* Search Bar */}
            <div className="max-w-2xl mx-auto">
              <SearchBar />
            </div>
          </div>
        </div>
      </section>

      {/* Hero Banner */}
      <section className="px-4 sm:px-6 lg:px-8 mb-16">
        <div className="max-w-7xl mx-auto">
          <Suspense fallback={<div className="h-64 bg-gray-200 rounded-lg animate-pulse" />}>
            <HeroBanner />
          </Suspense>
        </div>
      </section>

      {/* Categories */}
      <section className="px-4 sm:px-6 lg:px-8 mb-16">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Explore by Category
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Find exactly what you're looking for with our comprehensive categories
            </p>
          </div>
          <Suspense fallback={<div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="h-32 bg-gray-200 rounded-lg animate-pulse" />
            ))}
          </div>}>
            <CategoryGrid />
          </Suspense>
        </div>
      </section>

      {/* Featured Businesses */}
      <section className="px-4 sm:px-6 lg:px-8 mb-16">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Featured Businesses
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Discover top-rated local businesses recommended by our community
            </p>
          </div>
          <Suspense fallback={<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="h-64 bg-gray-200 rounded-lg animate-pulse" />
            ))}
          </div>}>
            <FeaturedBusinesses />
          </Suspense>
        </div>
      </section>

      {/* Latest Reviews */}
      <section className="px-4 sm:px-6 lg:px-8 mb-16">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Latest Reviews
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              See what our community is saying about local businesses
            </p>
          </div>
          <Suspense fallback={<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="h-48 bg-gray-200 rounded-lg animate-pulse" />
            ))}
          </div>}>
            <LatestReviews />
          </Suspense>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Are You a Business Owner?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Claim your business listing and start connecting with customers today
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/business/claim"
              className="bg-white text-primary px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              Claim Your Business
            </a>
            <a
              href="/business/create"
              className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-primary transition-colors"
            >
              Create New Listing
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}