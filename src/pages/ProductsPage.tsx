import React, { useState, useMemo, useEffect } from 'react';
import { Search, Grid, List, Filter } from 'lucide-react';
import { products } from '../data/products';
import { useApp } from '../context/AppContext';
import ProductGrid from '../components/Products/ProductGrid';
import ProductFilters from '../components/Products/ProductFilters';

interface ProductsPageProps {
  onProductClick: (productId: string) => void;
}

export default function ProductsPage({ onProductClick }: ProductsPageProps) {
  const { state, dispatch } = useApp();
  const [isFiltersOpen, setIsFiltersOpen] = useState(false);
  const [sortBy, setSortBy] = useState('name');
  const [viewMode, setViewMode] = useState('grid');

  const filteredProducts = useMemo(() => {
    let filtered = products.filter((product) => {
      // Search query filter
      if (state.searchQuery && !product.name.toLowerCase().includes(state.searchQuery.toLowerCase()) &&
          !product.brand.toLowerCase().includes(state.searchQuery.toLowerCase()) &&
          !product.category.toLowerCase().includes(state.searchQuery.toLowerCase())) {
        return false;
      }

      // Category filter
      if (state.selectedCategory && product.category !== state.selectedCategory) {
        return false;
      }

      // Brand filter
      if (state.selectedBrand && product.brand !== state.selectedBrand) {
        return false;
      }

      // Price range filter
      if (product.price < state.priceRange[0] || product.price > state.priceRange[1]) {
        return false;
      }

      return true;
    });

    // Sort products
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'price-low':
          return a.price - b.price;
        case 'price-high':
          return b.price - a.price;
        case 'rating':
          return b.rating - a.rating;
        case 'name':
        default:
          return a.name.localeCompare(b.name);
      }
    });

    return filtered;
  }, [state.searchQuery, state.selectedCategory, state.selectedBrand, state.priceRange, sortBy]);

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Products</h1>
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div className="flex items-center gap-4">
              <ProductFilters
                isOpen={isFiltersOpen}
                onToggle={() => setIsFiltersOpen(!isFiltersOpen)}
              />
              
              <div className="text-gray-600">
                {filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'} found
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              {/* Sort */}
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
              >
                <option value="name">Sort by Name</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>

              {/* View Toggle */}
              <div className="hidden sm:flex bg-white border border-gray-300 rounded-lg p-1">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded ${viewMode === 'grid' ? 'bg-teal-100 text-teal-600' : 'text-gray-400'}`}
                >
                  <Grid className="h-4 w-4" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded ${viewMode === 'list' ? 'bg-teal-100 text-teal-600' : 'text-gray-400'}`}
                >
                  <List className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="flex gap-8">
          {/* Desktop Filters Sidebar */}
          <div className="hidden lg:block w-80">
            <ProductFilters
              isOpen={true}
              onToggle={() => {}}
            />
          </div>

          {/* Products Grid */}
          <div className="flex-1">
            <ProductGrid
              products={filteredProducts}
              onProductClick={onProductClick}
            />
          </div>
        </div>
      </div>
    </div>
  );
}