import { getCartData } from '../actions/cartActions';
import CartItem from '../components/CartItem';
import CheckoutButton from '../components/CheckoutButton';
import Link from 'next/link';

export default async function CartPage() {
  const result = await getCartData();
  
  if (!result.success || !result.data) {
    return (
      <div className="container mx-auto px-4 py-12">
        <h1 className="text-4xl font-black text-gray-900 mb-6">Shopping Cart</h1>
        <div className="bg-white rounded-3xl p-8 card-shadow">
          <p className="text-red-600 text-lg font-semibold">⚠️ Failed to load cart</p>
        </div>
      </div>
    );
  }

  const { items, total } = result.data;

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-12">
        <h1 className="text-4xl font-black text-gray-900 mb-8">🛒 Shopping Cart</h1>
        <div className="bg-white rounded-3xl p-16 text-center card-shadow">
          <div className="mb-8">
            <div className="w-32 h-32 mx-auto bg-gradient-to-br from-blue-100 to-purple-100 rounded-full flex items-center justify-center mb-6">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-16 h-16 text-blue-600">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007zM8.625 10.5a.375.375 0 11-.75 0 .375.375 0 01.75 0zm7.5 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
              </svg>
            </div>
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Your cart is empty</h2>
          <p className="text-gray-600 text-lg mb-8">Looks like you haven't added anything yet!</p>
          <Link 
            href="/" 
            className="inline-flex items-center gap-3 gradient-blue text-white px-10 py-4 rounded-2xl font-bold shadow-xl hover:shadow-blue-500/50 transition-all hover:scale-105"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 21v-7.5a.75.75 0 01.75-.75h3a.75.75 0 01.75.75V21m-4.5 0H2.36m11.14 0H18m0 0h3.64m-1.39 0V9.349m-16.5 11.65V9.35m0 0a3.001 3.001 0 003.75-.615A2.993 2.993 0 009.75 9.75c.896 0 1.7-.393 2.25-1.016a2.993 2.993 0 002.25 1.016c.896 0 1.7-.393 2.25-1.016a3.001 3.001 0 003.75.614m-16.5 0a3.004 3.004 0 01-.621-4.72L4.318 3.44A1.5 1.5 0 015.378 3h13.243a1.5 1.5 0 011.06.44l1.19 1.189a3 3 0 01-.621 4.72m-13.5 8.65h3.75a.75.75 0 00.75-.75V13.5a.75.75 0 00-.75-.75H6.75a.75.75 0 00-.75.75v3.75c0 .415.336.75.75.75z" />
            </svg>
            Start Shopping Now
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-8">
        <h1 className="text-5xl font-black text-gray-900 mb-3">🛒 Shopping Cart</h1>
        <p className="text-gray-600 text-xl">Review your amazing picks</p>
      </div>
      
      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          {items.map((item) => (
            <CartItem key={item.product.id} item={item} />
          ))}
        </div>
        
        <div className="lg:col-span-1">
          <div className="bg-white rounded-3xl p-8 card-shadow sticky top-24">
            <h2 className="text-3xl font-black text-gray-900 mb-6">💰 Order Summary</h2>
            
            <div className="space-y-4 mb-6">
              <div className="flex justify-between text-lg">
                <span className="text-gray-600">Subtotal</span>
                <span className="font-bold text-gray-900">${total.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-lg">
                <span className="text-gray-600">Shipping</span>
                <span className="font-bold text-green-600">FREE 🎉</span>
              </div>
              <div className="flex justify-between text-lg">
                <span className="text-gray-600">Tax</span>
                <span className="font-bold text-gray-900">$0.00</span>
              </div>
              <div className="border-t-2 border-gray-200 pt-4 mt-4">
                <div className="flex justify-between items-center">
                  <span className="text-2xl font-black text-gray-900">Total</span>
                  <span className="text-4xl font-black text-transparent bg-clip-text gradient-multi">${total.toFixed(2)}</span>
                </div>
              </div>
            </div>
            
            <CheckoutButton />
            
            <Link 
              href="/" 
              className="block text-center mt-5 text-blue-600 hover:text-blue-700 font-bold transition text-lg"
            >
              ← Continue Shopping
            </Link>
            
            <div className="mt-6 pt-6 border-t border-gray-200">
              <div className="flex items-start gap-3 text-sm text-gray-600 bg-green-50 p-4 rounded-2xl">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd" />
                </svg>
                <span className="font-semibold">🔒 Secure Checkout • SSL Encrypted • 100% Safe</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
