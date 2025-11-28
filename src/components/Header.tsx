import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Close via overlay, link taps, and Escape key (no route effect)

  // Lock body scroll when menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMenuOpen]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
    };
  }, []);

  return (
    <header 
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between whitespace-nowrap border-b border-solid border-border-dark bg-background-dark/80 px-4 py-4 sm:px-8 md:px-16 lg:px-24 backdrop-blur-sm"
      style={{ fontFamily: "'Google Sans', sans-serif" }}
    >
      {/* Logo */}
      <Link to="/" className="flex items-center gap-3 text-white z-10" onClick={() => setIsMenuOpen(false)}>
        <span className="material-symbols-outlined text-primary text-2xl">diamond</span>
        <h2 className="text-white text-xl font-bold leading-tight tracking-[-0.015em]">AURA Jewels</h2>
      </Link>

      {/* Centered Navigation (Desktop) */}
      <nav className="hidden md:flex items-center gap-12 absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2">
        <Link className="text-white/80 hover:text-white text-sm font-medium leading-normal transition-colors" to="/hot-sellers">Hot Sellers</Link>
        <Link className="text-white/80 hover:text-white text-sm font-medium leading-normal transition-colors" to="/newly-added">Newly Added</Link>
        <Link className="text-white/80 hover:text-white text-sm font-medium leading-normal transition-colors" to="/about">About Us</Link>
        <Link className="text-white/80 hover:text-white text-sm font-medium leading-normal transition-colors" to="/contact">Contact</Link>
        <Link className="text-white/80 hover:text-white text-sm font-medium leading-normal transition-colors" to="/admin">Admin</Link>
      </nav>

      {/* Right Icons */}
      <div className="flex items-center gap-2 md:gap-4 z-10">
        <Link to="/cart" className="flex max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 w-10 bg-background-dark/40 text-white/80 hover:bg-background-dark/50 transition-colors">
          <span className="material-symbols-outlined text-xl">shopping_bag</span>
        </Link>
        <Link to="/sign-in" className="flex max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 w-10 bg-background-dark/40 text-white/80 hover:bg-background-dark/50 transition-colors">
          <span className="material-symbols-outlined text-xl">person</span>
        </Link>
        
        {/* Hamburger Menu Button */}
        <button 
          className="md:hidden flex items-center justify-center h-10 w-10 rounded-lg bg-background-dark/40 text-white/80 hover:bg-background-dark/50 transition-colors"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
          aria-expanded={isMenuOpen}
        >
          <span className="material-symbols-outlined text-xl">{isMenuOpen ? 'close' : 'menu'}</span>
        </button>
      </div>

      <div
        className={`absolute left-0 right-0 top-full bg-background-dark border-t border-border-dark md:hidden z-40 transition-all duration-300 ${isMenuOpen ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 -translate-y-4 pointer-events-none'}`}
        style={{ height: 'calc(100vh - 72px)' }}
        onClick={() => setIsMenuOpen(false)}
      >
        <nav className="flex h-full flex-col items-center justify-center gap-8 px-6" aria-label="Mobile navigation" onClick={(e) => e.stopPropagation()}>
          <Link className="text-white text-lg font-medium hover:text-white/80 transition-colors" to="/hot-sellers" onClick={() => setIsMenuOpen(false)}>Hot Sellers</Link>
          <Link className="text-white text-lg font-medium hover:text-white/80 transition-colors" to="/newly-added" onClick={() => setIsMenuOpen(false)}>Newly Added</Link>
          <Link className="text-white text-lg font-medium hover:text-white/80 transition-colors" to="/about" onClick={() => setIsMenuOpen(false)}>About Us</Link>
          <Link className="text-white text-lg font-medium hover:text-white/80 transition-colors" to="/contact" onClick={() => setIsMenuOpen(false)}>Contact</Link>
          <Link className="text-white text-lg font-medium hover:text-white/80 transition-colors" to="/admin" onClick={() => setIsMenuOpen(false)}>Admin</Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;
