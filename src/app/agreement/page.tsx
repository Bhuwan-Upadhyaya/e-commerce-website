'use client';

import React from 'react';
import Navbar from '@/components/Navbar';

export default function AgreementPage() {
  return (
    <div>
      <Navbar />
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="bg-white shadow-sm rounded-lg p-6">
            <h1 className="text-3xl font-bold text-gray-900 mb-8">Terms and Conditions Agreement</h1>
            
            <div className="space-y-6">
              <section>
                <h2 className="text-xl font-semibold text-gray-900 mb-4">1. Purchase Agreement</h2>
                <p className="text-gray-600">By making a purchase, you agree to the following terms:</p>
                <ul className="mt-2 list-disc list-inside text-gray-600">
                  <li>All sales are final - no refunds or exchanges</li>
                  <li>Products are sold as-is</li>
                  <li>Prices are subject to change without notice</li>
                  <li>We reserve the right to refuse service to anyone</li>
                </ul>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-gray-900 mb-4">2. Delivery Terms</h2>
                <p className="text-gray-600">Regarding product delivery:</p>
                <ul className="mt-2 list-disc list-inside text-gray-600">
                  <li>Delivery times are estimates and not guaranteed</li>
                  <li>We are not responsible for delivery delays</li>
                  <li>Shipping costs are non-refundable</li>
                  <li>Risk of loss passes to you upon delivery</li>
                </ul>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-gray-900 mb-4">3. Product Quality</h2>
                <p className="text-gray-600">Regarding product quality:</p>
                <ul className="mt-2 list-disc list-inside text-gray-600">
                  <li>Products are quality checked before shipping</li>
                  <li>Minor variations in color and size may occur</li>
                  <li>Product images may vary from actual items</li>
                  <li>We are not responsible for product wear and tear</li>
                </ul>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-gray-900 mb-4">4. Limitation of Liability</h2>
                <p className="text-gray-600">Our liability is limited as follows:</p>
                <ul className="mt-2 list-disc list-inside text-gray-600">
                  <li>We are not liable for indirect or consequential damages</li>
                  <li>Our liability is limited to the purchase price</li>
                  <li>We are not responsible for third-party actions</li>
                  <li>Force majeure events are beyond our control</li>
                </ul>
              </section>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 