'use client'

import { useState } from 'react'
import { ChevronDown, MapPin } from 'lucide-react'
import { cn } from '@/lib/utils'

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

export function CitySelector() {
  const [isOpen, setIsOpen] = useState(false)
  const [selectedCity, setSelectedCity] = useState(cities[0])

  const handleCitySelect = (city: typeof cities[0]) => {
    setSelectedCity(city)
    setIsOpen(false)
    // In a real app, this would update the search context or redirect
  }

  return (
    <div className="relative inline-block text-left">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-lg bg-white text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary transition-colors"
      >
        <MapPin className="w-4 h-4 mr-2 text-gray-400" />
        {selectedCity.name}
        <ChevronDown className={cn(
          "w-4 h-4 ml-2 transition-transform",
          isOpen && "rotate-180"
        )} />
      </button>

      {isOpen && (
        <div className="absolute z-50 mt-2 w-64 bg-white border border-gray-200 rounded-lg shadow-lg">
          <div className="py-2">
            <div className="px-4 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wide">
              Select City
            </div>
            {cities.map((city) => (
              <button
                key={city.slug}
                onClick={() => handleCitySelect(city)}
                className={cn(
                  "w-full px-4 py-3 text-left hover:bg-gray-50 transition-colors",
                  selectedCity.slug === city.slug && "bg-primary/5 text-primary"
                )}
              >
                <div className="font-medium text-gray-900">{city.name}</div>
                <div className="text-sm text-gray-500">{city.region}</div>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}