'use client';

import { useRouter } from 'next/router';
import Header from './Header';
import { CartProvider } from '@/contexts/CartContext';

export default function Layout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const isHomePage = router.pathname === '/';

  return (
    <CartProvider>
      <div className="min-h-screen flex flex-col">
        {!isHomePage && <Header />}
        <main className="flex-grow">{children}</main>
        {!isHomePage && (
          <footer className="bg-gray-900 text-white py-8 mt-12">
            <div className="container mx-auto px-4 text-center">
              <p>&copy; 2025 Hair Shop. All rights reserved.</p>
            </div>
          </footer>
        )}
      </div>
    </CartProvider>
  );
}

