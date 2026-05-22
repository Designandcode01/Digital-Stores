// app/orders/page.tsx
'use client';

import { useAuth } from '@clerk/nextjs';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import Link from 'next/link';

interface Order {
  orderId: string;
  customer: any;
  items: any[];
  total: number;
  paymentStatus: string;
  paymentMethod: string;
  createdAt: string;
}

export default function OrdersPage() {
  const { isSignedIn, isLoaded } = useAuth();
  const router = useRouter();
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    if (isLoaded && !isSignedIn) {
      router.push('/sign-in?redirect_url=/orders');
      return;
    }

    // Get orders from localStorage (temporary)
    const storedOrders = localStorage.getItem('orders');
    if (storedOrders) {
      const allOrders = JSON.parse(storedOrders);
      // In production with Prisma, you would filter by user ID
      setOrders(allOrders.reverse()); // Show newest first
    }
  }, [isLoaded, isSignedIn, router]);

  if (!isLoaded) {
    return <div className="container mx-auto p-4 text-center">Loading...</div>;
  }

  if (!isSignedIn) {
    return null;
  }

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-8">My Orders</h1>
      
      {orders.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-600 mb-4">You haven t placed any orders yet.</p>
          <Link 
            href="/products" 
            className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
          >
            Start Shopping
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <div key={order.orderId} className="border rounded-lg p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <p className="text-sm text-gray-500">Order ID</p>
                  <p className="font-mono">{order.orderId}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-500">Order Date</p>
                  <p>{new Date(order.createdAt).toLocaleDateString()}</p>
                </div>
              </div>
              
              <div className="space-y-2 mb-4">
                {order.items.slice(0, 3).map((item, index) => (
                  <div key={index} className="flex justify-between text-sm">
                    <span>{item.name} x {item.quantity}</span>
                    <span>${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
                {order.items.length > 3 && (
                  <p className="text-sm text-gray-500">
                    + {order.items.length - 3} more items
                  </p>
                )}
              </div>
              
              <div className="flex justify-between items-center border-t pt-4">
                <div>
                  <p className="text-sm text-gray-500">Total</p>
                  <p className="font-bold text-lg">${order.total.toFixed(2)}</p>
                </div>
                <div>
                  <span className="inline-block bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm">
                    {order.paymentStatus}
                  </span>
                </div>
                <Link 
                  href={`/order-confirmation?orderId=${order.orderId}`}
                  className="text-blue-600 hover:underline"
                >
                  View Details →
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}