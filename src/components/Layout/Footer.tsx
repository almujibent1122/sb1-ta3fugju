import React from 'react';
import { Camera, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Camera className="h-8 w-8 text-teal-500" />
              <span className="text-2xl font-bold">FlexLens</span>
            </div>
            <p className="text-gray-400">
              Your trusted partner for professional photography and videography equipment.
            </p>
            <div className="text-sm text-gray-400">
              Capture Every Angle
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-teal-500 transition-colors">Products</a></li>
              <li><a href="#" className="hover:text-teal-500 transition-colors">Categories</a></li>
              <li><a href="#" className="hover:text-teal-500 transition-colors">Brands</a></li>
              <li><a href="#" className="hover:text-teal-500 transition-colors">Blog</a></li>
              <li><a href="#" className="hover:text-teal-500 transition-colors">Support</a></li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className="font-semibold mb-4">Customer Service</h3>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-teal-500 transition-colors">Contact Us</a></li>
              <li><a href="#" className="hover:text-teal-500 transition-colors">FAQ</a></li>
              <li><a href="#" className="hover:text-teal-500 transition-colors">Returns</a></li>
              <li><a href="#" className="hover:text-teal-500 transition-colors">Shipping</a></li>
              <li><a href="#" className="hover:text-teal-500 transition-colors">Warranty</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold mb-4">Contact Info</h3>
            <div className="space-y-3 text-gray-400">
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4 text-teal-500" />
                <span>1-800-FLEXLENS</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4 text-teal-500" />
                <span>support@flexlens.com</span>
              </div>
              <div className="flex items-start space-x-2">
                <MapPin className="h-4 w-4 text-teal-500 mt-1" />
                <span>123 Camera Street<br />Photography City, PC 12345</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            © 2024 FlexLens. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="text-gray-400 hover:text-teal-500 text-sm transition-colors">Privacy Policy</a>
            <a href="#" className="text-gray-400 hover:text-teal-500 text-sm transition-colors">Terms of Service</a>
            <a href="#" className="text-gray-400 hover:text-teal-500 text-sm transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}