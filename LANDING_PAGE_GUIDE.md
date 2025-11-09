# Landing Page Guide

## 🎉 New Interactive Landing Page

Your hair selling website now has a beautiful, interactive landing page with animated components!

## ✨ Features

### 1. **Animated Crowd Canvas**
- Interactive background with animated characters walking across the screen
- Uses GSAP for smooth animations
- Characters appear and disappear dynamically
- Creates an engaging, lively atmosphere

### 2. **Hero Section**
- Large, bold typography with gradient effects
- Animated entrance with Framer Motion
- Clear call-to-action buttons
- Feature highlights (100% Human Hair, Free Shipping, Easy Returns)

### 3. **Navigation**
- Clean, minimal header with glassmorphism effect
- Fixed position for easy access
- Cart badge showing item count
- Smooth transitions

### 4. **Scroll Indicator**
- Animated scroll indicator at the bottom
- Guides users to scroll down
- Smooth, subtle animation

## 📁 File Structure

```
web/
├── components/
│   ├── CrowdCanvas.tsx          # Animated crowd canvas component
│   ├── LandingHero.tsx          # Main landing page component
│   └── LandingHeader.tsx        # Landing page header
├── pages/
│   ├── index.tsx                # Landing page (homepage)
│   └── shop.tsx                 # Shop page (product listing)
└── public/
    └── images/
        └── peeps/
            └── all-peeps.png    # Crowd canvas sprite sheet (needs to be added)
```

## 🖼️ Setting Up the Peeps Image

### Step 1: Get the Image
The CrowdCanvas component requires a sprite sheet image. You have two options:

**Option A: Download from OpenPeeps**
1. Visit https://www.openpeeps.com/
2. Create or download a sprite sheet
3. Arrange characters in a grid (15 columns × 7 rows recommended)
4. Save as PNG format

**Option B: Use a Placeholder**
- The page will work without the image, but the crowd animation won't appear
- You can add the image later

### Step 2: Add the Image
1. Place the image file at: `web/public/images/peeps/all-peeps.png`
2. Make sure it's a PNG file
3. The image should be a sprite sheet with multiple character frames in a grid

### Step 3: Verify
1. Refresh your browser
2. You should see animated characters walking across the screen
3. Characters will appear from both sides and walk across

## 🎨 Customization

### Changing Colors
Edit `web/components/LandingHero.tsx`:
- Modify text colors
- Change button styles
- Update gradient effects

### Changing Text
Edit the content in `LandingHero.tsx`:
- Update heading text
- Change subheading
- Modify feature descriptions

### Adjusting Animation
Edit `web/components/CrowdCanvas.tsx`:
- Change `rows` and `cols` props for different sprite layouts
- Adjust animation speed
- Modify character walk patterns

## 🚀 Pages

### Landing Page (`/`)
- Interactive hero section
- Animated background
- Call-to-action buttons
- Feature highlights

### Shop Page (`/shop`)
- Product listing
- Grid layout
- All your products displayed

### Product Detail (`/products/[slug]`)
- Individual product pages
- Image galleries
- Add to cart functionality

### Cart (`/cart`)
- Shopping cart
- Item management
- Checkout flow

## 📱 Responsive Design

The landing page is fully responsive:
- **Mobile**: Stacked layout, full-width buttons
- **Tablet**: Optimized spacing, side-by-side buttons
- **Desktop**: Full hero experience with all animations

## 🔧 Dependencies

The landing page uses:
- **GSAP**: For canvas animations
- **Framer Motion**: For React animations
- **Tailwind CSS**: For styling
- **Next.js**: For routing and server-side rendering

## 🎯 Next Steps

1. **Add the Peeps Image**: Place `all-peeps.png` in `public/images/peeps/`
2. **Customize Content**: Update text, colors, and branding
3. **Test Animations**: Verify everything works smoothly
4. **Optimize Images**: Compress images for better performance
5. **Add More Sections**: Consider adding testimonials, featured products, etc.

## 🐛 Troubleshooting

### Crowd Canvas Not Showing
- Check if `all-peeps.png` exists in `public/images/peeps/`
- Verify the image path is correct
- Check browser console for errors
- The page will work without the image, but no animation will appear

### Animations Not Working
- Ensure GSAP is installed: `npm install gsap`
- Check browser console for errors
- Verify Framer Motion is installed

### Layout Issues
- Clear browser cache
- Restart the development server
- Check Tailwind CSS is properly configured

## 📝 Notes

- The landing page has its own header (different from shop pages)
- Cart context is available throughout the site
- All animations are optimized for performance
- The canvas animation is GPU-accelerated

Enjoy your new interactive landing page! 🎉

