// app/cart/page.tsx
'use client';

import { useCartStore } from '@/store/cartStore';
import Image from 'next/image';
import Link from 'next/link';

export default function CartPage() {
  const { items, removeItem, updateQuantity, getTotalPrice } = useCartStore();
  
  // Safely get total price
  const totalPrice = getTotalPrice ? getTotalPrice() : 
    items.reduce((total, item) => total + (item?.price || 0) * (item?.quantity || 0), 0);
  
  if (!items || items.length === 0) {
    return (
      <div className="container mx-auto p-4 text-center">
        <h1 className="text-3xl font-bold mb-4">Your Cart</h1>
        <p className="text-gray-600 mb-4">Your cart is empty</p>
        <Link 
          href="/products" 
          className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }
  
  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-8">Your Cart</h1>
      
      <div className="grid lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          {items.map((item) => {
            // Skip rendering if item is invalid
            if (!item || !item.id) {
              console.error('Invalid cart item found:', item);
              return null;
            }
            
            return (
              <div key={item.id} className="flex gap-4 border rounded-lg p-4">
                {/* Product Image */}
                <div className="relative w-24 h-24 flex-shrink-0">
                  {item.image ? (
                    <Image
                      src={item.image}
                      alt={item.name || 'Product'}
                      fill
                      className="object-contain"
                      onError={(e) => {
                        // Handle image load error
                        (e.target as HTMLImageElement).style.display = 'none';
                      }}
                    />
                  ) : (
                    <div className="w-full h-full bg-gray-200 flex items-center justify-center">
                      <span className="text-gray-400 text-sm">No image</span>
                    </div>
                  )}
                </div>
                
                {/* Product Details */}
                <div className="flex-grow">
                  <h2 className="font-semibold text-lg">
                    {item.name || `Product #${item.id}`}
                  </h2>
                  <p className="text-gray-600">
                    ${(item.price || 0).toFixed(2)}
                  </p>
                  
                  <div className="flex items-center gap-4 mt-2">
                    {/* Quantity Selector */}
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => updateQuantity(item.id, (item.quantity || 1) - 1)}
                        className="px-2 py-1 border rounded hover:bg-gray-100"
                      >
                        -
                      </button>
                      <span className="w-8 text-center">{item.quantity || 1}</span>
                      <button
                        onClick={() => updateQuantity(item.id, (item.quantity || 1) + 1)}
                        className="px-2 py-1 border rounded hover:bg-gray-100"
                      >
                        +
                      </button>
                    </div>
                    
                    {/* Remove Button */}
                    <button
                      onClick={() => removeItem(item.id)}
                      className="text-red-600 hover:text-red-800"
                    >
                      Remove
                    </button>
                  </div>
                </div>
                
                {/* Item Total */}
                <div className="text-right">
                  <p className="font-semibold">
                    ${((item.price || 0) * (item.quantity || 1)).toFixed(2)}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
        
        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="border rounded-lg p-4 sticky top-4">
            <h2 className="text-xl font-bold mb-4">Order Summary</h2>
            
            <div className="space-y-2 mb-4">
              <div className="flex justify-between">
                <span>Subtotal:</span>
                <span>${totalPrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping:</span>
                <span>Free</span>
              </div>
              <div className="border-t pt-2 mt-2">
                <div className="flex justify-between font-bold">
                  <span>Total:</span>
                  <span>${totalPrice.toFixed(2)}</span>
                </div>
              </div>
            </div>
            
            {/* <button className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700">
              Proceed to Checkout
            </button> */}
            
            {/* // Update the button section in cart/page.tsx
// Replace the existing button with this: */}

<Link href="/checkout">
  <button className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700">
    Proceed to Checkout
  </button>
</Link>
            
            <Link 
              href="/products" 
              className="block text-center mt-4 text-blue-600 hover:underline"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}