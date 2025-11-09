# Setup Guide - Hair Selling Website

## Quick Start

Follow these steps to get your hair selling website up and running:

### 1. Install Dependencies

```bash
cd web
npm install
```

### 2. Set Up Environment Variables

Create a `.env.local` file in the `web` directory:

```env
# MongoDB Connection (Required)
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/hairshop?retryWrites=true&w=majority

# PayFast Configuration (Required for payments)
PAYFAST_MERCHANT_ID=your_merchant_id
PAYFAST_MERCHANT_KEY=your_merchant_key
PAYFAST_PASSPHRASE=your_passphrase
PAYFAST_SANDBOX=true
PAYFAST_RETURN_URL=http://localhost:3000/checkout/success
PAYFAST_CANCEL_URL=http://localhost:3000/checkout/cancel
PAYFAST_NOTIFY_URL=http://localhost:3000/api/payment/notify

# Application URL
NEXT_PUBLIC_APP_URL=http://localhost:3000

# Cloudinary (Optional - for image hosting)
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

### 3. Set Up MongoDB Atlas

1. Create a free account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a new cluster
3. Create a database user
4. Whitelist your IP address (or use 0.0.0.0/0 for development)
5. Get your connection string and update `MONGODB_URI` in `.env.local`

### 4. Seed the Database

```bash
npm run seed
```

This will populate your database with 10 sample products.

### 5. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Setting Up PayFast

### For Development (Sandbox)

1. Sign up for a PayFast account at [PayFast](https://www.payfast.co.za/)
2. Navigate to the Sandbox section
3. Get your Merchant ID and Merchant Key
4. Set up a passphrase (optional but recommended)
5. Update the environment variables in `.env.local`
6. Set `PAYFAST_SANDBOX=true`

### For Production

1. Complete PayFast merchant verification
2. Get your production Merchant ID and Merchant Key
3. Update environment variables:
   - Set `PAYFAST_SANDBOX=false`
   - Update URLs to your production domain
   - Update `PAYFAST_NOTIFY_URL` to your production IPN endpoint

### PayFast IPN Setup

1. Log in to your PayFast account
2. Go to Settings > My Account > Notify URL
3. Set the notify URL to: `https://yourdomain.com/api/payment/notify`
4. Make sure your server is accessible from the internet (not localhost)

## Deployment to Vercel

### 1. Prepare for Deployment

1. Push your code to GitHub
2. Make sure all environment variables are documented

### 2. Deploy to Vercel

1. Go to [Vercel](https://vercel.com/)
2. Import your GitHub repository
3. Set the root directory to `web`
4. Add all environment variables in Vercel dashboard
5. Deploy

### 3. Update Environment Variables for Production

Update these variables in Vercel:
- `PAYFAST_SANDBOX=false`
- `PAYFAST_RETURN_URL=https://yourdomain.com/checkout/success`
- `PAYFAST_CANCEL_URL=https://yourdomain.com/checkout/cancel`
- `PAYFAST_NOTIFY_URL=https://yourdomain.com/api/payment/notify`
- `NEXT_PUBLIC_APP_URL=https://yourdomain.com`

## Troubleshooting

### MongoDB Connection Issues

- Verify your connection string is correct
- Check that your IP is whitelisted in MongoDB Atlas
- Ensure your database user has the correct permissions

### PayFast Issues

- Verify all PayFast credentials are correct
- Check that sandbox mode is enabled for testing
- Ensure the notify URL is accessible from the internet
- Check PayFast logs for IPN callbacks

### Image Loading Issues

- Verify image URLs in your product data
- Check that images are accessible (not blocked by CORS)
- Consider using Cloudinary for image hosting

## Next Steps

1. Replace placeholder images with real product images
2. Add more products to your database
3. Customize the design and branding
4. Set up email notifications (optional)
5. Add analytics tracking
6. Set up monitoring and error tracking

## Support

For issues or questions, refer to:
- [Next.js Documentation](https://nextjs.org/docs)
- [PayFast Documentation](https://developers.payfast.co.za/)
- [MongoDB Atlas Documentation](https://docs.atlas.mongodb.com/)

