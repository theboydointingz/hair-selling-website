# Hair Selling Website - Site Preview

## 🎨 Visual Overview

### Homepage (`/`)
- **Header**: 
  - "Hair Shop" logo (left side)
  - Animated navigation menu (desktop): Home, Cart (with item count badge)
  - Mobile-friendly cart link
  - Sticky header that stays at top when scrolling

- **Main Content**:
  - Page title: "Our Wigs & Hair"
  - Responsive product grid:
    - 1 column on mobile
    - 2 columns on tablets
    - 3 columns on desktop
    - 4 columns on large screens
  - Each product card shows:
    - Product image (600x600 placeholder)
    - Product title
    - Product description (2 lines, truncated)
    - Price in Rands (R format)
    - "In Stock" indicator (green text)
  - Loading state: "Loading products..." message
  - Empty state: "No products available at the moment."

### Product Detail Page (`/products/[slug]`)
- **Layout**: Two-column layout (stacked on mobile)
  - Left side: Large product image (500px height on desktop)
  - Right side: Product information
  
- **Image Gallery**:
  - Main large image display
  - Thumbnail grid below (4 columns) if multiple images
  - Selected image highlighted with black border

- **Product Information**:
  - Large product title (4xl font)
  - Price (3xl font, bold)
  - Full product description
  - Variant selector dropdown (if variants exist)
  - Quantity selector with +/- buttons
  - "Add to Cart" button (full width, black background)
  - Categories listed at bottom
  - Stock status indicator

### Shopping Cart Page (`/cart`)
- **Layout**: Two-column layout (stacked on mobile)
  - Left side: Cart items list
  - Right side: Order summary (sticky on desktop)

- **Cart Items**:
  - Each item shows:
    - Thumbnail image (96x96px)
    - Product title (clickable link)
    - Variant name (if applicable)
    - Quantity controls (+/- buttons)
    - Item total price
    - Remove button
  - Items separated by border lines

- **Order Summary**:
  - Subtotal
  - Shipping note
  - Total (large, bold)
  - "Proceed to Checkout" button
  - "Clear Cart" button

- **Empty Cart State**:
  - Centered message: "Your cart is empty."
  - "Continue Shopping" button

### Checkout Page (`/checkout`)
- **Layout**: Two-column layout (stacked on mobile)
  - Left side: Customer information form
  - Right side: Order summary (sticky)

- **Customer Form**:
  - First Name & Last Name (side by side)
  - Email
  - Phone Number
  - Address
  - City, Postal Code, Country (3 columns)
  - Country dropdown (South Africa, Zimbabwe, Botswana, Namibia)
  - "Proceed to Payment" button

- **Order Summary**:
  - List of items with quantities
  - Total price
  - Same as cart page

### Payment Success Page (`/checkout/success`)
- **Success State**:
  - Green checkmark icon (circle)
  - "Payment Successful!" heading
  - Thank you message
  - Payment ID display (if available)
  - "Continue Shopping" button

- **Pending State**:
  - Yellow warning icon
  - "Payment Pending" heading
  - Message about checking email
  - "Return to Home" button

### Payment Cancel Page (`/checkout/cancel`)
- Red X icon (circle)
- "Payment Cancelled" heading
- Cancellation message
- "Return to Cart" button
- "Continue Shopping" button

## 🎨 Design System

### Colors
- **Primary**: Black (#000000) for buttons and accents
- **Background**: Light gray (#F9FAFB)
- **Text**: Dark gray (#111827)
- **Borders**: Light gray (#E5E7EB)
- **Success**: Green (#10B981)
- **Error**: Red (#EF4444)
- **Warning**: Yellow (#F59E0B)

### Typography
- **Headings**: Bold, large sizes (2xl, 3xl, 4xl)
- **Body**: Regular weight, readable sizes
- **Font**: System fonts (Inter, system-ui, sans-serif)

### Components
- **Buttons**: 
  - Primary: Black background, white text, rounded corners
  - Secondary: Gray background, rounded corners
  - Hover effects with color transitions

- **Cards**: 
  - White background
  - Shadow for depth
  - Hover effect with increased shadow
  - Rounded corners

- **Inputs**: 
  - Border styling
  - Focus ring (black)
  - Rounded corners
  - Full width in forms

## 📱 Responsive Design

### Mobile (< 768px)
- Single column layouts
- Stacked navigation
- Full-width buttons
- Simplified cart display

### Tablet (768px - 1024px)
- 2-column product grid
- 2-column layout for product details
- Horizontal navigation visible

### Desktop (> 1024px)
- 3-4 column product grid
- Full 2-column layouts
- Sticky sidebar for cart/checkout
- Maximum container width with centered content

## 🛒 User Flow

1. **Browse Products**: Homepage → View all products in grid
2. **View Product**: Click product card → Product detail page
3. **Add to Cart**: Click "Add to Cart" → Item added, cart count updates
4. **View Cart**: Click cart icon → Cart page with all items
5. **Checkout**: Click "Proceed to Checkout" → Checkout form
6. **Payment**: Fill form → Redirect to PayFast → Complete payment
7. **Success**: Return to success page → Cart cleared

## 🔧 Current Features

✅ Product catalog with 10 sample products
✅ Product detail pages
✅ Shopping cart functionality
✅ Cart persistence (localStorage)
✅ Checkout flow
✅ PayFast payment integration
✅ Responsive design
✅ Loading and error states
✅ Empty states
✅ Animated navigation (desktop)

## 📝 Sample Products Included

1. Natural Body Wave Wig - 18 inch (R899.00)
2. Straight Lace Front Wig - 16 inch (R749.00)
3. Curly Human Hair Wig - 20 inch (R1099.00)
4. Bob Cut Wig - 12 inch (R599.00)
5. Long Wavy Extension - 24 inch (R1299.00)
6. Ombre Wig - 22 inch (R849.00)
7. Short Pixie Wig - 8 inch (R499.00)
8. Braided Wig - 18 inch (R999.00)
9. Straight Hair Extension Set - 20 inch (R1199.00)
10. Natural Wave Full Lace Wig - 16 inch (R1499.00)

## 🚀 Access the Site

The development server should be running at:
**http://localhost:3000**

Open this URL in your browser to see the live preview!

