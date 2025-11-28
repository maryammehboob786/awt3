'use client';

import { checkout } from '../actions/cartActions';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function CheckoutButton() {
  const [isProcessing, setIsProcessing] = useState(false);
  const router = useRouter();

  const handleCheckout = async () => {
    setIsProcessing(true);
    
    const result = await checkout();
    
    if (result.success) {
      alert(`🎉 Order Placed Successfully!\n\n📦 Order Number: ${result.orderNumber}\n💰 Total: $${result.total?.toFixed(2)}\n\n🙏 Thank you for shopping with ShopWave!`);
      router.push('/');
    } else {
      alert(`❌ ${result.message}`);
    }
    
    setIsProcessing(false);
  };

  return (
    <button
      onClick={handleCheckout}
      disabled={isProcessing}
      className="w-full gradient-green text-white py-4 rounded-2xl font-black text-lg shadow-xl hover:shadow-green-500/50 transition-all duration-300 disabled:bg-gray-400 disabled:cursor-not-allowed transform hover:scale-105 active:scale-95"
    >
      {isProcessing ? (
        <span className="flex items-center justify-center gap-3">
          <svg className="animate-spin h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          Processing Order...
        </span>
      ) : (
        <span className="flex items-center justify-center gap-3">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-6 h-6">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd" />
          </svg>
          Complete Purchase 🚀
        </span>
      )}
    </button>
  );
}
