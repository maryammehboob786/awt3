import type { Metadata } from 'next';
import './globals.css';
import Link from 'next/link';
import { getCartData } from './actions/cartActions';

export const metadata: Metadata = {
  title: 'ShopWave - Modern Shopping Experience',
  description: 'A vibrant and modern shopping experience built with Next.js',
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const cartData = await getCartData();
  const itemCount = cartData.success 
    ? cartData.data!.items.reduce((sum, item) => sum + item.quantity, 0)
    : 0;

  return (
    <html lang="en">
      <body>
        <nav className="bg-white shadow-md sticky top-0 z-50 border-b-4 border-blue-500">
          <div className="container mx-auto px-4 py-4">
            <div className="flex justify-between items-center">
              <Link href="/" className="flex items-center gap-3 group">
                <div className="w-12 h-12 gradient-multi rounded-2xl flex items-center justify-center shadow-lg transform group-hover:rotate-12 transition-transform duration-300">
                  <span className="text-2xl">🌊</span>
                </div>
                <div>
                  <span className="text-3xl font-black text-transparent bg-clip-text gradient-multi">ShopWave</span>
                  <p className="text-xs text-gray-500 font-medium">Modern Shopping</p>
                </div>
              </Link>
              
              <div className="flex gap-4 items-center">
                <Link 
                  href="/" 
                  className="hidden sm:flex items-center gap-2 px-5 py-2.5 rounded-xl text-gray-700 hover:bg-blue-50 transition font-semibold"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
                  </svg>
                  Home
                </Link>
                
                <Link 
                  href="/cart" 
                  className="relative flex items-center gap-2 gradient-blue text-white px-6 py-3 rounded-xl font-bold shadow-lg hover:shadow-blue-500/50 transition-all hover:scale-105"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007zM8.625 10.5a.375.375 0 11-.75 0 .375.375 0 01.75 0zm7.5 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
                  </svg>
                  <span className="hidden sm:inline">Cart</span>
                  {itemCount > 0 && (
                    <span className="absolute -top-2 -right-2 bg-orange-500 text-white text-xs font-bold rounded-full h-6 w-6 flex items-center justify-center shadow-lg animate-bounce">
                      {itemCount}
                    </span>
                  )}
                </Link>
              </div>
            </div>
          </div>
        </nav>
        
        <main className="min-h-screen">
          {children}
        </main>
        
        <footer className="bg-gradient-to-r from-slate-800 to-slate-900 text-white py-12 mt-20">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-4 gap-8 mb-8">
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-10 h-10 gradient-multi rounded-xl flex items-center justify-center">
                    <span className="text-xl">🌊</span>
                  </div>
                  <span className="text-2xl font-bold">ShopWave</span>
                </div>
                <p className="text-gray-400 text-sm leading-relaxed">Experience the future of online shopping with our modern, fast, and secure platform.</p>
              </div>
              
              <div>
                <h3 className="text-white font-bold mb-4 text-lg">Quick Links</h3>
                <ul className="space-y-2 text-gray-400 text-sm">
                  <li><Link href="/" className="hover:text-blue-400 transition">Shop All</Link></li>
                  <li><Link href="/" className="hover:text-blue-400 transition">New Arrivals</Link></li>
                  <li><Link href="/" className="hover:text-blue-400 transition">Best Sellers</Link></li>
                </ul>
              </div>
              
              <div>
                <h3 className="text-white font-bold mb-4 text-lg">Support</h3>
                <ul className="space-y-2 text-gray-400 text-sm">
                  <li><a href="#" className="hover:text-blue-400 transition">Help Center</a></li>
                  <li><a href="#" className="hover:text-blue-400 transition">Track Order</a></li>
                  <li><a href="#" className="hover:text-blue-400 transition">Returns</a></li>
                </ul>
              </div>
              
              <div>
                <h3 className="text-white font-bold mb-4 text-lg">Newsletter</h3>
                <p className="text-gray-400 text-sm mb-3">Get updates on new products</p>
                <div className="flex gap-2">
                  <input 
                    type="email" 
                    placeholder="Your email" 
                    className="flex-1 px-3 py-2 rounded-lg bg-slate-700 text-white text-sm border border-slate-600 focus:outline-none focus:border-blue-500"
                  />
                  <button className="gradient-blue px-4 py-2 rounded-lg text-sm font-semibold">
                    →
                  </button>
                </div>
              </div>
            </div>
            
            <div className="border-t border-slate-700 pt-8 text-center">
              <p className="text-gray-400 text-sm">© 2025 ShopWave. Built with Next.js 15 • Server Actions Powered</p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
