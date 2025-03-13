import React from 'react';
import Image from 'next/image';
import { products } from '@/data/products';

export default function HeroSection() {
  const featuredProduct = products[0]; // Using the first product as featured

  return (
    <div className="relative bg-white">
      <div className="mx-auto max-w-7xl">
        <div className="relative z-10 pt-14 lg:w-full lg:max-w-2xl">
          <div className="relative px-6 py-32 sm:py-40 lg:px-8 lg:py-56">
            <div className="mx-auto max-w-2xl lg:mx-0 lg:max-w-xl">
              <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl">
                Quality Products Delivering at Your Door
              </h1>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Premium fashion items delivered right to your doorstep. Experience luxury shopping from the comfort of your home.
              </p>
              <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-600 font-medium">Our Policy:</p>
                <ul className="mt-2 text-sm text-gray-600">
                  <li className="flex items-center">
                    <span className="text-red-500 mr-2">•</span>
                    No Refunds
                  </li>
                  <li className="flex items-center">
                    <span className="text-red-500 mr-2">•</span>
                    No Exchanges
                  </li>
                </ul>
              </div>
              <div className="mt-10 flex items-center gap-x-6">
                <a
                  href="#"
                  className="rounded-md bg-gray-800 px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-gray-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-600"
                >
                  Shop Now
                </a>
                <a href="#" className="text-sm font-semibold leading-6 text-gray-900">
                  View Collection <span aria-hidden="true">→</span>
                </a>
              </div>
            </div>
            <div className="absolute inset-x-0 bottom-0 -z-10 h-full w-full bg-white [mask-image:linear-gradient(to_top,white,transparent)] lg:absolute lg:inset-y-0 lg:right-0 lg:w-1/2">
              <Image
                className="absolute inset-0 h-full w-full object-cover"
                src={featuredProduct.image}
                alt={featuredProduct.name}
                width={1000}
                height={1000}
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 