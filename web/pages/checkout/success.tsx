'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/router';
import Link from 'next/link';
import { useCart } from '@/contexts/CartContext';

export default function CheckoutSuccess() {
  const router = useRouter();
  const { clearCart } = useCart();
  const { payment_id, payment_status } = router.query;

  useEffect(() => {
    // Clear cart on successful payment
    if (payment_status === 'COMPLETE') {
      clearCart();
    }
  }, [payment_status, clearCart]);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-2xl mx-auto text-center">
        {payment_status === 'COMPLETE' ? (
          <>
            <div className="mb-6">
              <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg
                  className="w-8 h-8 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>
              <h1 className="text-4xl font-bold mb-4">Payment Successful!</h1>
              <p className="text-lg text-gray-600 mb-2">
                Thank you for your order. Your payment has been processed successfully.
              </p>
              {payment_id && (
                <p className="text-sm text-gray-500">Payment ID: {payment_id}</p>
              )}
            </div>
            <div className="space-y-4">
              <p className="text-gray-700">
                You will receive a confirmation email shortly with your order details.
              </p>
              <div className="flex gap-4 justify-center">
                <Link href="/" className="btn-primary">
                  Continue Shopping
                </Link>
              </div>
            </div>
          </>
        ) : (
          <>
            <div className="mb-6">
              <div className="w-16 h-16 bg-yellow-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg
                  className="w-8 h-8 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                  />
                </svg>
              </div>
              <h1 className="text-4xl font-bold mb-4">Payment Pending</h1>
              <p className="text-lg text-gray-600 mb-2">
                Your payment is being processed. Please check your email for updates.
              </p>
            </div>
            <Link href="/" className="btn-primary">
              Return to Home
            </Link>
          </>
        )}
      </div>
    </div>
  );
}

