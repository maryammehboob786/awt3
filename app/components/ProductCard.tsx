'use client';

import { Product } from '@/types';
import { addToCart } from '../actions/cartActions';
import { useState } from 'react';
import Image from 'next/image';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const [isAdding, setIsAdding] = useState(false);
  const [message, setMessage] = useState('');

  const handleAddToCart = async () => {
    setIsAdding(true);
    setMessage('');
    
    const result = await addToCart(product.id, 1);
    
    if (result.success) {
      setMessage('Added to cart!');
      setTimeout(() => setMessage(''), 2000);
    } else {
      setMessage(result.message);
    }
    
    setIsAdding(false);
  };

  return (
    <div className="bg-white rounded-3xl overflow-hidden card-shadow card-hover group border border-gray-100">
      <div className="relative h-64 w-full bg-gradient-to-br from-blue-50 to-purple-50 overflow-hidden">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-110"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute top-4 left-4">
          <span className="bg-white/95 backdrop-blur-sm text-blue-600 text-xs font-bold px-4 py-2 rounded-full shadow-md border border-blue-100">
            {product.category}
          </span>
        </div>
        {product.stock < 10 && product.stock > 0 && (
          <div className="absolute top-4 right-4">
            <span className="bg-orange-500 text-white text-xs font-bold px-4 py-2 rounded-full shadow-lg animate-pulse">
              🔥 {product.stock} left
            </span>
          </div>
        )}
      </div>
      
      <div className="p-6">
        <h3 className="text-xl font-bold mb-2 text-gray-900 group-hover:text-blue-600 transition line-clamp-1">
          {product.name}
        </h3>
        
        <p className="text-gray-600 text-sm mb-4 line-clamp-2 h-10">
          {product.description}
        </p>
        
        <div className="flex justify-between items-center mb-5">
          <div>
            <span className="text-4xl font-black text-transparent bg-clip-text gradient-blue">
              ${product.price.toFixed(2)}
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-green-600 text-sm font-semibold bg-green-50 px-3 py-1.5 rounded-full">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd" />
            </svg>
            <span>{product.stock} in stock</span>
          </div>
        </div>
        
        <button
          onClick={handleAddToCart}
          disabled={isAdding || product.stock === 0}
          className={`w-full py-3.5 px-4 rounded-2xl font-bold transition-all duration-300 transform ${
            product.stock === 0
              ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
              : 'gradient-blue text-white shadow-lg hover:shadow-blue-500/50 hover:scale-105 active:scale-95'
          }`}
        >
          {isAdding ? (
            <span className="flex items-center justify-center gap-2">
              <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Adding...
            </span>
          ) : product.stock === 0 ? (
            '❌ Out of Stock'
          ) : (
            <span className="flex items-center justify-center gap-2">
              🛒 Add to Cart
            </span>
          )}
        </button>
        
        {message && (
          <div className={`mt-3 text-sm text-center font-bold py-2 rounded-xl ${
            message === 'Added to cart!' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
          }`}>
            {message === 'Added to cart!' ? '✅ ' : '⚠️ '}{message}
          </div>
        )}
      </div>
    </div>
  );
}
