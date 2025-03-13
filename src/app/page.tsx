'use client';

import { useState, useEffect } from 'react';
import { products as initialProducts } from '@/data/products';
import ProductCard from '@/components/ProductCard';
import HeroSection from '@/components/HeroSection';
import { useCart } from '@/context/CartContext';
import { Product } from '@/types/product';

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'men' | 'women' | 'kids' | 'daily'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [products, setProducts] = useState<Product[]>([]);
  const { addToCart } = useCart();

  useEffect(() => {
    // Load products from localStorage on mount
    const savedProducts = localStorage.getItem('products');
    if (savedProducts) {
      const parsedProducts = JSON.parse(savedProducts);
      // Only generate new IDs for products that have duplicates
      const productsWithUniqueIds = parsedProducts.map((product: Product, index: number) => {
        const isDuplicate = parsedProducts.findIndex((p: Product) => p.id === product.id) !== index;
        if (isDuplicate) {
          return {
            ...product,
            id: `product-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
          };
        }
        return product;
      });
      setProducts(productsWithUniqueIds);
      // Update localStorage with unique IDs
      localStorage.setItem('products', JSON.stringify(productsWithUniqueIds));
    } else {
      // If no products in localStorage, initialize with initial products
      // Keep the original IDs from initialProducts
      setProducts(initialProducts);
      localStorage.setItem('products', JSON.stringify(initialProducts));
    }
  }, []);

  const handleAddToCart = (product: Product) => {
    console.log('Main page - Adding product to cart:', product);
    addToCart(product);
  };

  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div>
      <HeroSection />
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
            <div className="flex space-x-2">
              <button
                onClick={() => setSelectedCategory('all')}
                className={`px-4 py-2 rounded-md text-sm font-medium ${
                  selectedCategory === 'all'
                    ? 'bg-gray-800 text-white'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                All
              </button>
              <button
                onClick={() => setSelectedCategory('men')}
                className={`px-4 py-2 rounded-md text-sm font-medium ${
                  selectedCategory === 'men'
                    ? 'bg-gray-800 text-white'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                Men
              </button>
              <button
                onClick={() => setSelectedCategory('women')}
                className={`px-4 py-2 rounded-md text-sm font-medium ${
                  selectedCategory === 'women'
                    ? 'bg-gray-800 text-white'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                Women
              </button>
              <button
                onClick={() => setSelectedCategory('kids')}
                className={`px-4 py-2 rounded-md text-sm font-medium ${
                  selectedCategory === 'kids'
                    ? 'bg-gray-800 text-white'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                Kids
              </button>
              <button
                onClick={() => setSelectedCategory('daily')}
                className={`px-4 py-2 rounded-md text-sm font-medium ${
                  selectedCategory === 'daily'
                    ? 'bg-gray-800 text-white'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                Daily Products
              </button>
            </div>
            <div className="w-full sm:w-64">
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-800"
              />
            </div>
          </div>

          <div className="mt-6 space-y-12 lg:grid lg:grid-cols-3 lg:gap-x-6 lg:space-y-0">
            {filteredProducts.map((product) => (
              <ProductCard 
                key={product.id} 
                product={product} 
                onAddToCart={() => handleAddToCart(product)} 
              />
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
