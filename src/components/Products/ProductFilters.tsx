import React from 'react';
import { Filter, X } from 'lucide-react';
import { categories, brands } from '../../data/products';
import { useApp } from '../../context/AppContext';

interface ProductFiltersProps {
  isOpen: boolean;
  onToggle: () => void;
}

export default function ProductFilters({ isOpen, onToggle }: ProductFiltersProps) {
  const { state, dispatch } = useApp();

  const handleCategoryChange = (category: string) => {
    dispatch({ 
      type: 'SET_CATEGORY_FILTER', 
      payload: state.selectedCategory === category ? '' : category 
    });
  };

  const handleBrandChange = (brand: string) => {
    dispatch({ 
      type: 'SET_BRAND_FILTER', 
      payload: state.selectedBrand === brand ? '' : brand 
    });
  };

  const handlePriceRangeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(e.target.value);
    dispatch({ type: 'SET_PRICE_RANGE', payload: [0, value] });
  };

  const clearFilters = () => {
    dispatch({ type: 'RESET_FILTERS' });
  };

  const hasActiveFilters = state.selectedCategory || state.selectedBrand || state.priceRange[1] < 5000;

  return (
    <>
      {/* Mobile Filter Button */}
      <button
        onClick={onToggle}
        className="lg:hidden flex items-center space-x-2 px-4 py-2 bg-white border border-gray-300 rounded-lg shadow-sm hover:bg-gray-50 transition-colors"
      >
        <Filter className="h-4 w-4" />
        <span>Filters</span>
        {hasActiveFilters && (
          <span className="bg-teal-500 text-white text-xs px-2 py-1 rounded-full">
            Active
          </span>
        )}
      </button>

      {/* Filter Sidebar */}
      <div className={`
        fixed inset-y-0 left-0 z-50 w-80 bg-white shadow-xl transform transition-transform duration-300 lg:relative lg:transform-none lg:shadow-none lg:w-auto
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="flex items-center justify-between p-6 border-b lg:hidden">
          <h2 className="text-lg font-semibold">Filters</h2>
          <button onClick={onToggle} className="p-2 hover:bg-gray-100 rounded-lg">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6 space-y-8">
          {/* Clear Filters */}
          {hasActiveFilters && (
            <button
              onClick={clearFilters}
              className="text-teal-600 hover:text-teal-700 text-sm font-medium"
            >
              Clear all filters
            </button>
          )}

          {/* Categories */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">Categories</h3>
            <div className="space-y-2">
              {categories.map((category) => (
                <label key={category.id} className="flex items-center space-x-3 cursor-pointer">
                  <input
                    type="radio"
                    name="category"
                    checked={state.selectedCategory === category.id}
                    onChange={() => handleCategoryChange(category.id)}
                    className="text-teal-600 focus:ring-teal-500"
                  />
                  <span className="text-gray-700">{category.name}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Brands */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">Brands</h3>
            <div className="space-y-2">
              {brands.map((brand) => (
                <label key={brand} className="flex items-center space-x-3 cursor-pointer">
                  <input
                    type="radio"
                    name="brand"
                    checked={state.selectedBrand === brand}
                    onChange={() => handleBrandChange(brand)}
                    className="text-teal-600 focus:ring-teal-500"
                  />
                  <span className="text-gray-700">{brand}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Price Range */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">Price Range</h3>
            <div className="space-y-4">
              <div className="flex justify-between text-sm text-gray-600">
                <span>$0</span>
                <span>${state.priceRange[1].toLocaleString()}</span>
              </div>
              <input
                type="range"
                min="0"
                max="5000"
                value={state.priceRange[1]}
                onChange={handlePriceRangeChange}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
                style={{
                  background: `linear-gradient(to right, #14b8a6 0%, #14b8a6 ${(state.priceRange[1] / 5000) * 100}%, #e5e7eb ${(state.priceRange[1] / 5000) * 100}%, #e5e7eb 100%)`
                }}
              />
              <div className="text-center">
                <span className="text-sm text-gray-600">
                  Up to ${state.priceRange[1].toLocaleString()}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={onToggle}
        ></div>
      )}
    </>
  );
}