import React, { useState } from 'react';
import { Search, ShoppingCart, User, Heart, Menu, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';

interface HeaderProps {
  currentPage: string;
  onPageChange: (page: string) => void;
}

export default function Header({ currentPage, onPageChange }: HeaderProps) {
  const { state, dispatch } = useApp();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchInput, setSearchInput] = useState('');

  const cartItemCount = state.cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    dispatch({ type: 'SET_SEARCH_QUERY', payload: searchInput });
    onPageChange('products');
    setIsMenuOpen(false);
  };

  const navigation = [
    { name: 'Home', page: 'home' },
    { name: 'Products', page: 'products' },
    { name: 'Blog', page: 'blog' },
    { name: 'Support', page: 'support' }
  ];

  return (
    <header className="bg-white shadow-lg border-b-2 border-teal-500 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <button
              onClick={() => onPageChange('home')}
              className="text-2xl font-bold text-gray-900 hover:text-teal-600 transition-colors"
            >
              FlexLens
            </button>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            {navigation.map((item) => (
              <button
                key={item.name}
                onClick={() => onPageChange(item.page)}
                className={`text-gray-700 hover:text-teal-600 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  currentPage === item.page ? 'text-teal-600 bg-teal-50' : ''
                }`}
              >
                {item.name}
              </button>
            ))}
          </nav>

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="hidden lg:flex flex-1 max-w-lg mx-8">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Search cameras, lenses, drones..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
              />
            </div>
          </form>

          {/* User Actions */}
          <div className="hidden md:flex items-center space-x-4">
            {state.user ? (
              <div className="flex items-center space-x-3">
                <button
                  onClick={() => onPageChange('wishlist')}
                  className="relative p-2 text-gray-700 hover:text-teal-600 transition-colors"
                >
                  <Heart className="h-6 w-6" />
                  {state.wishlist.length > 0 && (
                    <span className="absolute -top-1 -right-1 bg-orange-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                      {state.wishlist.length}
                    </span>
                  )}
                </button>
                <button
                  onClick={() => onPageChange('account')}
                  className="p-2 text-gray-700 hover:text-teal-600 transition-colors"
                >
                  <User className="h-6 w-6" />
                </button>
              </div>
            ) : (
              <button
                onClick={() => dispatch({ type: 'SET_AUTH_MODAL', payload: true })}
                className="flex items-center space-x-2 text-gray-700 hover:text-teal-600 transition-colors"
              >
                <User className="h-5 w-5" />
                <span>Sign In</span>
              </button>
            )}

            <button
              onClick={() => onPageChange('cart')}
              className="relative p-2 text-gray-700 hover:text-teal-600 transition-colors"
            >
              <ShoppingCart className="h-6 w-6" />
              {cartItemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-orange-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {cartItemCount}
                </span>
              )}
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 text-gray-700 hover:text-teal-600"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-gray-200">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {/* Mobile Search */}
              <form onSubmit={handleSearch} className="mb-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                  <input
                    type="text"
                    value={searchInput}
                    onChange={(e) => setSearchInput(e.target.value)}
                    placeholder="Search products..."
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                  />
                </div>
              </form>

              {/* Mobile Navigation */}
              {navigation.map((item) => (
                <button
                  key={item.name}
                  onClick={() => {
                    onPageChange(item.page);
                    setIsMenuOpen(false);
                  }}
                  className={`block px-3 py-2 rounded-md text-base font-medium w-full text-left transition-colors ${
                    currentPage === item.page
                      ? 'text-teal-600 bg-teal-50'
                      : 'text-gray-700 hover:text-teal-600 hover:bg-gray-50'
                  }`}
                >
                  {item.name}
                </button>
              ))}

              {/* Mobile User Actions */}
              <div className="pt-4 border-t border-gray-200 space-y-2">
                {state.user ? (
                  <>
                    <button
                      onClick={() => {
                        onPageChange('account');
                        setIsMenuOpen(false);
                      }}
                      className="flex items-center space-x-3 px-3 py-2 text-gray-700 hover:text-teal-600 w-full"
                    >
                      <User className="h-5 w-5" />
                      <span>Account</span>
                    </button>
                    <button
                      onClick={() => {
                        onPageChange('wishlist');
                        setIsMenuOpen(false);
                      }}
                      className="flex items-center space-x-3 px-3 py-2 text-gray-700 hover:text-teal-600 w-full"
                    >
                      <Heart className="h-5 w-5" />
                      <span>Wishlist ({state.wishlist.length})</span>
                    </button>
                  </>
                ) : (
                  <button
                    onClick={() => {
                      dispatch({ type: 'SET_AUTH_MODAL', payload: true });
                      setIsMenuOpen(false);
                    }}
                    className="flex items-center space-x-3 px-3 py-2 text-gray-700 hover:text-teal-600 w-full"
                  >
                    <User className="h-5 w-5" />
                    <span>Sign In</span>
                  </button>
                )}
                <button
                  onClick={() => {
                    onPageChange('cart');
                    setIsMenuOpen(false);
                  }}
                  className="flex items-center space-x-3 px-3 py-2 text-gray-700 hover:text-teal-600 w-full"
                >
                  <ShoppingCart className="h-5 w-5" />
                  <span>Cart ({cartItemCount})</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}