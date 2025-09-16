import { Product } from '../types';

export const products: Product[] = [
  {
    id: '1',
    name: 'Canon EOS R6 Mark II',
    price: 2499,
    originalPrice: 2799,
    category: 'cameras',
    brand: 'Canon',
    image: 'https://images.pexels.com/photos/243206/pexels-photo-243206.jpeg?auto=compress&cs=tinysrgb&w=800',
    images: [
      'https://images.pexels.com/photos/243206/pexels-photo-243206.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/821643/pexels-photo-821643.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    description: 'Professional full-frame mirrorless camera with exceptional image quality and advanced autofocus system.',
    features: ['24.2MP Full-Frame CMOS Sensor', 'DIGIC X Image Processor', '4K 60p Video Recording', 'In-Body Image Stabilization'],
    inStock: true,
    rating: 4.8,
    reviewCount: 156,
    isSale: true
  },
  {
    id: '2',
    name: 'Sony FX3 Cinema Camera',
    price: 3898,
    category: 'cameras',
    brand: 'Sony',
    image: 'https://images.pexels.com/photos/821652/pexels-photo-821652.jpeg?auto=compress&cs=tinysrgb&w=800',
    images: [
      'https://images.pexels.com/photos/821652/pexels-photo-821652.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    description: 'Compact full-frame cinema camera designed for professional video production.',
    features: ['10.2MP Full-Frame Exmor R CMOS', '4K 120p Recording', 'S-Cinetone Color Science', '15+ Stops Dynamic Range'],
    inStock: true,
    rating: 4.9,
    reviewCount: 89,
    isNew: true
  },
  {
    id: '3',
    name: 'Canon RF 24-70mm f/2.8L IS USM',
    price: 2299,
    category: 'lenses',
    brand: 'Canon',
    image: 'https://images.pexels.com/photos/191039/pexels-photo-191039.jpeg?auto=compress&cs=tinysrgb&w=800',
    images: [
      'https://images.pexels.com/photos/191039/pexels-photo-191039.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    description: 'Professional standard zoom lens with image stabilization and weather sealing.',
    features: ['f/2.8 Constant Aperture', '5-Stop Image Stabilization', 'Weather Sealed Design', 'Nano USM Motor'],
    inStock: true,
    rating: 4.7,
    reviewCount: 203
  },
  {
    id: '4',
    name: 'DJI Mini 3 Pro',
    price: 759,
    originalPrice: 799,
    category: 'drones',
    brand: 'DJI',
    image: 'https://images.pexels.com/photos/2876511/pexels-photo-2876511.jpeg?auto=compress&cs=tinysrgb&w=800',
    images: [
      'https://images.pexels.com/photos/2876511/pexels-photo-2876511.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    description: 'Ultra-lightweight drone with 4K/60fps video and intelligent flight modes.',
    features: ['4K/60fps Video', '34-min Flight Time', 'Tri-Directional Obstacle Sensing', 'ActiveTrack 4.0'],
    inStock: true,
    rating: 4.6,
    reviewCount: 432,
    isSale: true
  },
  {
    id: '5',
    name: 'Godox AD300Pro',
    price: 449,
    category: 'lighting',
    brand: 'Godox',
    image: 'https://images.pexels.com/photos/3785077/pexels-photo-3785077.jpeg?auto=compress&cs=tinysrgb&w=800',
    images: [
      'https://images.pexels.com/photos/3785077/pexels-photo-3785077.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    description: 'Portable flash with TTL autoflash and high-speed sync capabilities.',
    features: ['300Ws Power Output', 'TTL Autoflash', 'High-Speed Sync', 'Built-in Godox X System'],
    inStock: true,
    rating: 4.5,
    reviewCount: 167
  },
  {
    id: '6',
    name: 'Peak Design Capture Clip',
    price: 79.95,
    category: 'accessories',
    brand: 'Peak Design',
    image: 'https://images.pexels.com/photos/3785079/pexels-photo-3785079.jpeg?auto=compress&cs=tinysrgb&w=800',
    images: [
      'https://images.pexels.com/photos/3785079/pexels-photo-3785079.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    description: 'Secure camera clip for belt, backpack, or strap attachment.',
    features: ['Quick-Release System', 'Universal Compatibility', 'Weatherproof Design', 'Low-Profile Mount'],
    inStock: true,
    rating: 4.8,
    reviewCount: 891
  }
];

export const categories = [
  { id: 'cameras', name: 'Cameras', icon: 'Camera' },
  { id: 'lenses', name: 'Lenses', icon: 'Aperture' },
  { id: 'drones', name: 'Drones', icon: 'Plane' },
  { id: 'lighting', name: 'Lighting', icon: 'Lightbulb' },
  { id: 'accessories', name: 'Accessories', icon: 'Settings' }
];

export const brands = ['Canon', 'Sony', 'Nikon', 'DJI', 'Godox', 'Peak Design', 'Manfrotto', 'Rode'];