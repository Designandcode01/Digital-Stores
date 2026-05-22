// app/products/[id]/page.tsx
'use client';

import { useParams, useRouter } from 'next/navigation';
import { mockProducts } from '@/data/products';
import { useCartStore } from '@/store/cartStore';
import { Download, ShoppingCart, Users, HardDrive } from 'lucide-react';
import { useState } from 'react';
import Image from 'next/image';

export default function ProductDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const addToCart = useCartStore((state) => state.addItem);
  const [addedToCart, setAddedToCart] = useState(false);
  
  const product = mockProducts.find(p => p.id === Number(id));
  
  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Product not found</h1>
          <button onClick={() => router.push('/products')} className="text-blue-600">
            Back to Products
          </button>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product);
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="grid md:grid-cols-2 gap-8 p-8">
            {/* Product Image */}
            <div>
              <Image 
                src={product.image} 
                alt={product.name}
                width={500}
                height={500}
                className="w-full h-auto rounded-lg shadow-md"
              />
            </div>
            
            {/* Product Info */}
            <div>
              <div className="mb-4">
                <span className="inline-block bg-blue-100 text-blue-800 text-sm px-3 py-1 rounded-full">
                  {product.category}
                </span>
              </div>
              
              <h1 className="text-3xl font-bold mb-4 text-gray-600">{product.name}</h1>
              
              <div className="flex items-center space-x-4 mb-4 text-gray-600">
                <div className="flex items-center">
                  <HardDrive className="h-4 w-4 mr-1" />
                  <span>{product.fileSize}</span>
                </div>
                <div className="flex items-center">
                  <Users className="h-4 w-4 mr-1" />
                  <span>{product.downloads.toLocaleString()} downloads</span>
                </div>
              </div>
              
              <p className="text-gray-700 mb-6 leading-relaxed">
                {product.description}
              </p>
              
              <div className="border-t border-b py-4 mb-6">
                <div className="text-3xl font-bold text-blue-600 mb-2">
                  ₨{product.price.toLocaleString()}
                </div>
                <p className="text-sm text-green-600">✓ Instant delivery after payment</p>
                <p className="text-sm text-green-600">✓ Lifetime access</p>
                <p className="text-sm text-green-600">✓ Free updates</p>
              </div>
              
              <button
                onClick={handleAddToCart}
                className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition transform hover:scale-105 flex items-center justify-center space-x-2"
              >
                <ShoppingCart className="h-5 w-5" />
                <span>{addedToCart ? 'Added to Cart!' : 'Add to Cart'}</span>
              </button>
              
              <button
                onClick={() => router.push('/cart')}
                className="w-full mt-3 border-2 border-blue-600 text-blue-600 py-2 rounded-lg font-semibold hover:bg-blue-50 transition"
              >
                View Cart
              </button>
            </div>
          </div>
        </div>
        
        {/* Related Products */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold mb-6">You might also like</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {mockProducts.filter(p => p.id !== product.id).slice(0, 3).map(related => (
              <div key={related.id} className="bg-white rounded-lg shadow-md p-4">
                <img src={related.image} alt={related.name} className="w-full h-32 object-cover rounded mb-3" />
                <h3 className="font-semibold">{related.name}</h3>
                <p className="text-blue-600 font-bold mt-2">₨{related.price.toLocaleString()}</p>
                <button
                  onClick={() => addToCart(related)}
                  className="mt-2 w-full bg-blue-600 text-white py-1 rounded hover:bg-blue-700 text-sm"
                >
                  Add to Cart
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}