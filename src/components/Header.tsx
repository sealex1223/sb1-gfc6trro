import { Camera, Search, ShoppingCart, Menu, X } from 'lucide-react';
import { useState } from 'react';

interface HeaderProps {
  cartItemCount: number;
  onCartClick: () => void;
}

export default function Header({ cartItemCount, onCartClick }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-black text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-3">
            <Camera className="w-8 h-8 text-blue-500" />
            <div>
              <h1 className="text-2xl font-bold">Flex Lens</h1>
              <p className="text-xs text-gray-400 hidden sm:block">Capture. Create. Inspire.</p>
            </div>
          </div>

          <nav className="hidden md:flex items-center space-x-8">
            <a href="#" className="hover:text-blue-500 transition-colors">Shop</a>
            <a href="#categories" className="hover:text-blue-500 transition-colors">Categories</a>
            <a href="#featured" className="hover:text-blue-500 transition-colors">Featured</a>
            <a href="#deals" className="hover:text-blue-500 transition-colors">Deals</a>
            <a href="#blog" className="hover:text-blue-500 transition-colors">Blog</a>
          </nav>

          <div className="flex items-center space-x-4">
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className="p-2 hover:bg-gray-800 rounded-full transition-colors"
              aria-label="Search"
            >
              <Search className="w-5 h-5" />
            </button>

            <button
              onClick={onCartClick}
              className="relative p-2 hover:bg-gray-800 rounded-full transition-colors"
              aria-label="Shopping cart"
            >
              <ShoppingCart className="w-5 h-5" />
              {cartItemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-orange-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                  {cartItemCount}
                </span>
              )}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 hover:bg-gray-800 rounded-full transition-colors"
              aria-label="Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {searchOpen && (
          <div className="pb-4">
            <input
              type="search"
              placeholder="Search cameras, lenses, drones..."
              className="w-full bg-gray-800 text-white px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              autoFocus
            />
          </div>
        )}
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden bg-gray-900 border-t border-gray-800">
          <nav className="px-4 py-4 space-y-3">
            <a href="#" className="block hover:text-blue-500 transition-colors">Shop</a>
            <a href="#categories" className="block hover:text-blue-500 transition-colors">Categories</a>
            <a href="#featured" className="block hover:text-blue-500 transition-colors">Featured</a>
            <a href="#deals" className="block hover:text-blue-500 transition-colors">Deals</a>
            <a href="#blog" className="block hover:text-blue-500 transition-colors">Blog</a>
          </nav>
        </div>
      )}
    </header>
  );
}
