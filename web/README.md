# Hair Selling Website

E-commerce platform for selling wigs and hair products built with Next.js, TypeScript, MongoDB, and PayFast payment integration.

## Features

- ✅ Product catalog with detailed product pages
- ✅ Shopping cart with persistent storage
- ✅ Checkout flow with customer information collection
- ✅ PayFast payment integration
- ✅ Responsive design with Tailwind CSS
- ✅ MongoDB database integration
- ✅ Image optimization ready (Cloudinary integration available)

## Getting Started

### Prerequisites

- Node.js 18+ installed
- MongoDB Atlas account (or local MongoDB instance)
- PayFast merchant account (for payment processing)
- Cloudinary account (optional, for image hosting)

### Installation

1. Install dependencies:
```bash
npm install
```

2. Create a `.env.local` file in the `web` directory with the following variables:

```env
# MongoDB Connection
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/hairshop?retryWrites=true&w=majority

# PayFast Configuration
PAYFAST_MERCHANT_ID=your_merchant_id
PAYFAST_MERCHANT_KEY=your_merchant_key
PAYFAST_PASSPHRASE=your_passphrase
PAYFAST_SANDBOX=true
PAYFAST_RETURN_URL=http://localhost:3000/checkout/success
PAYFAST_CANCEL_URL=http://localhost:3000/checkout/cancel
PAYFAST_NOTIFY_URL=http://localhost:3000/api/payment/notify

# Application
NEXT_PUBLIC_APP_URL=http://localhost:3000

# Cloudinary (Optional)
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

3. Seed the database with sample products:
```bash
npm run seed
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
web/
├── components/          # React components
│   ├── Header.tsx      # Navigation header
│   ├── ProductCard.tsx # Product card component
│   └── Layout.tsx      # Main layout wrapper
├── contexts/           # React contexts
│   └── CartContext.tsx # Shopping cart state management
├── lib/                # Utility libraries
│   ├── mongodb.ts      # MongoDB connection
│   └── payfast.ts      # PayFast integration
├── pages/              # Next.js pages
│   ├── api/            # API routes
│   │   ├── products/   # Product API endpoints
│   │   ├── checkout.ts # Checkout API
│   │   └── payment/    # Payment API endpoints
│   ├── products/       # Product pages
│   ├── cart.tsx        # Shopping cart page
│   └── checkout/       # Checkout pages
├── scripts/            # Utility scripts
│   └── seed.js         # Database seeding script
├── styles/             # Global styles
│   └── globals.css     # Tailwind CSS styles
└── types/              # TypeScript type definitions
    └── index.ts        # Shared types
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run seed` - Seed database with sample products

## Deployment

### Vercel Deployment

1. Push your code to GitHub
2. Import your repository in Vercel
3. Add environment variables in Vercel dashboard
4. Deploy

### Environment Variables for Production

Make sure to update the following environment variables for production:
- `PAYFAST_SANDBOX=false` (use production PayFast)
- `PAYFAST_RETURN_URL` (your production URL)
- `PAYFAST_CANCEL_URL` (your production URL)
- `PAYFAST_NOTIFY_URL` (your production URL)
- `NEXT_PUBLIC_APP_URL` (your production URL)

## PayFast Integration

The application integrates with PayFast for payment processing. Make sure to:

1. Set up a PayFast merchant account
2. Configure the merchant ID, key, and passphrase
3. Set up the IPN (Instant Payment Notification) URL in PayFast dashboard
4. Test with PayFast sandbox before going live

## Database Schema

### Products Collection
- `_id`: Unique identifier
- `title`: Product title
- `slug`: URL-friendly identifier
- `description`: Product description
- `price`: Product price
- `stock`: Available stock quantity
- `variants`: Array of product variants
- `images`: Array of image URLs
- `categories`: Array of category names

### Orders Collection
- `_id`: Unique identifier (ObjectId)
- `items`: Array of cart items
- `total`: Total order amount
- `customer`: Customer information object
- `status`: Order status (pending, paid, failed, cancelled)
- `paymentId`: PayFast payment ID
- `createdAt`: Order creation date
- `updatedAt`: Last update date

## License

Private project - All rights reserved

