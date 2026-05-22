// app/checkout/page.tsx
'use client';

import { useAuth, useUser } from '@clerk/nextjs';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useCartStore } from '@/store/cartStore';
import Image from 'next/image';
import Link from 'next/link';
import { BankPaymentForm } from '@/components/BankPaymentForm';

export default function CheckoutPage() {
  const { isSignedIn, isLoaded } = useAuth();
  const { user } = useUser();
  const router = useRouter();
  const { items, getTotalPrice, clearCart } = useCartStore();
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentStep, setPaymentStep] = useState<'details' | 'payment'>('details');
  const [formData, setFormData] = useState({
    email: '',
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    phone: '',
  });

  useEffect(() => {
    if (isLoaded && !isSignedIn) {
      router.push('/sign-in?redirect_url=/checkout');
    }
  }, [isLoaded, isSignedIn, router]);

  useEffect(() => {
    if (user && isSignedIn) {
      setFormData(prev => ({
        ...prev,
        email: user.emailAddresses[0]?.emailAddress || '',
        firstName: user.firstName || '',
        lastName: user.lastName || '',
      }));
    }
  }, [user, isSignedIn]);

  if (!isLoaded) {
    return <div className="container mx-auto p-4 text-center">Loading...</div>;
  }

  if (!isSignedIn) {
    return null;
  }

  const totalPrice = getTotalPrice();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleProceedToPayment = (e: React.FormEvent) => {
    e.preventDefault();
    // Validate form
    if (!formData.address || !formData.city || !formData.zipCode) {
      alert('Please fill in all shipping details');
      return;
    }
    setPaymentStep('payment');
  };

  const handlePaymentSuccess = async (paymentIntent: any) => {
    setIsProcessing(true);
    
    try {
      // Create order in your backend
      const orderData = {
        orderId: paymentIntent.id,
        customer: formData,
        items: items,
        total: totalPrice,
        paymentStatus: 'completed',
        paymentMethod: 'bank_transfer',
        paymentDetails: paymentIntent,
      };

      // Store order (temporary - will be replaced with Prisma)
      const storedOrders = localStorage.getItem('orders');
      const orders = storedOrders ? JSON.parse(storedOrders) : [];
      orders.push(orderData);
      localStorage.setItem('orders', JSON.stringify(orders));

      // Clear cart
      clearCart();

      // Redirect to order confirmation
      router.push(`/order-confirmation?orderId=${paymentIntent.id}`);
    } catch (error) {
      console.error('Error creating order:', error);
      alert('Failed to create order. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  const handlePaymentError = (error: string) => {
    alert(`Payment failed: ${error}`);
  };

  if (items.length === 0) {
    return (
      <div className="container mx-auto p-4 text-center">
        <h1 className="text-3xl font-bold mb-4">Checkout</h1>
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
      <h1 className="text-3xl font-bold mb-8">Checkout</h1>
      
      <div className="grid lg:grid-cols-3 gap-8">
        {/* Checkout Form */}
        <div className="lg:col-span-2">
          {paymentStep === 'details' ? (
            <form onSubmit={handleProceedToPayment} className="space-y-6">
              {/* Contact Information */}
              <div className="border rounded-lg p-6">
                <h2 className="text-xl font-bold mb-4">Contact Information</h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">Email</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full border rounded-lg px-3 py-2"
                      required
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-1">First Name</label>
                      <input
                        type="text"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleInputChange}
                        className="w-full border rounded-lg px-3 py-2"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Last Name</label>
                      <input
                        type="text"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleInputChange}
                        className="w-full border rounded-lg px-3 py-2"
                        required
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Shipping Address */}
              <div className="border rounded-lg p-6">
                <h2 className="text-xl font-bold mb-4">Shipping Address</h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">Address</label>
                    <input
                      type="text"
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                      className="w-full border rounded-lg px-3 py-2"
                      required
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-1">City</label>
                      <input
                        type="text"
                        name="city"
                        value={formData.city}
                        onChange={handleInputChange}
                        className="w-full border rounded-lg px-3 py-2"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">State</label>
                      <input
                        type="text"
                        name="state"
                        value={formData.state}
                        onChange={handleInputChange}
                        className="w-full border rounded-lg px-3 py-2"
                        required
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-1">ZIP Code</label>
                      <input
                        type="text"
                        name="zipCode"
                        value={formData.zipCode}
                        onChange={handleInputChange}
                        className="w-full border rounded-lg px-3 py-2"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Phone</label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="w-full border rounded-lg px-3 py-2"
                        required
                      />
                    </div>
                  </div>
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700"
              >
                Proceed to Payment
              </button>
            </form>
          ) : (
            <BankPaymentForm
              amount={totalPrice}
              onSuccess={handlePaymentSuccess}
              onError={handlePaymentError}
              isProcessing={isProcessing}
            />
          )}
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="border rounded-lg p-4 sticky top-4">
            <h2 className="text-xl font-bold mb-4">Order Summary</h2>
            
            <div className="space-y-3 mb-4 max-h-96 overflow-y-auto">
              {items.map((item) => (
                <div key={item.id} className="flex gap-3">
                  <div className="relative w-16 h-16 flex-shrink-0">
                    {item.image ? (
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-contain"
                      />
                    ) : (
                      <div className="w-full h-full bg-gray-200" />
                    )}
                  </div>
                  <div className="flex-grow">
                    <p className="font-semibold text-sm">{item.name}</p>
                    <p className="text-gray-600 text-sm">Qty: {item.quantity}</p>
                    <p className="text-sm">${(item.price * item.quantity).toFixed(2)}</p>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="space-y-2 mb-4 border-t pt-4">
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
          </div>
        </div>
      </div>
    </div>
  );
}







// // app/checkout/page.tsx
// 'use client';

// import { useState } from 'react';
// import { useRouter } from 'next/navigation';
// import { useCartStore } from '@/store/cartStore';
// import { useAuthStore } from '@/store/authStore';
// import { BankDetails } from '@/types';
// import { CreditCard, Building, User, Mail, Phone, AlertCircle } from 'lucide-react';

// export default function CheckoutPage() {
//   const router = useRouter();
//   const { items, getTotalPrice, clearCart } = useCartStore();
//   const { isAuthenticated } = useAuthStore();
//   const [step, setStep] = useState(1);
//   const [formData, setFormData] = useState({
//     name: '',
//     email: '',
//     phone: '',
//     address: ''
//   });
//   const [paymentMethod, setPaymentMethod] = useState('bank_transfer');
//   const [isProcessing, setIsProcessing] = useState(false);
//   const [paymentConfirmation, setPaymentConfirmation] = useState<BankDetails | null>(null);

//   // Redirect if cart is empty
//   if (items.length === 0) {
//     router.push('/cart');
//     return null;
//   }

//   // Check authentication
//   if (!isAuthenticated()) {
//     router.push('/login?redirect=/checkout');
//     return null;
//   }

//   const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value
//     });
//   };

//   const handlePlaceOrder = async () => {
//     setIsProcessing(true);
    
//     // Mock bank account details for Pakistan
//     const bankDetails: BankDetails = {
//       accountNumber: 'PK36HABB0001234567890',
//       accountTitle: 'Digital EStore Pvt Ltd',
//       bankName: 'Habib Bank Limited (HBL)',
//       amount: getTotalPrice()
//     };
    
//     setPaymentConfirmation(bankDetails);
//     setStep(2);
//     setIsProcessing(false);
//   };

//   const handlePaymentConfirmation = () => {
//     // Simulate payment verification
//     alert('Payment verification initiated! You will receive a confirmation email shortly.');
//     clearCart();
//     router.push('/order-confirmation');
//   };

//   const totalPrice = getTotalPrice();

//   return (
//     <div className="min-h-screen bg-gray-50 py-8">
//       <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
//         <h1 className="text-3xl font-bold mb-8">Checkout</h1>
        
//         <div className="grid md:grid-cols-3 gap-8">
//           {/* Checkout Form */}
//           <div className="md:col-span-2">
//             {step === 1 ? (
//               <div className="bg-white rounded-lg shadow-md p-6">
//                 <h2 className="text-xl font-bold mb-4">Order Details</h2>
                
//                 <div className="space-y-4">
//                   <div>
//                     <label className="block text-sm font-medium mb-2">Full Name</label>
//                     <div className="relative">
//                       <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
//                       <input
//                         type="text"
//                         name="name"
//                         value={formData.name}
//                         onChange={handleInputChange}
//                         className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
//                         required
//                       />
//                     </div>
//                   </div>
                  
//                   <div>
//                     <label className="block text-sm font-medium mb-2">Email Address</label>
//                     <div className="relative">
//                       <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
//                       <input
//                         type="email"
//                         name="email"
//                         value={formData.email}
//                         onChange={handleInputChange}
//                         className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
//                         required
//                       />
//                     </div>
//                   </div>
                  
//                   <div>
//                     <label className="block text-sm font-medium mb-2">Phone Number</label>
//                     <div className="relative">
//                       <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
//                       <input
//                         type="tel"
//                         name="phone"
//                         value={formData.phone}
//                         onChange={handleInputChange}
//                         className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
//                         required
//                       />
//                     </div>
//                   </div>
                  
//                   <div>
//                     <label className="block text-sm font-medium mb-2">Address</label>
//                     <textarea
//                       name="address"
//                       value={formData.address}
//                       onChange={handleInputChange}
//                       rows={3}
//                       className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
//                       required
//                     />
//                   </div>
                  
//                   <div>
//                     <label className="block text-sm font-medium mb-2">Payment Method</label>
//                     <div className="space-y-2">
//                       <label className="flex items-center space-x-3 p-3 border rounded-lg cursor-pointer hover:bg-gray-50">
//                         <input
//                           type="radio"
//                           value="bank_transfer"
//                           checked={paymentMethod === 'bank_transfer'}
//                           onChange={(e) => setPaymentMethod(e.target.value)}
//                           className="h-4 w-4 text-blue-600"
//                         />
//                         <CreditCard className="h-5 w-5 text-gray-600" />
//                         <span>Local Bank Transfer (Pakistan)</span>
//                       </label>
//                     </div>
//                   </div>
                  
//                   <button
//                     onClick={handlePlaceOrder}
//                     disabled={isProcessing || !formData.name || !formData.email}
//                     className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition disabled:bg-gray-400"
//                   >
//                     {isProcessing ? 'Processing...' : 'Proceed to Payment'}
//                   </button>
//                 </div>
//               </div>
//             ) : (
//               <div className="bg-white rounded-lg shadow-md p-6">
//                 <h2 className="text-xl font-bold mb-4">Bank Transfer Details</h2>
                
//                 <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-6">
//                   <div className="flex">
//                     <AlertCircle className="h-5 w-5 text-yellow-400 mr-2" />
//                     <p className="text-sm text-yellow-700">
//                       Please transfer the exact amount to the following bank account. 
//                       Your order will be processed after payment verification.
//                     </p>
//                   </div>
//                 </div>
                
//                 {paymentConfirmation && (
//                   <div className="space-y-4">
//                     <div className="border rounded-lg p-4">
//                       <label className="block text-sm font-medium text-gray-600">Bank Name</label>
//                       <p className="text-lg font-semibold">{paymentConfirmation.bankName}</p>
//                     </div>
                    
//                     <div className="border rounded-lg p-4">
//                       <label className="block text-sm font-medium text-gray-600">Account Title</label>
//                       <p className="text-lg font-semibold">{paymentConfirmation.accountTitle}</p>
//                     </div>
                    
//                     <div className="border rounded-lg p-4">
//                       <label className="block text-sm font-medium text-gray-600">Account Number / IBAN</label>
//                       <p className="text-lg font-semibold font-mono">{paymentConfirmation.accountNumber}</p>
//                     </div>
                    
//                     <div className="border rounded-lg p-4 bg-blue-50">
//                       <label className="block text-sm font-medium text-gray-600">Total Amount to Transfer</label>
//                       <p className="text-2xl font-bold text-blue-600">₨{paymentConfirmation.amount.toLocaleString()}</p>
//                     </div>
                    
//                     <div className="border rounded-lg p-4">
//                       <label className="block text-sm font-medium text-gray-600 mb-2">Transaction Reference</label>
//                       <input
//                         type="text"
//                         placeholder="Enter your transaction ID or reference number"
//                         className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
//                       />
//                     </div>
                    
//                     <button
//                       onClick={handlePaymentConfirmation}
//                       className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition"
//                     >
//                       I've Made the Payment
//                     </button>
//                   </div>
//                 )}
//               </div>
//             )}
//           </div>
          
//           {/* Order Summary */}
//           <div className="md:col-span-1">
//             <div className="bg-white rounded-lg shadow-md p-6 sticky top-20">
//               <h3 className="text-lg font-bold mb-4">Order Summary</h3>
              
//               {items.map((item) => (
//                 <div key={item.product.id} className="flex justify-between text-sm mb-2">
//                   <span>{item.product.name} x{item.quantity}</span>
//                   <span>₨{(item.product.price * item.quantity).toLocaleString()}</span>
//                 </div>
//               ))}
              
//               <div className="border-t pt-4 mt-4">
//                 <div className="flex justify-between font-bold text-lg">
//                   <span>Total</span>
//                   <span>₨{totalPrice.toLocaleString()}</span>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }