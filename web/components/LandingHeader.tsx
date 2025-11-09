'use client';

import Link from 'next/link';
import { useCart } from '@/contexts/CartContext';
import { motion } from 'framer-motion';

export default function LandingHeader() {
  const { getTotalItems } = useCart();

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200/50"
    >
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold text-black hover:text-gray-700 transition-colors">
            Hair Shop
          </Link>
          <nav className="flex items-center gap-6">
            <Link
              href="/shop"
              className="text-gray-700 hover:text-black font-medium transition-colors"
            >
              Shop
            </Link>
            <Link
              href="/cart"
              className="relative text-gray-700 hover:text-black font-medium transition-colors"
            >
              Cart
              {getTotalItems() > 0 && (
                <span className="absolute -top-2 -right-2 bg-black text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {getTotalItems()}
                </span>
              )}
            </Link>
          </nav>
        </div>
      </div>
    </motion.header>
  );
}

