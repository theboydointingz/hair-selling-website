'use client';

import Link from 'next/link';
import { useCart } from '@/contexts/CartContext';
import { Skiper58 } from './AnimatedNavigation';

export default function Header() {
  const { getTotalItems } = useCart();

  const navigationItems = [
    {
      name: "Home",
      href: "/",
      description: "[0]",
    },
    {
      name: "Shop",
      href: "/shop",
      description: "[1]",
    },
    {
      name: "Cart",
      href: "/cart",
      description: "[2]",
      badge: getTotalItems() > 0 ? getTotalItems() : undefined,
    },
  ];

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold text-black hover:text-gray-700">
            Hair Shop
          </Link>
          <nav className="flex items-center gap-6">
            <div className="hidden md:flex items-center">
              <Skiper58 navigationItems={navigationItems} orientation="horizontal" />
            </div>
            <Link
              href="/cart"
              className="relative md:hidden text-gray-700 hover:text-black font-medium transition-colors"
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
    </header>
  );
}

