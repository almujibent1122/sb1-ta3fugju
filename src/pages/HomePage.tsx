import React from 'react';
import Hero from '../components/Home/Hero';
import Categories from '../components/Home/Categories';
import FeaturedProducts from '../components/Home/FeaturedProducts';
import Offers from '../components/Home/Offers';
import Testimonials from '../components/Home/Testimonials';

interface HomePageProps {
  onPageChange: (page: string, productId?: string) => void;
}

export default function HomePage({ onPageChange }: HomePageProps) {
  const handleShopNow = () => {
    onPageChange('products');
  };

  const handleCategoryClick = (category: string) => {
    // Set category filter and navigate to products
    onPageChange('products');
    // The category filter will be set in the products page
  };

  const handleProductClick = (productId: string) => {
    onPageChange('product', productId);
  };

  return (
    <div className="min-h-screen">
      <Hero onShopNow={handleShopNow} />
      <Categories onCategoryClick={handleCategoryClick} />
      <FeaturedProducts onProductClick={handleProductClick} />
      <Offers onShopNow={handleShopNow} />
      <Testimonials />
    </div>
  );
}