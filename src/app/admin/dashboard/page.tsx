'use client';

import React, { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import { Product } from '@/types/product';
import { products as initialProducts } from '@/data/products';
import Image from 'next/image';
import Link from 'next/link';
import { 
  PencilSquareIcon, 
  ShoppingBagIcon, 
  UserGroupIcon, 
  DocumentTextIcon,
  Cog6ToothIcon
} from '@heroicons/react/24/outline';

export default function AdminDashboard() {
  const { user, logout, isOwner } = useAuth();
  const router = useRouter();
  const [products, setProducts] = useState<Product[]>([]);
  const [isAddingProduct, setIsAddingProduct] = useState(false);
  const [newProduct, setNewProduct] = useState<Partial<Product>>({
    name: '',
    price: 0,
    description: '',
    category: 'men',
    image: '',
    rating: 0,
    reviews: 0,
  });
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string>('');

  useEffect(() => {
    // Load products from localStorage on mount
    const savedProducts = localStorage.getItem('products');
    if (savedProducts) {
      setProducts(JSON.parse(savedProducts));
    } else {
      // If no products in localStorage, initialize with initial products
      setProducts(initialProducts);
      localStorage.setItem('products', JSON.stringify(initialProducts));
    }
  }, []);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
        setNewProduct(prev => ({ ...prev, image: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();
    const product: Product = {
      ...newProduct,
      id: `product-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    } as Product;
    
    const updatedProducts = [...products, product];
    setProducts(updatedProducts);
    localStorage.setItem('products', JSON.stringify(updatedProducts));
    
    setIsAddingProduct(false);
    setNewProduct({
      name: '',
      price: 0,
      description: '',
      category: 'men',
      image: '',
      rating: 0,
      reviews: 0,
    });
    setImageFile(null);
    setImagePreview('');
  };

  const handleDeleteProduct = (id: string) => {
    const updatedProducts = products.filter(product => product.id !== id);
    setProducts(updatedProducts);
    localStorage.setItem('products', JSON.stringify(updatedProducts));
  };

  if (!user || user.role !== 'admin') {
    router.push('/login');
    return null;
  }

  if (!isOwner) {
    return <div>Access denied</div>;
  }

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Content Management */}
        <Link
          href="/admin/content"
          className="block p-6 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow"
        >
          <div className="flex items-center space-x-4">
            <PencilSquareIcon className="h-8 w-8 text-gray-600" />
            <div>
              <h3 className="text-xl font-semibold text-gray-900">Content Management</h3>
              <p className="text-gray-600">Edit website content, pages, and sections</p>
            </div>
          </div>
        </Link>

        {/* Products Management */}
        <Link
          href="/admin/products"
          className="block p-6 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow"
        >
          <div className="flex items-center space-x-4">
            <ShoppingBagIcon className="h-8 w-8 text-gray-600" />
            <div>
              <h3 className="text-xl font-semibold text-gray-900">Products</h3>
              <p className="text-gray-600">Manage your product inventory</p>
            </div>
          </div>
        </Link>

        {/* Orders Management */}
        <Link
          href="/admin/orders"
          className="block p-6 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow"
        >
          <div className="flex items-center space-x-4">
            <DocumentTextIcon className="h-8 w-8 text-gray-600" />
            <div>
              <h3 className="text-xl font-semibold text-gray-900">Orders</h3>
              <p className="text-gray-600">View and manage customer orders</p>
            </div>
          </div>
        </Link>

        {/* Customer Management */}
        <Link
          href="/admin/customers"
          className="block p-6 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow"
        >
          <div className="flex items-center space-x-4">
            <UserGroupIcon className="h-8 w-8 text-gray-600" />
            <div>
              <h3 className="text-xl font-semibold text-gray-900">Customers</h3>
              <p className="text-gray-600">Manage customer accounts and data</p>
            </div>
          </div>
        </Link>

        {/* Settings */}
        <Link
          href="/admin/settings"
          className="block p-6 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow"
        >
          <div className="flex items-center space-x-4">
            <Cog6ToothIcon className="h-8 w-8 text-gray-600" />
            <div>
              <h3 className="text-xl font-semibold text-gray-900">Settings</h3>
              <p className="text-gray-600">Configure website settings and preferences</p>
            </div>
          </div>
        </Link>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-sm">
          <h3 className="text-lg font-semibold text-gray-900">Total Products</h3>
          <p className="text-3xl font-bold text-gray-800 mt-2">{products.length}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm">
          <h3 className="text-lg font-semibold text-gray-900">Total Orders</h3>
          <p className="text-3xl font-bold text-gray-800 mt-2">0</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm">
          <h3 className="text-lg font-semibold text-gray-900">Total Customers</h3>
          <p className="text-3xl font-bold text-gray-800 mt-2">0</p>
        </div>
      </div>
    </div>
  );
} 