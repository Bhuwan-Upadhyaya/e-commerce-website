'use client';

import React from 'react';

export default function PolicyPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="bg-white shadow-sm rounded-lg p-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-8">Our Policies</h1>
          
          <div className="space-y-6">
            <section>
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Return & Refund Policy</h2>
              <p className="text-gray-600">We have a strict no-refund and no-exchange policy. All sales are final.</p>
              <ul className="mt-2 list-disc list-inside text-gray-600">
                <li>No refunds will be issued for any reason</li>
                <li>No exchanges or replacements</li>
                <li>All purchases are final</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Shipping Policy</h2>
              <p className="text-gray-600">We deliver quality products directly to your doorstep.</p>
              <ul className="mt-2 list-disc list-inside text-gray-600">
                <li>Free shipping on all orders</li>
                <li>Delivery within 3-5 business days</li>
                <li>Tracking information provided for all orders</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Quality Assurance</h2>
              <p className="text-gray-600">We ensure the highest quality of all our products.</p>
              <ul className="mt-2 list-disc list-inside text-gray-600">
                <li>All products are quality checked before shipping</li>
                <li>Authentic products only</li>
                <li>Premium materials and craftsmanship</li>
              </ul>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
} 