# Urban8 - Local Directory Platform for Sri Lanka

A comprehensive local business directory platform built with Next.js 14, TypeScript, and Prisma. Discover cafés, restaurants, salons, gyms, and more local businesses across Sri Lanka.

## 🚀 Features

### For Users
- **Search & Discovery**: Find businesses by name, category, location, or features
- **Advanced Filtering**: Filter by price tier, rating, amenities, and more
- **Business Profiles**: Detailed business information with photos, reviews, and contact details
- **Reviews & Ratings**: Read and write reviews with photos
- **Favorites**: Save businesses to your favorites list
- **Mobile-First Design**: Optimized for mobile devices with responsive design

### For Business Owners
- **Business Dashboard**: Manage your business profile, photos, and information
- **Review Management**: Respond to customer reviews
- **Analytics**: Track profile views, clicks, and engagement
- **Premium Plans**: Upgrade to Pro or Gold plans for better visibility
- **Claim Listings**: Claim existing unclaimed business listings

### For Administrators
- **Admin Dashboard**: Manage users, businesses, reviews, and content
- **Moderation**: Approve/reject reviews and photos
- **Banner Management**: Configure promotional banners
- **Analytics**: Comprehensive platform analytics
- **CSV Import**: Bulk import business data

## 🛠 Tech Stack

- **Frontend**: Next.js 14 (App Router), React 18, TypeScript
- **Styling**: Tailwind CSS, Radix UI components
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: NextAuth.js with email/phone OTP
- **Payments**: PayHere.lk (production), Stripe (test)
- **Maps**: Mapbox integration
- **Storage**: Cloudflare R2 (S3-compatible)
- **Deployment**: Vercel (recommended) or Docker

## 📋 Prerequisites

- Node.js 18+ 
- PostgreSQL database
- npm or yarn package manager

## 🚀 Quick Start

### 1. Clone the repository

```bash
git clone <repository-url>
cd urban8
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up environment variables

Copy the example environment file and configure your variables:

```bash
cp .env.example .env.local
```

Update the following variables in `.env.local`:

```env
# Database
DATABASE_URL="postgresql://username:password@localhost:5432/urban8"

# Authentication
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-nextauth-secret-key-here"

# Email (Resend)
RESEND_API_KEY="your-resend-api-key"

# SMS (Twilio)
TWILIO_ACCOUNT_SID="your-twilio-account-sid"
TWILIO_AUTH_TOKEN="your-twilio-auth-token"
TWILIO_PHONE_NUMBER="+1234567890"

# Payments
PAYHERE_MERCHANT_ID="your-payhere-merchant-id"
PAYHERE_SECRET_KEY="your-payhere-secret-key"
STRIPE_SECRET_KEY="sk_test_your-stripe-secret-key"
STRIPE_PUBLISHABLE_KEY="pk_test_your-stripe-publishable-key"

# Maps (Mapbox)
MAPBOX_ACCESS_TOKEN="your-mapbox-access-token"

# Storage (Cloudflare R2)
R2_ACCOUNT_ID="your-r2-account-id"
R2_ACCESS_KEY_ID="your-r2-access-key-id"
R2_SECRET_ACCESS_KEY="your-r2-secret-access-key"
R2_BUCKET_NAME="urban8-uploads"
R2_PUBLIC_URL="https://your-bucket.your-subdomain.r2.cloudflarestorage.com"
```

### 4. Set up the database

```bash
# Generate Prisma client
npm run db:generate

# Push the schema to your database
npm run db:push

# Seed the database with initial data
npm run db:seed
```

### 5. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

## 📊 Database Schema

The application uses the following main entities:

- **Users**: Authentication and user management
- **Businesses**: Business listings with detailed information
- **Categories**: Business categories and subcategories
- **Cities**: Location management
- **Reviews**: User reviews and ratings
- **Plans**: Subscription plans (Free, Pro, Gold)
- **Payments**: Payment tracking and billing
- **Banners**: Promotional content management

## 🔐 Authentication

The platform supports multiple authentication methods:

- **Email OTP**: Email-based one-time password authentication
- **Phone OTP**: SMS-based authentication via Twilio
- **Social Login**: Google, Facebook (configurable)

## 💳 Payment Integration

### PayHere.lk (Production)
- Primary payment gateway for Sri Lankan businesses
- Supports LKR transactions
- Webhook integration for payment status updates

### Stripe (Test/Backup)
- International payment processing
- Test mode for development
- Webhook integration

## 🗺 Maps Integration

- **Mapbox**: Interactive maps with clustering
- **Static Maps**: Business profile map images
- **Geocoding**: Address to coordinates conversion

## 📱 Mobile Optimization

- Responsive design optimized for mobile devices
- Progressive Web App (PWA) features
- Touch-friendly interface
- Fast loading times (< 2s on 4G)

## 🚀 Deployment

### Vercel (Recommended)

1. Connect your GitHub repository to Vercel
2. Configure environment variables in Vercel dashboard
3. Deploy automatically on push to main branch

### Docker Deployment

```bash
# Build the Docker image
docker build -t urban8 .

# Run the container
docker run -p 3000:3000 urban8
```

### Manual Deployment

```bash
# Build the application
npm run build

# Start the production server
npm start
```

## 📈 Analytics & Monitoring

- **Google Analytics**: User behavior tracking
- **Sentry**: Error tracking and monitoring
- **Internal Analytics**: Business engagement metrics
- **Performance Monitoring**: Core Web Vitals tracking

## 🔧 Development

### Available Scripts

```bash
# Development
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint

# Database
npm run db:generate  # Generate Prisma client
npm run db:push      # Push schema to database
npm run db:seed      # Seed database with sample data
npm run db:studio    # Open Prisma Studio
```

### Code Structure

```
src/
├── app/                 # Next.js App Router pages
├── components/          # Reusable React components
│   ├── ui/             # Base UI components
│   └── ...             # Feature-specific components
├── lib/                # Utility functions and configurations
├── hooks/              # Custom React hooks
├── types/              # TypeScript type definitions
└── store/              # State management (Zustand)
```

## 🧪 Testing

```bash
# Run tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage
```

## 📝 API Documentation

The application provides RESTful APIs for:

- Business management
- User authentication
- Review system
- Payment processing
- Admin operations

API documentation is available at `/api/docs` when running in development mode.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

For support and questions:

- Email: support@urban8.com
- Documentation: [docs.urban8.com](https://docs.urban8.com)
- Issues: [GitHub Issues](https://github.com/your-org/urban8/issues)

## 🎯 Roadmap

- [ ] Multi-language support (Sinhala, Tamil)
- [ ] Advanced analytics dashboard
- [ ] Mobile app (React Native)
- [ ] AI-powered business recommendations
- [ ] Event management system
- [ ] In-app messaging
- [ ] Advanced search filters
- [ ] Business verification system

## 🙏 Acknowledgments

- Next.js team for the amazing framework
- Prisma team for the excellent ORM
- Tailwind CSS for the utility-first CSS framework
- All contributors and beta testers

---

**Urban8** - Connecting Sri Lanka's local businesses with customers.