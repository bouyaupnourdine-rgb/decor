import React from 'react';
import { Mail, Phone, MapPin, Facebook, Instagram, Twitter, Heart } from 'lucide-react';

export default function WoodenFooter() {
  const categories = [
    'Living Room',
    'Dining Room',
    'Bathroom',
    'Bedroom',
    'Shelves',
    'Wall Decor',
    'Wooden Ideas'
  ];

  const quickLinks = [
    { name: 'About Us', href: '/about' },
    { name: 'Contact', href: '/contact' },
    { name: 'Blog', href: '/blog' },
    { name: 'Gallery', href: '/gallery' },
    { name: 'FAQ', href: '/faq' }
  ];

  const socialLinks = [
    { 
      icon: (props) => (
        <svg {...props} fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 0C5.373 0 0 5.372 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738.098.119.112.224.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.631-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12 0-6.628-5.373-12-12-12z"/>
        </svg>
      ), 
      href: '#', 
      color: 'hover:text-red-600', 
      label: 'Pinterest' 
    },
    { icon: Instagram, href: '#', color: 'hover:text-pink-600', label: 'Instagram' },
    { icon: Facebook, href: '#', color: 'hover:text-blue-600', label: 'Facebook' },
    { icon: Twitter, href: '#', color: 'hover:text-sky-500', label: 'Twitter' }
  ];

  return (
    <footer className="bg-gradient-to-b from-amber-900 via-amber-950 to-black text-amber-50">
      {/* Main Footer Content - Step 1 */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          
          {/* Brand Section */}
          <div className="space-y-6">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-amber-700 rounded-xl flex items-center justify-center shadow-lg">
                <span className="text-3xl">🪵</span>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-amber-100" style={{ fontFamily: 'Georgia, serif' }}>
                  Wooden Home
                </h3>
                <p className="text-amber-400 text-sm" style={{ fontFamily: 'Georgia, serif' }}>
                  Decor
                </p>
              </div>
            </div>
            <p className="text-amber-300 text-sm leading-relaxed">
              Bringing natural elegance and warmth to every corner of your home with handcrafted wooden furniture and decor.
            </p>
            
            {/* Social Links */}
            <div className="flex space-x-4 pt-2">
              {socialLinks.map((social, index) => {
                const IconComponent = social.icon;
                return (
                  <a
                    key={index}
                    href={social.href}
                    aria-label={social.label}
                    className={`bg-amber-800 hover:bg-amber-700 p-3 rounded-full transition-all duration-300 transform hover:scale-110 hover:-translate-y-1 shadow-lg ${social.color}`}
                  >
                    <IconComponent size={18} className="w-4 h-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Categories */}
          <div>
            <h4 className="text-xl font-bold text-amber-100 mb-6 flex items-center gap-2" style={{ fontFamily: 'Georgia, serif' }}>
              <span className="w-8 h-0.5 bg-rose-500"></span>
              Categories
            </h4>
            <ul className="space-y-3">
              {categories.map((category, index) => (
                <li key={index}>
                  <a
                    href={`#${category.toLowerCase().replace(' ', '-')}`}
                    className="text-amber-300 hover:text-rose-400 transition-colors duration-300 flex items-center group"
                  >
                    <span className="w-0 group-hover:w-3 h-0.5 bg-rose-500 transition-all duration-300 mr-0 group-hover:mr-2"></span>
                    {category}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xl font-bold text-amber-100 mb-6 flex items-center gap-2" style={{ fontFamily: 'Georgia, serif' }}>
              <span className="w-8 h-0.5 bg-rose-500"></span>
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-amber-300 hover:text-rose-400 transition-colors duration-300 flex items-center group"
                  >
                    <span className="w-0 group-hover:w-3 h-0.5 bg-rose-500 transition-all duration-300 mr-0 group-hover:mr-2"></span>
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-xl font-bold text-amber-100 mb-6 flex items-center gap-2" style={{ fontFamily: 'Georgia, serif' }}>
              <span className="w-8 h-0.5 bg-rose-500"></span>
              Contact Us
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-amber-300 hover:text-rose-400 transition-colors group">
                <MapPin size={20} className="flex-shrink-0 mt-0.5 group-hover:scale-110 transition-transform" />
                <span className="text-sm">123 Wooden Lane, Craft City, WD 12345</span>
              </li>
              <li className="flex items-start gap-3 text-amber-300 hover:text-rose-400 transition-colors group">
                <Phone size={20} className="flex-shrink-0 mt-0.5 group-hover:scale-110 transition-transform" />
                <span className="text-sm">+1 (555) 123-4567</span>
              </li>
              <li className="flex items-start gap-3 text-amber-300 hover:text-rose-400 transition-colors group">
                <Mail size={20} className="flex-shrink-0 mt-0.5 group-hover:scale-110 transition-transform" />
                <span className="text-sm">hello@woodenhomedecor.com</span>
              </li>
            </ul>

            {/* Newsletter */}
            <div className="mt-6">
              <p className="text-amber-300 text-sm mb-3">Subscribe to our newsletter</p>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Your email"
                  className="flex-1 px-4 py-2 rounded-full bg-amber-800 text-amber-100 placeholder-amber-400 border-2 border-amber-700 focus:outline-none focus:border-rose-500 transition-colors text-sm"
                />
                <button className="bg-gradient-to-r from-rose-600 to-rose-700 hover:from-rose-700 hover:to-rose-800 text-white px-6 py-2 rounded-full font-semibold text-sm shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300">
                  Join
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-amber-800"></div>

      {/* Legal Links - Step 2 */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col md:flex-row justify-center items-center gap-6 md:gap-8">
          <a
            href="/privacy"
            className="text-amber-400 hover:text-rose-400 transition-colors duration-300 text-sm font-medium"
          >
            Privacy Policy
          </a>
          <span className="hidden md:block text-amber-700">•</span>
          <a
            href="/terms"
            className="text-amber-400 hover:text-rose-400 transition-colors duration-300 text-sm font-medium"
          >
            Terms of Use
          </a>
          <span className="hidden md:block text-amber-700">•</span>
          <a
            href="/disclaimer"
            className="text-amber-400 hover:text-rose-400 transition-colors duration-300 text-sm font-medium"
          >
            Disclaimer
          </a>
          <span className="hidden md:block text-amber-700">•</span>
          <a
            href="/cookies"
            className="text-amber-400 hover:text-rose-400 transition-colors duration-300 text-sm font-medium"
          >
            Cookie Policy
          </a>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-amber-800"></div>

      {/* Copyright - Step 3 */}
      <div className="bg-black py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-amber-400 text-sm text-center md:text-left">
              © {new Date().getFullYear()} Wooden Home Decor. All rights reserved.
            </p>
            <p className="text-amber-500 text-sm flex items-center gap-2">
              Crafted with
              <Heart size={16} className="text-rose-500 fill-rose-500 animate-pulse" />
              by passionate artisans
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}