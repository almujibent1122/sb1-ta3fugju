import React from 'react';
import { Tag, Clock, ShoppingCart } from 'lucide-react';

interface OffersProps {
  onShopNow: () => void;
}

export default function Offers({ onShopNow }: OffersProps) {
  const offers = [
    {
      id: 1,
      title: 'New Year Sale',
      description: 'Up to 30% off on cameras and lenses',
      discount: '30%',
      code: 'NEWYEAR30',
      background: 'bg-gradient-to-r from-orange-500 to-red-600',
      icon: Tag
    },
    {
      id: 2,
      title: 'Flash Deal',
      description: 'Limited time offer on drone accessories',
      discount: '25%',
      code: 'FLASH25',
      background: 'bg-gradient-to-r from-teal-500 to-blue-600',
      icon: Clock
    }
  ];

  return (
    <section className="py-16 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Special Offers
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Don't miss out on these limited-time deals
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {offers.map((offer) => {
            const IconComponent = offer.icon;
            return (
              <div
                key={offer.id}
                className={`${offer.background} rounded-2xl p-8 text-white relative overflow-hidden group hover:scale-105 transition-transform duration-300`}
              >
                <div className="relative z-10">
                  <div className="flex items-center space-x-3 mb-4">
                    <IconComponent className="h-8 w-8" />
                    <h3 className="text-2xl font-bold">{offer.title}</h3>
                  </div>
                  
                  <p className="text-lg mb-6 opacity-90">{offer.description}</p>
                  
                  <div className="flex items-center justify-between mb-6">
                    <div className="text-4xl font-bold">{offer.discount} OFF</div>
                    <div className="bg-white/20 px-4 py-2 rounded-lg backdrop-blur-sm">
                      Code: <span className="font-bold">{offer.code}</span>
                    </div>
                  </div>
                  
                  <button
                    onClick={onShopNow}
                    className="flex items-center space-x-2 bg-white text-gray-900 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors group-hover:scale-105 transform duration-300"
                  >
                    <ShoppingCart className="h-5 w-5" />
                    <span>Shop Now</span>
                  </button>
                </div>
                
                {/* Decorative elements */}
                <div className="absolute -top-4 -right-4 w-24 h-24 bg-white/10 rounded-full"></div>
                <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-white/10 rounded-full"></div>
              </div>
            );
          })}
        </div>

        {/* Newsletter signup */}
        <div className="mt-16 bg-white rounded-2xl p-8 text-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            Never Miss a Deal
          </h3>
          <p className="text-gray-600 mb-6">
            Subscribe to our newsletter for exclusive offers and product updates
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
            />
            <button className="px-6 py-3 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors font-semibold">
              Subscribe
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}