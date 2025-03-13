import React, { useState } from 'react';
import Image from 'next/image';
import { StarIcon, EyeIcon, ShoppingCartIcon, CheckIcon } from '@heroicons/react/20/solid';
import { Product } from '@/types/product';

interface ProductCardProps {
  product: Product;
  onAddToCart: () => void;
}

export default function ProductCard({ product, onAddToCart }: ProductCardProps) {
  const [isAdded, setIsAdded] = useState(false);

  const handleAddToCart = () => {
    console.log('ProductCard - Add to cart clicked for product:', product);
    onAddToCart();
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  return (
    <div className="group relative">
      <div className="aspect-h-1 aspect-w-1 w-full overflow-hidden rounded-lg bg-gray-200 lg:aspect-none group-hover:opacity-75 lg:h-80">
        <Image
          src={product.image}
          alt={product.name}
          width={500}
          height={500}
          className="h-full w-full object-cover object-center lg:h-full lg:w-full transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute inset-0 flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <button className="bg-white text-gray-900 px-4 py-2 rounded-md text-sm font-medium flex items-center gap-2 hover:bg-gray-100 transition-colors duration-200">
            <EyeIcon className="h-5 w-5" />
            Quick View
          </button>
          <button 
            onClick={handleAddToCart}
            className={`bg-gray-800 text-white px-4 py-2 rounded-md text-sm font-medium flex items-center gap-2 hover:bg-gray-700 transition-colors duration-200 ${
              isAdded ? 'bg-green-600 hover:bg-green-700' : ''
            }`}
          >
            {isAdded ? (
              <>
                <CheckIcon className="h-5 w-5" />
                Added!
              </>
            ) : (
              <>
                <ShoppingCartIcon className="h-5 w-5" />
                Add to Cart
              </>
            )}
          </button>
        </div>
      </div>
      <div className="mt-4 flex justify-between">
        <div>
          <h3 className="text-sm text-gray-700">
            <span className="hover:text-gray-900 transition-colors duration-200">
              {product.name}
            </span>
          </h3>
          <p className="mt-1 text-sm text-gray-500 capitalize">{product.category}</p>
        </div>
        <p className="text-sm font-medium text-gray-900">${product.price.toFixed(2)}</p>
      </div>
      <div className="mt-2 flex items-center">
        <div className="flex items-center">
          {[0, 0, 0, 0, 0].map((rating, index) => (
            <StarIcon
              key={index}
              className={`h-5 w-5 flex-shrink-0 ${
                index < Math.floor(product.rating)
                  ? 'text-yellow-400'
                  : 'text-gray-200'
              }`}
              aria-hidden="true"
            />
          ))}
        </div>
        <p className="ml-2 text-sm text-gray-500">{product.reviews} reviews</p>
      </div>
    </div>
  );
} 