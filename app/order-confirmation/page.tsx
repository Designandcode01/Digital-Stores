// app/order-confirmation/page.tsx
'use client';

import { useSearchParams, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import Link from 'next/link';

interface Order {
  orderId: string;
  customer: any;
  items: any[];
  total: number;
  paymentStatus: string;
  paymentMethod: string;
  paymentDetails: any;
}

export default function OrderConfirmationPage() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get('orderId');
  const router = useRouter();
  const [order, setOrder] = useState<Order | null>(null);

  useEffect(() => {
    if (!orderId) {
      router.push('/');
      return;
    }

    // Get order from localStorage (temporary - will be replaced with Prisma)
    const storedOrders = localStorage.getItem('orders');
    if (storedOrders) {
      const orders = JSON.parse(storedOrders);
      const foundOrder = orders.find((o: Order) => o.orderId === orderId);
      if (foundOrder) {
        setOrder(foundOrder);
      }
    }
  }, [orderId, router]);

  if (!order) {
    return (
      <div className="container mx-auto p-4 text-center">
        <p>Loading order details...</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-4 max-w-2xl">
      <div className="text-center mb-8">
        <div className="text-green-600 text-5xl mb-4">✓</div>
        <h1 className="text-3xl font-bold mb-2">Thank You for Your Order!</h1>
        <p className="text-gray-600">
          Your order has been confirmed and will be shipped soon.
        </p>
        <p className="text-gray-500 mt-2">
          Order ID: <span className="font-mono">{order.orderId}</span>
        </p>
      </div>

      <div className="border rounded-lg p-6 mb-6">
        <h2 className="text-xl font-bold mb-4">Order Summary</h2>
        
        <div className="space-y-3 mb-4">
          {order.items.map((item, index) => (
            <div key={index} className="flex justify-between">
              <span>{item.name} x {item.quantity}</span>
              <span>${(item.price * item.quantity).toFixed(2)}</span>
            </div>
          ))}
        </div>
        
        <div className="border-t pt-4">
          <div className="flex justify-between font-bold">
            <span>Total Paid:</span>
            <span>${order.total.toFixed(2)}</span>
          </div>
        </div>
      </div>

      <div className="border rounded-lg p-6 mb-6">
        <h2 className="text-xl font-bold mb-4">Shipping Information</h2>
        <p>{order.customer.firstName} {order.customer.lastName}</p>
        <p>{order.customer.address}</p>
        <p>{order.customer.city}, {order.customer.state} {order.customer.zipCode}</p>
        <p>{order.customer.phone}</p>
        <p>{order.customer.email}</p>
      </div>

      <div className="border rounded-lg p-6 mb-6">
        <h2 className="text-xl font-bold mb-4">Payment Information</h2>
        <p>Method: Bank Transfer</p>
        <p>Status: {order.paymentStatus}</p>
        <p>Transaction ID: {order.orderId}</p>
      </div>

      <div className="text-center space-x-4">
        <Link 
          href="/products" 
          className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 inline-block"
        >
          Continue Shopping
        </Link>
        <Link 
          href="/orders" 
          className="bg-gray-600 text-white px-6 py-2 rounded hover:bg-gray-700 inline-block"
        >
          View My Orders
        </Link>
      </div>
    </div>
  );
}