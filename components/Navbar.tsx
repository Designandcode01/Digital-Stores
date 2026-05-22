// components/Navbar.tsx
'use client';

import { useAuth, UserButton } from '@clerk/nextjs';
import Link from 'next/link';
import { useCartStore } from '@/store/cartStore';

export default function Navbar() {
  const { isSignedIn } = useAuth();
  const { items } = useCartStore();
  const itemCount = items.reduce((total, item) => total + item.quantity, 0);

  return (
    <nav className="bg-white shadow-md">
      <div className="container mx-auto px-4 py-3">
        <div className="flex justify-between items-center">
          <Link href="/" className="text-xl font-bold text-blue-600">
            Digital Store
          </Link>
          
          <div className="flex items-center gap-6">
            <Link href="/products" className="text-blue-600 hover:text-blue-700">
              Products
            </Link>
            
            <Link href="/orders" className="text-blue-600 hover:text-blue-700">
              My Orders
            </Link>
            
            <Link href="/cart" className="relative text-blue-600 hover:text-blue-700">
              Cart
              {itemCount > 0 && (
                <span className="absolute -top-2 -right-3 bg-red-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {itemCount}
                </span>
              )}
            </Link>
            
            {isSignedIn ? (
              <UserButton afterSignOutUrl="/" />
            ) : (
              <Link 
                href="/sign-in" 
                className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
              >
                Sign In
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}