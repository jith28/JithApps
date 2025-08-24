'use client'

import Link from 'next/link'
import { 
  Coffee, 
  Utensils, 
  Scissors, 
  Dumbbell, 
  Camera, 
  Building2, 
  GraduationCap, 
  Wrench,
  Car,
  Heart,
  Flower,
  Users
} from 'lucide-react'

const categories = [
  {
    name: 'Cafés',
    slug: 'cafes',
    icon: Coffee,
    color: 'bg-amber-100 text-amber-600',
    description: 'Coffee shops & cafés'
  },
  {
    name: 'Restaurants',
    slug: 'restaurants',
    icon: Utensils,
    color: 'bg-red-100 text-red-600',
    description: 'Dining & eateries'
  },
  {
    name: 'Salons',
    slug: 'salons',
    icon: Scissors,
    color: 'bg-pink-100 text-pink-600',
    description: 'Hair & beauty'
  },
  {
    name: 'Gyms',
    slug: 'gyms',
    icon: Dumbbell,
    color: 'bg-blue-100 text-blue-600',
    description: 'Fitness & wellness'
  },
  {
    name: 'Photographers',
    slug: 'photographers',
    icon: Camera,
    color: 'bg-purple-100 text-purple-600',
    description: 'Professional photography'
  },
  {
    name: 'Co-working',
    slug: 'co-working',
    icon: Building2,
    color: 'bg-green-100 text-green-600',
    description: 'Shared workspaces'
  },
  {
    name: 'Tutors',
    slug: 'tutors',
    icon: GraduationCap,
    color: 'bg-indigo-100 text-indigo-600',
    description: 'Education & training'
  },
  {
    name: 'Repair Services',
    slug: 'repair-services',
    icon: Wrench,
    color: 'bg-orange-100 text-orange-600',
    description: 'Maintenance & repair'
  },
  {
    name: 'Car Care',
    slug: 'car-care',
    icon: Car,
    color: 'bg-gray-100 text-gray-600',
    description: 'Automotive services'
  },
  {
    name: 'Clinics',
    slug: 'clinics',
    icon: Heart,
    color: 'bg-red-100 text-red-600',
    description: 'Healthcare services'
  },
  {
    name: 'Florists',
    slug: 'florists',
    icon: Flower,
    color: 'bg-green-100 text-green-600',
    description: 'Flowers & plants'
  },
  {
    name: 'Event Venues',
    slug: 'event-venues',
    icon: Users,
    color: 'bg-yellow-100 text-yellow-600',
    description: 'Party & event spaces'
  }
]

export function CategoryGrid() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {categories.map((category) => {
        const IconComponent = category.icon
        return (
          <Link
            key={category.slug}
            href={`/category/${category.slug}`}
            className="group block"
          >
            <div className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-all duration-200 border border-gray-100 group-hover:border-gray-200">
              <div className="flex flex-col items-center text-center space-y-3">
                <div className={`w-16 h-16 rounded-full ${category.color} flex items-center justify-center group-hover:scale-110 transition-transform duration-200`}>
                  <IconComponent className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 group-hover:text-primary transition-colors">
                    {category.name}
                  </h3>
                  <p className="text-sm text-gray-500 mt-1">
                    {category.description}
                  </p>
                </div>
              </div>
            </div>
          </Link>
        )
      })}
    </div>
  )
}