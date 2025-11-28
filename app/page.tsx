import { products } from '@/lib/products';
import ProductCard from './components/ProductCard';

export default function Home() {
  const categories = [...new Set(products.map(p => p.category))];
  
  return (
    <div>
      {/* Hero Banner */}
      <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-6xl md:text-7xl font-black mb-6 leading-tight">
            Shop the <span className="text-yellow-300">Future</span>
          </h1>
          <p className="text-xl md:text-2xl mb-10 text-blue-100 max-w-2xl mx-auto font-medium">
            Discover amazing products at unbeatable prices. Free shipping on orders over $50!
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <div className="bg-white/20 backdrop-blur-sm px-6 py-3 rounded-2xl border border-white/30">
              <span className="font-bold text-lg">🚚 Free Delivery</span>
            </div>
            <div className="bg-white/20 backdrop-blur-sm px-6 py-3 rounded-2xl border border-white/30">
              <span className="font-bold text-lg">⭐ Best Quality</span>
            </div>
            <div className="bg-white/20 backdrop-blur-sm px-6 py-3 rounded-2xl border border-white/30">
              <span className="font-bold text-lg">💯 Guaranteed</span>
            </div>
          </div>
        </div>
      </div>

      {/* Category Pills */}
      <div className="container mx-auto px-4 -mt-6 mb-12">
        <div className="flex gap-3 justify-center flex-wrap">
          <button className="bg-white shadow-lg px-8 py-3 rounded-2xl text-gray-900 font-bold hover:scale-105 transition-transform border-2 border-blue-500">
            All Products
          </button>
          {categories.map((category) => (
            <button 
              key={category}
              className="bg-white shadow-md px-8 py-3 rounded-2xl text-gray-700 font-semibold hover:shadow-lg hover:scale-105 transition-all border border-gray-200"
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Products Section */}
      <div className="container mx-auto px-4 pb-16">
        <div className="flex justify-between items-center mb-10">
          <div>
            <h2 className="text-4xl font-black text-gray-900 mb-2">✨ Featured Products</h2>
            <p className="text-gray-600 text-lg">Hand-picked items just for you</p>
          </div>
          <div className="bg-blue-100 px-6 py-3 rounded-2xl border-2 border-blue-500">
            <span className="text-blue-700 font-bold text-lg">{products.length} Products</span>
          </div>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>

      {/* Features Section */}
      <div className="bg-white py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-black text-center text-gray-900 mb-16">Why Choose ShopWave?</h2>
          <div className="grid md:grid-cols-3 gap-10">
            <div className="text-center group">
              <div className="w-20 h-20 gradient-blue rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-xl group-hover:scale-110 transition-transform">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-10 h-10 text-white">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.193 2.056 2.056 0 00-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 00-10.026 0 1.106 1.106 0 00-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Lightning Fast Delivery</h3>
              <p className="text-gray-600 text-lg">Get your orders delivered in 2-3 business days</p>
            </div>
            
            <div className="text-center group">
              <div className="w-20 h-20 gradient-green rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-xl group-hover:scale-110 transition-transform">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-10 h-10 text-white">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">100% Secure Payments</h3>
              <p className="text-gray-600 text-lg">Your transactions are protected with SSL encryption</p>
            </div>
            
            <div className="text-center group">
              <div className="w-20 h-20 gradient-orange rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-xl group-hover:scale-110 transition-transform">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-10 h-10 text-white">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">30-Day Returns</h3>
              <p className="text-gray-600 text-lg">Not satisfied? Get a full refund, no questions asked</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
