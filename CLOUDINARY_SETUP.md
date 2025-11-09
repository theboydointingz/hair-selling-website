# Cloudinary Integration Setup Guide

## 📸 Overview

Cloudinary is now integrated into your hair selling website for image management. This allows you to:
- Upload product images directly to Cloudinary
- Automatically optimize images for web
- Generate responsive image URLs
- Manage image transformations

## 🚀 Setup Instructions

### Step 1: Create Cloudinary Account

1. Go to [Cloudinary](https://cloudinary.com/)
2. Sign up for a free account
3. Verify your email address
4. Log in to your dashboard

### Step 2: Get Your Credentials

1. In your Cloudinary dashboard, go to **Settings** (gear icon)
2. Navigate to the **API Keys** section
3. You'll find:
   - **Cloud Name** (e.g., `your-cloud-name`)
   - **API Key** (e.g., `123456789012345`)
   - **API Secret** (e.g., `abcdefghijklmnopqrstuvwxyz123456`)

### Step 3: Add Environment Variables

Add these to your `.env.local` file in the `web` directory:

```env
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

**Important**: Never commit these credentials to Git. They should only be in `.env.local` (which is in `.gitignore`).

### Step 4: Test the Integration

1. Start your development server:
   ```bash
   npm run dev
   ```

2. The image upload functionality is available via the API endpoint:
   - `POST /api/upload/image`

## 📁 File Structure

```
web/
├── lib/
│   └── cloudinary.ts          # Cloudinary configuration and utilities
├── pages/
│   └── api/
│       └── upload/
│           └── image.ts       # Image upload API endpoint
└── components/
    └── ImageUpload.tsx        # React component for image uploads
```

## 🔧 Usage

### Uploading Images via API

```typescript
const response = await fetch('/api/upload/image', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    image: base64String,  // Base64 encoded image
    folder: 'hair-shop',  // Optional: folder in Cloudinary
    publicId: 'optional-id'  // Optional: custom public ID
  }),
});

const data = await response.json();
// Returns: { success: true, image: { url, public_id, width, height, ... } }
```

### Using the ImageUpload Component

```tsx
import ImageUpload from '@/components/ImageUpload';

function MyComponent() {
  const handleUpload = (url: string) => {
    console.log('Image uploaded:', url);
    // Use the URL in your product data
  };

  return (
    <ImageUpload
      onUpload={handleUpload}
      folder="hair-shop/products"
      label="Upload Product Image"
    />
  );
}
```

### Optimizing Images

Use the `getOptimizedImageUrl` function to generate optimized image URLs:

```typescript
import { getOptimizedImageUrl } from '@/lib/cloudinary';

const optimizedUrl = getOptimizedImageUrl('product-image-id', {
  width: 600,
  height: 600,
  quality: 'auto',
  format: 'auto',
  crop: 'fill'
});
```

## 🎨 Image Optimization

Cloudinary automatically optimizes images, but you can customize:

- **Width/Height**: Resize images to specific dimensions
- **Quality**: Set compression quality (`auto` recommended)
- **Format**: Auto-format based on browser support (`auto` recommended)
- **Crop**: Crop mode (`fill`, `fit`, `scale`, etc.)

## 📦 Upload Limits

- **Free Tier**: 25 GB storage, 25 GB bandwidth/month
- **File Size Limit**: 10MB per upload (configured in API)
- **Supported Formats**: JPEG, PNG, GIF, WebP, etc.

## 🔒 Security

1. **API Secret**: Keep your API secret secure. Never expose it in client-side code.
2. **Signed URLs**: For production, consider using signed URLs for uploads.
3. **Upload Presets**: Set up upload presets in Cloudinary dashboard for additional security.

## 🌐 Production Setup

### Vercel Deployment

1. Add environment variables in Vercel dashboard:
   - Go to your project settings
   - Navigate to **Environment Variables**
   - Add `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`
   - Set them for **Production**, **Preview**, and **Development**

2. Redeploy your application

### Environment Variables in Vercel

```
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

## 🧪 Testing

### Test Image Upload

1. Create a test page or use the browser console:

```javascript
// Convert file to base64
const fileInput = document.createElement('input');
fileInput.type = 'file';
fileInput.accept = 'image/*';
fileInput.onchange = async (e) => {
  const file = e.target.files[0];
  const reader = new FileReader();
  reader.onloadend = async () => {
    const response = await fetch('/api/upload/image', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        image: reader.result,
        folder: 'test'
      })
    });
    const data = await response.json();
    console.log('Uploaded:', data);
  };
  reader.readAsDataURL(file);
};
fileInput.click();
```

## 📝 Best Practices

1. **Folder Organization**: Use folders to organize images:
   - `hair-shop/products/` - Product images
   - `hair-shop/categories/` - Category images
   - `hair-shop/banners/` - Banner images

2. **Image Naming**: Use descriptive public IDs:
   - `hair-shop/products/wig-natural-body-wave-18`

3. **Optimization**: Always use optimized URLs for display:
   - Use `getOptimizedImageUrl()` for thumbnails
   - Use different sizes for different use cases

4. **Caching**: Cloudinary automatically caches images, but you can set cache headers in your API responses.

## 🐛 Troubleshooting

### "Cloudinary is not configured" Error
- Check that all environment variables are set in `.env.local`
- Restart your development server after adding environment variables
- Verify the credentials in your Cloudinary dashboard

### Upload Fails
- Check file size (must be < 10MB)
- Verify image format is supported
- Check Cloudinary dashboard for API usage limits

### Images Not Displaying
- Verify the URL is correct
- Check Cloudinary dashboard for uploaded images
- Ensure the public_id matches

## 📚 Resources

- [Cloudinary Documentation](https://cloudinary.com/documentation)
- [Node.js SDK](https://cloudinary.com/documentation/node_integration)
- [Image Transformations](https://cloudinary.com/documentation/image_transformations)
- [Upload API](https://cloudinary.com/documentation/upload_images)

## ✅ Checklist

- [ ] Cloudinary account created
- [ ] Credentials obtained
- [ ] Environment variables added to `.env.local`
- [ ] Development server restarted
- [ ] Test upload successful
- [ ] Production environment variables set (if deployed)

Your Cloudinary integration is now ready to use! 🎉

