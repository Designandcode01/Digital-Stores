// components/Navigation.tsx
'use client';

import Link from 'next/link';
import { ShoppingCart, User, Home, Package } from 'lucide-react';
import { useCartStore } from '@/store/cartStore';
import { useState } from 'react';

export default function Navigation() {
  const totalItems = useCartStore((state) => state.getTotalItems());
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <nav className="bg-linear-to-r from-blue-600 to-purple-600 text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 text-xl font-bold">
            <Package className="h-6 w-6" />
            <span>DigitalEStore.pk</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            <Link href="/" className="flex items-center space-x-1 hover:text-blue-200 transition">
              <Home className="h-4 w-4" />
              <span>Home</span>
            </Link>
            
            <Link href="/products" className="flex items-center space-x-1 text-gray-600 hover:text-blue-200 transition">
              <Package className="h-4 w-4" />
              <span>Products</span>
            </Link>

            <Link href="/cart" className="flex items-center space-x-1 text-gray-600 hover:text-blue-200 transition relative">
              <ShoppingCart className="h-5 w-5" />
              <span>Cart</span>
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-4 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </Link>

            {user ? (
              <div className="flex items-center space-x-4">
                <span className="text-sm">{user.name}</span>
                <button
                  onClick={logout}
                  className="bg-red-500 px-3 py-1 rounded hover:bg-red-600 transition"
                >
                  Logout
                </button>
              </div>
            ) : (
              <Link href="/login" className="flex items-center space-x-1 bg-white text-blue-600 px-4 py-2 rounded-lg hover:bg-blue-50 transition">
                <User className="h-4 w-4" />
                <span>Login</span>
              </Link>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 rounded-md hover:bg-blue-700"
          >
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-4 space-y-2">
            <Link href="/" className="block px-3 py-2 hover:bg-blue-700 rounded">Home</Link>
            <Link href="/products" className="block px-3 py-2 hover:bg-blue-700 rounded">Products</Link>
            <Link href="/cart" className="block px-3 py-2 hover:bg-blue-700 rounded">Cart ({totalItems})</Link>
            {user ? (
              <>
                <div className="px-3 py-2">{user.name}</div>
                <button onClick={logout} className="w-full text-left px-3 py-2 bg-red-500 rounded">Logout</button>
              </>
            ) : (
              <Link href="/login" className="block px-3 py-2 bg-white text-blue-600 rounded">Login</Link>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}