'use client'

import { useState } from 'react'
import { 
  Star, 
  MapPin, 
  Clock, 
  Phone, 
  MessageCircle, 
  Globe, 
  Instagram, 
  Facebook,
  ExternalLink,
  CheckCircle,
  Award
} from 'lucide-react'
import { getPriceTierLabel, isOpenNow, formatPhoneNumber } from '@/lib/utils'

interface BusinessDetailProps {
  business: any // Replace with proper type
}

export function BusinessDetail({ business }: BusinessDetailProps) {
  const [activeTab, setActiveTab] = useState('overview')

  const averageRating = business.reviews.length > 0
    ? business.reviews.reduce((acc: number, review: any) => acc + review.rating, 0) / business.reviews.length
    : 0

  const coverPhoto = business.photos.find((photo: any) => photo.isCover) || business.photos[0]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="relative h-64 md:h-96">
        {coverPhoto ? (
          <img
            src={coverPhoto.url}
            alt={business.name}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center">
            <div className="text-white text-center">
              <h1 className="text-4xl font-bold">{business.name}</h1>
              <p className="text-xl opacity-90">{business.category.name}</p>
            </div>
          </div>
        )}
        
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/30" />
        
        {/* Content */}
        <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center gap-2 mb-2">
              {business.isVerified && (
                <CheckCircle className="w-5 h-5 text-blue-400" />
              )}
              {business.plan !== 'FREE' && (
                <Award className="w-5 h-5 text-yellow-400" />
              )}
              <span className="text-sm font-medium">
                {business.category.name}
              </span>
            </div>
            
            <h1 className="text-3xl md:text-4xl font-bold mb-2">
              {business.name}
            </h1>
            
            <div className="flex items-center gap-4 text-sm">
              <div className="flex items-center">
                <Star className="w-4 h-4 text-yellow-400 fill-current mr-1" />
                <span className="font-medium">{averageRating.toFixed(1)}</span>
                <span className="ml-1">({business._count.reviews} reviews)</span>
              </div>
              <span className="text-gray-300">•</span>
              <span>{getPriceTierLabel(business.priceTier)}</span>
              <span className="text-gray-300">•</span>
              <span>{business.city.name}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Main Content */}
          <div className="lg:col-span-2">
            {/* Tabs */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 mb-6">
              <div className="border-b border-gray-200">
                <nav className="flex space-x-8 px-6">
                  {[
                    { id: 'overview', label: 'Overview' },
                    { id: 'photos', label: 'Photos' },
                    { id: 'reviews', label: 'Reviews' },
                    { id: 'menu', label: 'Menu/Services' },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`py-4 px-1 border-b-2 font-medium text-sm ${
                        activeTab === tab.id
                          ? 'border-primary text-primary'
                          : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </nav>
              </div>

              <div className="p-6">
                {activeTab === 'overview' && (
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-lg font-semibold mb-2">About</h3>
                      <p className="text-gray-600 leading-relaxed">
                        {business.descriptionLong || business.descriptionShort}
                      </p>
                    </div>

                    {business.amenitiesJson && business.amenitiesJson.length > 0 && (
                      <div>
                        <h3 className="text-lg font-semibold mb-3">Amenities</h3>
                        <div className="grid grid-cols-2 gap-2">
                          {business.amenitiesJson.map((amenity: string) => (
                            <div key={amenity} className="flex items-center text-sm text-gray-600">
                              <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                              {amenity.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {business.featuresJson && business.featuresJson.length > 0 && (
                      <div>
                        <h3 className="text-lg font-semibold mb-3">Features</h3>
                        <div className="flex flex-wrap gap-2">
                          {business.featuresJson.map((feature: string) => (
                            <span
                              key={feature}
                              className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full"
                            >
                              {feature.replace(/\b\w/g, l => l.toUpperCase())}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {activeTab === 'photos' && (
                  <div>
                    <h3 className="text-lg font-semibold mb-4">Photos</h3>
                    {business.photos.length > 0 ? (
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                        {business.photos.map((photo: any) => (
                          <div key={photo.id} className="aspect-square rounded-lg overflow-hidden">
                            <img
                              src={photo.url}
                              alt={photo.alt || business.name}
                              className="w-full h-full object-cover"
                            />
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-gray-500">No photos available</p>
                    )}
                  </div>
                )}

                {activeTab === 'reviews' && (
                  <div>
                    <h3 className="text-lg font-semibold mb-4">Reviews</h3>
                    {business.reviews.length > 0 ? (
                      <div className="space-y-4">
                        {business.reviews.map((review: any) => (
                          <div key={review.id} className="border-b border-gray-200 pb-4 last:border-b-0">
                            <div className="flex items-center justify-between mb-2">
                              <div className="flex items-center">
                                <div className="w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center text-sm font-semibold mr-3">
                                  {review.user.name.split(' ').map((n: string) => n[0]).join('').toUpperCase()}
                                </div>
                                <div>
                                  <div className="font-medium">{review.user.name}</div>
                                  <div className="text-sm text-gray-500">
                                    {new Date(review.createdAt).toLocaleDateString()}
                                  </div>
                                </div>
                              </div>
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
                            </div>
                            {review.title && (
                              <h4 className="font-semibold mb-1">{review.title}</h4>
                            )}
                            <p className="text-gray-600">{review.body}</p>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-gray-500">No reviews yet</p>
                    )}
                  </div>
                )}

                {activeTab === 'menu' && (
                  <div>
                    <h3 className="text-lg font-semibold mb-4">Menu & Services</h3>
                    <p className="text-gray-500">Menu and services information will be displayed here.</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Column - Contact & Info */}
          <div className="space-y-6">
            {/* Contact Card */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold mb-4">Contact & Info</h3>
              
              <div className="space-y-4">
                {/* Status */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <Clock className="w-4 h-4 text-gray-400 mr-2" />
                    <span className="text-sm text-gray-600">Status</span>
                  </div>
                  <span className={`text-sm font-medium ${
                    isOpenNow(business.hoursJson) ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {isOpenNow(business.hoursJson) ? 'Open' : 'Closed'}
                  </span>
                </div>

                {/* Phone */}
                {business.phone && (
                  <a
                    href={`tel:${business.phone}`}
                    className="flex items-center text-sm text-gray-600 hover:text-primary transition-colors"
                  >
                    <Phone className="w-4 h-4 mr-2" />
                    {formatPhoneNumber(business.phone)}
                  </a>
                )}

                {/* WhatsApp */}
                {business.whatsapp && (
                  <a
                    href={`https://wa.me/${business.whatsapp.replace(/\D/g, '')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center text-sm text-gray-600 hover:text-green-600 transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 mr-2" />
                    WhatsApp
                  </a>
                )}

                {/* Website */}
                {business.website && (
                  <a
                    href={business.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center text-sm text-gray-600 hover:text-primary transition-colors"
                  >
                    <Globe className="w-4 h-4 mr-2" />
                    Website
                    <ExternalLink className="w-3 h-3 ml-1" />
                  </a>
                )}

                {/* Social Media */}
                {business.instagram && (
                  <a
                    href={`https://instagram.com/${business.instagram.replace('@', '')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center text-sm text-gray-600 hover:text-pink-600 transition-colors"
                  >
                    <Instagram className="w-4 h-4 mr-2" />
                    Instagram
                  </a>
                )}

                {business.facebook && (
                  <a
                    href={business.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center text-sm text-gray-600 hover:text-blue-600 transition-colors"
                  >
                    <Facebook className="w-4 h-4 mr-2" />
                    Facebook
                  </a>
                )}

                {/* Address */}
                <div className="flex items-start">
                  <MapPin className="w-4 h-4 text-gray-400 mr-2 mt-0.5" />
                  <div className="text-sm text-gray-600">
                    <div>{business.address}</div>
                    <div>{business.area}, {business.city.name}</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Hours Card */}
            {business.hoursJson && (
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-semibold mb-4">Hours</h3>
                <div className="space-y-2">
                  {['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'].map((day, index) => {
                    const hours = business.hoursJson[index]
                    return (
                      <div key={day} className="flex justify-between text-sm">
                        <span className="text-gray-600">{day}</span>
                        <span className="font-medium">
                          {hours && hours.open && hours.close
                            ? `${Math.floor(hours.open / 100)}:${(hours.open % 100).toString().padStart(2, '0')} - ${Math.floor(hours.close / 100)}:${(hours.close % 100).toString().padStart(2, '0')}`
                            : 'Closed'
                          }
                        </span>
                      </div>
                    )
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}