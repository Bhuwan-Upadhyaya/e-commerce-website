import React, { useEffect } from 'react';
import { ShoppingCartIcon } from '@heroicons/react/24/outline';
import { useCart } from '@/context/CartContext';
import Link from 'next/link';

export default function CartIcon() {
  const { totalItems, items } = useCart();

  useEffect(() => {
    console.log('CartIcon - Current items:', items);
    console.log('CartIcon - Total items:', totalItems);
  }, [items, totalItems]);

  return (
    <Link href="/cart" className="relative">
      <ShoppingCartIcon className="h-6 w-6 text-gray-600 hover:text-gray-900" />
      {totalItems > 0 && (
        <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
          {totalItems}
        </span>
      )}
    </Link>
  );
} 