'use client';

import Link from 'next/link';
import { Product } from '@/types';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const mainImage = product.images?.[0] || '/placeholder.png';
  const price = product.price?.toFixed(2) || '0.00';

  return (
    <Link href={`/products/${product.slug || product._id}`}>
      <div className="card h-full flex flex-col cursor-pointer">
        <div className="relative w-full h-64 bg-gray-200">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={mainImage}
            alt={product.title}
            className="object-cover w-full h-full"
          />
        </div>
        <div className="p-4 flex flex-col flex-grow">
          <h3 className="font-semibold text-lg mb-2 line-clamp-2">{product.title}</h3>
          <p className="text-gray-600 text-sm mb-4 line-clamp-2 flex-grow">
            {product.description}
          </p>
          <div className="mt-auto">
            <p className="text-2xl font-bold text-black">R{price}</p>
            {product.stock !== undefined && product.stock > 0 && (
              <p className="text-sm text-green-600 mt-1">In Stock</p>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}

