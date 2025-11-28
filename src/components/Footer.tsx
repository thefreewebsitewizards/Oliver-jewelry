import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="w-full border-t border-border-dark mt-16 bg-background-dark text-white">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 md:px-10 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8">
          <div className="col-span-2 lg:col-span-1">
            <div className="flex items-center gap-3 text-white mb-4">
              <span className="material-symbols-outlined text-primary text-2xl">diamond</span>
              <h2 className="text-white text-xl font-bold leading-tight tracking-[-0.015em] font-serif">AURA Jewels</h2>
            </div>
            <p className="text-white/60 text-sm">Crafting timeless elegance for moments that matter.</p>
          </div>
          <div>
            <h3 className="text-white font-bold mb-4">Shop</h3>
            <ul className="space-y-3">
              <li><Link className="text-white/60 hover:text-white transition-colors" to="/hot-sellers">Hot Sellers</Link></li>
              <li><Link className="text-white/60 hover:text-white transition-colors" to="/newly-added">Newly Added</Link></li>
              <li><Link className="text-white/60 hover:text-white transition-colors" to="/about">About</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-white font-bold mb-4">About Us</h3>
            <ul className="space-y-3">
              <li><Link className="text-white/60 hover:text-white transition-colors" to="/about">Our Story</Link></li>
              <li><Link className="text-white/60 hover:text-white transition-colors" to="/about">Craftsmanship</Link></li>
              <li><Link className="text-white/60 hover:text-white transition-colors" to="/about">Sustainability</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-white font-bold mb-4">Support</h3>
            <ul className="space-y-3">
              <li><Link className="text-white/60 hover:text-white transition-colors" to="/contact">Contact Us</Link></li>
              <li><Link className="text-white/60 hover:text-white transition-colors" to="/about">FAQ</Link></li>
              <li><Link className="text-white/60 hover:text-white transition-colors" to="/contact">Shipping & Returns</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-border-dark text-center text-white/50 text-sm">
          <p>© 2024 AURA Jewels. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
