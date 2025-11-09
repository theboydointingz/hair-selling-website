'use client';

import { useState } from 'react';
import useSWR from 'swr';
import ProductCard from '@/components/ProductCard';
import { Product } from '@/types';
import { productCategories } from '@/lib/products-data';

const fetcher = (url: string) => fetch(url).then((r) => r.json());

const categorySections = [
  {
    id: 'real-hair',
    title: 'Real Hair',
    subtitle: '100% Human Hair Products',
    description: 'Premium quality human hair wigs, extensions, and bundles. Made with real hair for the most natural look and feel.',
    categories: ['real-hair']
  },
  {
    id: 'synthetic-hair',
    title: 'Synthetic Hair',
    subtitle: 'High-Quality Synthetic Options',
    description: 'Beautiful synthetic wigs and extensions. Affordable, low-maintenance options in a variety of styles and colors.',
    categories: ['synthetic-hair']
  },
  {
    id: 'hair-care',
    title: 'Hair Care & Maintenance',
    subtitle: 'Keep Your Hair Looking Great',
    description: 'Essential products to maintain, style, and care for your wigs and extensions. Shampoos, conditioners, tools, and accessories.',
    categories: ['hair-care']
  }
];

export default function Shop() {
  const { data: products, error, isLoading } = useSWR<Product[]>('/api/products', fetcher);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-center items-center h-64">
          <div className="text-lg text-gray-600">Loading products...</div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-center items-center h-64">
          <div className="text-lg text-red-600">Error loading products. Please try again later.</div>
        </div>
      </div>
    );
  }

  const getProductsByCategory = (categoryIds: string[]) => {
    if (!products) return [];
    return products.filter((product) =>
      categoryIds.some((catId) => product.categories?.includes(catId))
    );
  };

  const allProducts = products || [];

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-12 text-center">
        <h1 className="text-5xl font-bold mb-4">Shop Our Collection</h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Discover premium wigs, extensions, and hair care products
        </p>
      </div>

      {/* Category Filter */}
      <div className="mb-8 flex flex-wrap justify-center gap-4">
        <button
          onClick={() => setSelectedCategory(null)}
          className={`px-6 py-3 rounded-lg font-semibold transition-all ${
            selectedCategory === null
              ? 'bg-black text-white'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          All Products
        </button>
        {categorySections.map((section) => (
          <button
            key={section.id}
            onClick={() => setSelectedCategory(section.id)}
            className={`px-6 py-3 rounded-lg font-semibold transition-all ${
              selectedCategory === section.id
                ? 'bg-black text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {section.title}
          </button>
        ))}
      </div>

      {/* Show All Products or Filtered View */}
      {selectedCategory === null ? (
        // Show categorized sections
        <div className="space-y-16">
          {categorySections.map((section) => {
            const sectionProducts = getProductsByCategory(section.categories);
            if (sectionProducts.length === 0) return null;

            return (
              <div key={section.id} id={section.id} className="scroll-mt-8">
                <div className="mb-8">
                  <div className="flex items-center gap-3 mb-2">
                    <h2 className="text-3xl font-bold">{section.title}</h2>
                    <span className="text-2xl">
                      {productCategories[section.id as keyof typeof productCategories]?.icon}
                    </span>
                  </div>
                  <p className="text-gray-600 text-lg mb-1">{section.subtitle}</p>
                  <p className="text-gray-500">{section.description}</p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {sectionProducts.map((product) => (
                    <ProductCard key={product._id} product={product} />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        // Show filtered products
        <div>
          {(() => {
            const section = categorySections.find((s) => s.id === selectedCategory);
            if (!section) return null;
            const filteredProducts = getProductsByCategory(section.categories);

            return (
              <div>
                <div className="mb-8">
                  <div className="flex items-center gap-3 mb-2">
                    <h2 className="text-3xl font-bold">{section.title}</h2>
                    <span className="text-2xl">
                      {productCategories[section.id as keyof typeof productCategories]?.icon}
                    </span>
                  </div>
                  <p className="text-gray-600 text-lg mb-1">{section.subtitle}</p>
                  <p className="text-gray-500">{section.description}</p>
                  <p className="text-sm text-gray-400 mt-2">
                    Showing {filteredProducts.length} product{filteredProducts.length !== 1 ? 's' : ''}
                  </p>
                </div>
                {filteredProducts.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {filteredProducts.map((product) => (
                      <ProductCard key={product._id} product={product} />
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <p className="text-lg text-gray-600">No products found in this category.</p>
                  </div>
                )}
              </div>
            );
          })()}
        </div>
      )}

      {/* Empty State */}
      {allProducts.length === 0 && (
        <div className="text-center py-12">
          <p className="text-lg text-gray-600">No products available at the moment.</p>
        </div>
      )}
    </div>
  );
}
