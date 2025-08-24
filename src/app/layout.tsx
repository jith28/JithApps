import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Providers } from '@/components/providers'
import { Toaster } from '@/components/ui/toaster'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: {
    default: process.env.SITE_NAME || 'Urban8',
    template: `%s | ${process.env.SITE_NAME || 'Urban8'}`
  },
  description: 'Discover the best local businesses in Sri Lanka - cafés, restaurants, salons, gyms, and more. Find, review, and connect with local services.',
  keywords: ['Sri Lanka', 'local directory', 'businesses', 'cafés', 'restaurants', 'salons', 'gyms', 'reviews'],
  authors: [{ name: 'Urban8 Team' }],
  creator: 'Urban8',
  publisher: 'Urban8',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL(process.env.SITE_URL || 'http://localhost:3000'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: '/',
    title: process.env.SITE_NAME || 'Urban8',
    description: 'Discover the best local businesses in Sri Lanka',
    siteName: process.env.SITE_NAME || 'Urban8',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Urban8 - Local Directory Platform',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: process.env.SITE_NAME || 'Urban8',
    description: 'Discover the best local businesses in Sri Lanka',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-verification-code',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="manifest" href="/site.webmanifest" />
        <meta name="theme-color" content="#0D3BFF" />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1" />
      </head>
      <body className={inter.className}>
        <Providers>
          {children}
          <Toaster />
        </Providers>
      </body>
    </html>
  )
}