import { useState, useEffect } from 'react';
import { Hexagon, Menu, X } from 'lucide-react';
import { motion } from 'framer-motion';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur-sm border-b border-slate-200 shadow-sm py-3' : 'bg-transparent py-5'
        }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <img src="/favicon.ico" alt="PlaceCore Logo" className="w-8 h-8 rounded-lg shadow-sm" />
          <span className="text-xl font-bold text-slate-900 tracking-tight">PlaceCore</span>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          <a href="#features" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">Features</a>
          <a href="#compare" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">Compare</a>
          <a href="#how-it-works" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">How It Works</a>
          <a href="#benefits" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">Benefits</a>
        </nav>

        {/* Right CTA */}
        <div className="hidden md:flex items-center gap-6">
          <a href="#login" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">Login</a>
          <a
            href="#demo"
            className="bg-blue-600 text-white px-5 py-2.5 rounded-full text-sm font-medium hover:bg-blue-700 shadow-lg shadow-blue-600/30 transition-all"
          >
            Book a Demo
          </a>
        </div>

        {/* Mobile menu toggle */}
        <button
          className="md:hidden text-slate-900"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Nav */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-lg border-t border-slate-100 py-4 px-6 flex flex-col gap-4">
          <a href="#how-it-works" className="text-base font-medium text-slate-700" onClick={() => setMobileMenuOpen(false)}>How It Works</a>
          <a href="#features" className="text-base font-medium text-slate-700" onClick={() => setMobileMenuOpen(false)}>Features</a>
          <a href="#compare" className="text-base font-medium text-slate-700" onClick={() => setMobileMenuOpen(false)}>Compare</a>
          <a href="#benefits" className="text-base font-medium text-slate-700" onClick={() => setMobileMenuOpen(false)}>Benefits</a>
          <div className="h-px bg-slate-100 my-2"></div>
          <a href="#login" className="text-base font-medium text-slate-700" onClick={() => setMobileMenuOpen(false)}>Login</a>
          <a href="#demo" className="bg-blue-600 text-white text-center px-4 py-3 rounded-lg font-medium" onClick={() => setMobileMenuOpen(false)}>
            Book a Demo
          </a>
        </div>
      )}
    </header>
  );
};

export default Navbar;
