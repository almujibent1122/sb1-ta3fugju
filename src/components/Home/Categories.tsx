import React from 'react';
import { Camera, Aperture, Plane, Lightbulb, Settings, ArrowRight } from 'lucide-react';

const iconMap = {
  Camera,
  Aperture,
  Plane,
  Lightbulb,
  Settings
};

interface CategoriesProps {
  onCategoryClick: (category: string) => void;
}

export default function Categories({ onCategoryClick }: CategoriesProps) {
  const categories = [
    {
      id: 'cameras',
      name: 'Cameras',
      icon: 'Camera',
      description: 'Professional DSLRs and mirrorless cameras',
      image: 'https://images.pexels.com/photos/243206/pexels-photo-243206.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      id: 'lenses',
      name: 'Lenses',
      icon: 'Aperture',
      description: 'Prime, zoom, and specialty lenses',
      image: 'https://images.pexels.com/photos/191039/pexels-photo-191039.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      id: 'drones',
      name: 'Drones',
      icon: 'Plane',
      description: 'Aerial photography and videography',
      image: 'https://images.pexels.com/photos/2876511/pexels-photo-2876511.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      id: 'lighting',
      name: 'Lighting',
      icon: 'Lightbulb',
      description: 'Studio and portable lighting solutions',
      image: 'https://images.pexels.com/photos/3785077/pexels-photo-3785077.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      id: 'accessories',
      name: 'Accessories',
      icon: 'Settings',
      description: 'Tripods, bags, filters, and more',
      image: 'https://images.pexels.com/photos/3785079/pexels-photo-3785079.jpeg?auto=compress&cs=tinysrgb&w=800'
    }
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Shop by Category
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Explore our comprehensive collection of photography and videography equipment
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
          {categories.slice(0, 3).map((category) => {
            const IconComponent = iconMap[category.icon as keyof typeof iconMap];
            return (
              <div
                key={category.id}
                onClick={() => onCategoryClick(category.id)}
                className="group relative bg-white rounded-2xl shadow-lg overflow-hidden cursor-pointer transform hover:scale-105 transition-all duration-300 hover:shadow-2xl"
              >
                <div className="aspect-w-16 aspect-h-12">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <div className="flex items-center space-x-3 mb-2">
                    <IconComponent className="h-8 w-8 text-teal-400" />
                    <h3 className="text-2xl font-bold">{category.name}</h3>
                  </div>
                  <p className="text-gray-200 mb-3">{category.description}</p>
                  <div className="flex items-center text-teal-400 font-semibold group-hover:text-teal-300">
                    Shop Now
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {categories.slice(3).map((category) => {
            const IconComponent = iconMap[category.icon as keyof typeof iconMap];
            return (
              <div
                key={category.id}
                onClick={() => onCategoryClick(category.id)}
                className="group relative bg-white rounded-2xl shadow-lg overflow-hidden cursor-pointer transform hover:scale-105 transition-all duration-300 hover:shadow-2xl"
              >
                <div className="aspect-w-16 aspect-h-12">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <div className="flex items-center space-x-3 mb-2">
                    <IconComponent className="h-8 w-8 text-teal-400" />
                    <h3 className="text-2xl font-bold">{category.name}</h3>
                  </div>
                  <p className="text-gray-200 mb-3">{category.description}</p>
                  <div className="flex items-center text-teal-400 font-semibold group-hover:text-teal-300">
                    Shop Now
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}