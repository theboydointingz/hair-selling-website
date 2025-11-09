import Link from 'next/link';

export default function CheckoutCancel() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-2xl mx-auto text-center">
        <div className="mb-6">
          <div className="w-16 h-16 bg-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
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
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </div>
          <h1 className="text-4xl font-bold mb-4">Payment Cancelled</h1>
          <p className="text-lg text-gray-600 mb-2">
            Your payment has been cancelled. No charges have been made.
          </p>
        </div>
        <div className="space-y-4">
          <p className="text-gray-700">
            If you encountered any issues during checkout, please try again or contact our support
            team.
          </p>
          <div className="flex gap-4 justify-center">
            <Link href="/cart" className="btn-primary">
              Return to Cart
            </Link>
            <Link href="/" className="btn-secondary">
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

