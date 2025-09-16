import React, { useState } from 'react';
import { AppProvider } from './context/AppContext';
import Header from './components/Layout/Header';
import Footer from './components/Layout/Footer';
import AuthModal from './components/Auth/AuthModal';
import HomePage from './pages/HomePage';
import ProductsPage from './pages/ProductsPage';
import ProductDetailPage from './pages/ProductDetailPage';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import BlogPage from './pages/BlogPage';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);

  const handlePageChange = (page: string, productId?: string) => {
    setCurrentPage(page);
    if (productId) {
      setSelectedProductId(productId);
    }
  };

  const handleProductClick = (productId: string) => {
    setSelectedProductId(productId);
    setCurrentPage('product');
  };

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage onPageChange={handlePageChange} />;
      case 'products':
        return <ProductsPage onProductClick={handleProductClick} />;
      case 'product':
        return selectedProductId ? (
          <ProductDetailPage
            productId={selectedProductId}
            onBack={() => setCurrentPage('products')}
            onProductClick={handleProductClick}
          />
        ) : null;
      case 'cart':
        return (
          <CartPage
            onCheckout={() => setCurrentPage('checkout')}
            onContinueShopping={() => setCurrentPage('products')}
          />
        );
      case 'checkout':
        return (
          <CheckoutPage
            onBack={() => setCurrentPage('cart')}
            onOrderComplete={() => setCurrentPage('home')}
          />
        );
      case 'blog':
        return <BlogPage onPostClick={(postId) => console.log('Blog post:', postId)} />;
      case 'support':
        return (
          <div className="min-h-screen bg-gray-50 py-16">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
              <h1 className="text-4xl font-bold text-gray-900 mb-8">Customer Support</h1>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-white p-8 rounded-2xl shadow-lg">
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">Live Chat</h3>
                  <p className="text-gray-600 mb-6">Get instant help from our support team</p>
                  <button className="bg-teal-600 text-white px-6 py-3 rounded-lg hover:bg-teal-700 transition-colors">
                    Start Chat
                  </button>
                </div>
                <div className="bg-white p-8 rounded-2xl shadow-lg">
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">Contact Form</h3>
                  <p className="text-gray-600 mb-6">Send us a detailed message</p>
                  <button className="bg-teal-600 text-white px-6 py-3 rounded-lg hover:bg-teal-700 transition-colors">
                    Contact Us
                  </button>
                </div>
              </div>
            </div>
          </div>
        );
      default:
        return <HomePage onPageChange={handlePageChange} />;
    }
  };

  return (
    <AppProvider>
      <div className="min-h-screen bg-white">
        <Header currentPage={currentPage} onPageChange={handlePageChange} />
        {renderCurrentPage()}
        <Footer />
        <AuthModal />
      </div>
    </AppProvider>
  );
}

export default App;