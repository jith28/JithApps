import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { prisma } from '@/lib/prisma'
import { BusinessDetail } from '@/components/business-detail'

interface BusinessPageProps {
  params: {
    slug: string
  }
}

export async function generateMetadata({ params }: BusinessPageProps): Promise<Metadata> {
  const business = await prisma.business.findUnique({
    where: { slug: params.slug },
    include: {
      category: true,
      city: true,
      reviews: {
        include: {
          user: true,
        },
        where: {
          status: 'APPROVED',
        },
        take: 10,
        orderBy: {
          createdAt: 'desc',
        },
      },
    },
  })

  if (!business) {
    return {
      title: 'Business Not Found',
    }
  }

  const averageRating = business.reviews.length > 0
    ? business.reviews.reduce((acc, review) => acc + review.rating, 0) / business.reviews.length
    : 0

  return {
    title: `${business.name} - ${business.category.name} in ${business.city.name}`,
    description: business.descriptionShort || `Visit ${business.name} in ${business.city.name}. ${business.category.name} with ${business.reviews.length} reviews.`,
    openGraph: {
      title: business.name,
      description: business.descriptionShort || undefined,
      type: 'website',
      url: `${process.env.SITE_URL}/business/${business.slug}`,
      siteName: process.env.SITE_NAME || 'Urban8',
      images: [
        {
          url: '/og-image.jpg',
          width: 1200,
          height: 630,
          alt: business.name,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: business.name,
      description: business.descriptionShort || undefined,
      images: ['/og-image.jpg'],
    },
    alternates: {
      canonical: `/business/${business.slug}`,
    },
  }
}

export default async function BusinessPage({ params }: BusinessPageProps) {
  const business = await prisma.business.findUnique({
    where: { slug: params.slug },
    include: {
      category: true,
      city: true,
      photos: {
        where: {
          status: 'ACTIVE',
        },
        orderBy: {
          isCover: 'desc',
        },
      },
      reviews: {
        include: {
          user: true,
        },
        where: {
          status: 'APPROVED',
        },
        orderBy: {
          createdAt: 'desc',
        },
      },
      _count: {
        select: {
          reviews: {
            where: {
              status: 'APPROVED',
            },
          },
        },
      },
    },
  })

  if (!business) {
    notFound()
  }

  return <BusinessDetail business={business} />
}