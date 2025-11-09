'use client';

import Link from 'next/link';
import { useCart } from '@/contexts/CartContext';
import { useRouter } from 'next/router';

export default function Cart() {
  const { items, updateQuantity, removeItem, getTotalPrice, clearCart } = useCart();
  const router = useRouter();

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-8">Shopping Cart</h1>
        <div className="text-center py-12">
          <p className="text-lg text-gray-600 mb-4">Your cart is empty.</p>
          <Link href="/" className="btn-primary inline-block">
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  const handleCheckout = () => {
    router.push('/checkout');
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">Shopping Cart</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow-md p-6">
            {items.map((item) => {
              const image = item.product.images?.[0] || '/placeholder.png';
              const price = (item.variant?.price || item.product.price) * item.quantity;

              return (
                <div key={`${item.product._id}-${item.variant?.id || 'default'}`} className="border-b border-gray-200 pb-6 mb-6 last:border-0 last:mb-0">
                  <div className="flex gap-4">
                    <Link href={`/products/${item.product.slug || item.product._id}`}>
                      <div className="relative w-24 h-24 bg-gray-200 rounded overflow-hidden flex-shrink-0">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={image}
                          alt={item.product.title}
                          className="object-cover w-full h-full"
                        />
                      </div>
                    </Link>
                    <div className="flex-grow">
                      <Link href={`/products/${item.product.slug || item.product._id}`}>
                        <h3 className="font-semibold text-lg mb-1 hover:text-gray-600">
                          {item.product.title}
                        </h3>
                      </Link>
                      {item.variant && (
                        <p className="text-sm text-gray-600 mb-2">Variant: {item.variant.name}</p>
                      )}
                      <div className="flex items-center justify-between mt-4">
                        <div className="flex items-center gap-4">
                          <button
                            onClick={() => updateQuantity(item.product._id, item.quantity - 1, item.variant?.id)}
                            className="bg-gray-200 hover:bg-gray-300 w-8 h-8 rounded font-semibold"
                          >
                            -
                          </button>
                          <span className="font-semibold w-8 text-center">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.product._id, item.quantity + 1, item.variant?.id)}
                            className="bg-gray-200 hover:bg-gray-300 w-8 h-8 rounded font-semibold"
                          >
                            +
                          </button>
                        </div>
                        <div className="flex items-center gap-4">
                          <p className="font-bold text-lg">R{price.toFixed(2)}</p>
                          <button
                            onClick={() => removeItem(item.product._id, item.variant?.id)}
                            className="text-red-600 hover:text-red-800 font-semibold"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-md p-6 sticky top-24">
            <h2 className="text-2xl font-bold mb-4">Order Summary</h2>
            <div className="border-b border-gray-200 pb-4 mb-4">
              <div className="flex justify-between mb-2">
                <span className="text-gray-600">Subtotal</span>
                <span className="font-semibold">R{getTotalPrice().toFixed(2)}</span>
              </div>
              <div className="flex justify-between mb-2">
                <span className="text-gray-600">Shipping</span>
                <span className="font-semibold">Calculated at checkout</span>
              </div>
            </div>
            <div className="flex justify-between text-xl font-bold mb-6">
              <span>Total</span>
              <span>R{getTotalPrice().toFixed(2)}</span>
            </div>
            <button onClick={handleCheckout} className="btn-primary w-full mb-4">
              Proceed to Checkout
            </button>
            <button onClick={clearCart} className="btn-secondary w-full">
              Clear Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

