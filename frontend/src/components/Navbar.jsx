import { useState, useEffect } from 'react';
import { Hexagon, Menu, X } from 'lucide-react';
import Logo from './logo.jsx';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header
      className="sticky top-0 w-full z-[1000] bg-white border-b border-slate-100 py-3 sm:py-4 shadow-sm"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <Logo size={28} className="rounded-lg" />
          <span className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">PlaceCore</span>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-6 xl:gap-8">
          {[
            { name: 'Features', href: '#features' },
            { name: 'Compare', href: '#compare' },
            { name: 'How It Works', href: '#how-it-works' },
<<<<<<< HEAD
            { name: 'Benefits', href: '#benefits' },
            { name: 'About Us', href: '/about.html' },
            { name: 'Contact', href: '/contact.html' }
=======
            { name: 'Benefits', href: '#benefits' }
>>>>>>> d060810140a3e97bbb2341e4ddd0a4a16820a2ab
          ].map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="text-sm font-semibold text-slate-600 hover:text-blue-600 transition-colors"
            >
              {item.name}
            </a>
          ))}
        </nav>

        {/* Right CTA */}
        <div className="hidden lg:flex items-center gap-6">
<<<<<<< HEAD
=======
          <a href="#login" className="text-sm font-semibold text-slate-600 hover:text-blue-600 transition-colors">Login</a>
>>>>>>> d060810140a3e97bbb2341e4ddd0a4a16820a2ab
          <a
            href="#demo"
            className="bg-blue-600 text-white px-5 py-2.5 rounded-full text-sm font-bold hover:bg-blue-700 shadow-md transition-all active:scale-95"
          >
            Book a Demo
          </a>
        </div>

        {/* Mobile menu toggle */}
        <button
          className="lg:hidden p-2 -mr-2 text-slate-900 transition-colors"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Nav Dropdown - Pushes content */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.04, 0.62, 0.23, 0.98] }}
            className="lg:hidden bg-white overflow-hidden"
          >
            <div className="p-6 flex flex-col gap-6">
              <nav className="flex flex-col gap-1">
                {[
                  { name: 'Features', href: '#features' },
                  { name: 'Compare', href: '#compare' },
                  { name: 'How It Works', href: '#how-it-works' },
<<<<<<< HEAD
                  { name: 'Benefits', href: '#benefits' },
                  { name: 'About Us', href: '/about.html' },
                  { name: 'Contact', href: '/contact.html' }
=======
                  { name: 'Benefits', href: '#benefits' }
>>>>>>> d060810140a3e97bbb2341e4ddd0a4a16820a2ab
                ].map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    className="text-base font-semibold text-slate-600 hover:text-blue-600 py-3 transition-colors"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item.name}
                  </a>
                ))}
              </nav>

              <div className="flex flex-col gap-4 pt-4 border-t border-slate-50">
                <a
<<<<<<< HEAD
=======
                  href="#login"
                  className="text-base font-semibold text-slate-900 hover:text-blue-600 transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Login
                </a>
                <a
>>>>>>> d060810140a3e97bbb2341e4ddd0a4a16820a2ab
                  href="#demo"
                  className="bg-blue-600 text-white text-center py-3.5 rounded-xl font-bold text-base shadow-lg shadow-blue-600/20 active:scale-[0.98] transition-all"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Book a Demo
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};


export default Navbar;
