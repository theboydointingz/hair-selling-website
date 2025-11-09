'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import useSWR from 'swr';
import { useCart } from '@/contexts/CartContext';
import { Product } from '@/types';

const fetcher = (url: string) => fetch(url).then((r) => r.json());

export default function ProductDetail() {
  const router = useRouter();
  const { slug } = router.query;
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);

  const { data: product, error, isLoading } = useSWR<Product>(
    slug ? `/api/products/${slug}` : null,
    fetcher
  );

  useEffect(() => {
    if (product?.images && product.images.length > 0) {
      setSelectedImage(0);
    }
  }, [product]);

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-center items-center h-64">
          <div className="text-lg text-gray-600">Loading product...</div>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-center items-center h-64">
          <div className="text-lg text-red-600">Product not found.</div>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    addItem(product, quantity);
    // Optional: Show a toast notification
    alert(`${quantity} x ${product.title} added to cart!`);
  };

  const mainImage = product.images?.[selectedImage] || product.images?.[0] || '/placeholder.png';
  const price = product.price?.toFixed(2) || '0.00';

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Image Gallery */}
        <div>
          <div className="relative w-full h-96 md:h-[500px] bg-gray-200 rounded-lg overflow-hidden mb-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={mainImage}
              alt={product.title}
              className="object-cover w-full h-full"
            />
          </div>
          {product.images && product.images.length > 1 && (
            <div className="grid grid-cols-4 gap-2">
              {product.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`relative w-full h-20 bg-gray-200 rounded overflow-hidden border-2 ${
                    selectedImage === index ? 'border-black' : 'border-transparent'
                  }`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={image}
                    alt={`${product.title} - Image ${index + 1}`}
                    className="object-cover w-full h-full"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Details */}
        <div>
          <h1 className="text-4xl font-bold mb-4">{product.title}</h1>
          <p className="text-3xl font-bold text-black mb-6">R{price}</p>
          
          <div className="mb-6">
            <p className="text-gray-700 leading-relaxed">{product.description}</p>
          </div>

          {product.variants && product.variants.length > 0 && (
            <div className="mb-6">
              <label className="block text-sm font-semibold mb-2">Variants</label>
              <select className="input-field">
                {product.variants.map((variant) => (
                  <option key={variant.id} value={variant.id}>
                    {variant.name} {variant.stock > 0 ? `(In Stock)` : `(Out of Stock)`}
                  </option>
                ))}
              </select>
            </div>
          )}

          <div className="mb-6">
            <label className="block text-sm font-semibold mb-2">Quantity</label>
            <div className="flex items-center gap-4">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="bg-gray-200 hover:bg-gray-300 w-10 h-10 rounded-lg font-semibold"
              >
                -
              </button>
              <span className="text-lg font-semibold w-12 text-center">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="bg-gray-200 hover:bg-gray-300 w-10 h-10 rounded-lg font-semibold"
              >
                +
              </button>
            </div>
          </div>

          <button onClick={handleAddToCart} className="btn-primary w-full mb-4">
            Add to Cart
          </button>

          {product.categories && product.categories.length > 0 && (
            <div className="mt-6">
              <p className="text-sm text-gray-600">
                Categories: {product.categories.join(', ')}
              </p>
            </div>
          )}

          {product.stock !== undefined && (
            <div className="mt-4">
              {product.stock > 0 ? (
                <p className="text-green-600 font-semibold">In Stock ({product.stock} available)</p>
              ) : (
                <p className="text-red-600 font-semibold">Out of Stock</p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

