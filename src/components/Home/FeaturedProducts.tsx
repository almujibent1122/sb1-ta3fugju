import React from 'react';
import { products } from '../../data/products';
import ProductCard from '../Products/ProductCard';

interface FeaturedProductsProps {
  onProductClick: (productId: string) => void;
}

export default function FeaturedProducts({ onProductClick }: FeaturedProductsProps) {
  const featuredProducts = products.slice(0, 4);

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Featured Products
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover our most popular and recommended photography equipment
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onProductClick={() => onProductClick(product.id)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}