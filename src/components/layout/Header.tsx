import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Sun, Menu, X, Phone, MessageSquare } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';

const navItems = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Solutions', children: [
    { name: 'Residential', path: '/residential' },
    { name: 'Business', path: '/business' },
    { name: 'Backup Systems', path: '/battery' },
  ]},
  { name: 'Pricing', path: '/pricing' },
  { name: 'Projects', path: '/projects' },
  { name: 'FAQ', path: '/faq' },
  { name: 'Blog', path: '/blog' },
];

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  return (
    <header 
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        isScrolled ? 'bg-white shadow-md py-2' : 'bg-transparent py-4 text-white'
      )}
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="bg-solar-yellow p-1.5 rounded-lg group-hover:rotate-12 transition-transform duration-300">
              <Sun className="h-6 w-6 text-white" />
            </div>
            <span className={cn(
              "text-xl font-bold tracking-tight",
              !isScrolled && location.pathname === '/' ? 'text-white' : 'text-solar-blue'
            )}>
              Lekzy Solar
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navItems.map((item) => (
              <div key={item.name} className="relative group">
                {item.children ? (
                  <div className="flex items-center gap-1 cursor-default py-2 font-medium hover:text-solar-yellow transition-colors">
                    {item.name}
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                    </svg>
                    <div className="absolute top-full left-0 mt-1 w-48 bg-white border border-gray-100 shadow-xl rounded-xl py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform translate-y-2 group-hover:translate-y-0">
                      {item.children.map((child) => (
                        <Link
                          key={child.name}
                          to={child.path}
                          className="block px-4 py-2.5 text-gray-700 hover:bg-solar-yellow/10 hover:text-solar-blue transition-colors font-medium"
                        >
                          {child.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                ) : (
                  <Link
                    to={item.path}
                    className={cn(
                      'font-medium transition-colors hover:text-solar-yellow py-2',
                      location.pathname === item.path ? 'text-solar-yellow' : ''
                    )}
                  >
                    {item.name}
                  </Link>
                )}
              </div>
            ))}
            <Link 
              to="/contact" 
              className="bg-solar-yellow hover:bg-solar-orange text-white px-6 py-2.5 rounded-full font-bold transition-all transform hover:scale-105 shadow-lg shadow-solar-yellow/20"
            >
              Get Free Quote
            </Link>
          </nav>

          {/* Mobile Toggle */}
          <button 
            className="lg:hidden p-2"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-t border-gray-100 overflow-hidden"
          >
            <div className="container mx-auto px-4 py-6 flex flex-col gap-4">
              {navItems.map((item) => (
                <div key={item.name}>
                  {item.children ? (
                    <div className="flex flex-col gap-2">
                      <span className="text-gray-400 text-xs font-bold uppercase tracking-wider">{item.name}</span>
                      {item.children.map((child) => (
                        <Link
                          key={child.name}
                          to={child.path}
                          className="text-lg font-bold text-solar-blue py-1"
                        >
                          {child.name}
                        </Link>
                      ))}
                    </div>
                  ) : (
                    <Link
                      to={item.path}
                      className={cn(
                        'text-lg font-bold py-1 block',
                        location.pathname === item.path ? 'text-solar-yellow' : 'text-solar-blue'
                      )}
                    >
                      {item.name}
                    </Link>
                  )}
                </div>
              ))}
              <div className="flex flex-col gap-3 pt-4 border-t border-gray-100">
                <Link 
                  to="/contact" 
                  className="bg-solar-yellow text-white text-center py-4 rounded-xl font-bold"
                >
                  Get Free Quote
                </Link>
                <div className="flex grid grid-cols-2 gap-3">
                   <a href="tel:+2340000000" className="flex items-center justify-center gap-2 bg-gray-100 p-3 rounded-xl font-bold text-solar-blue">
                     <Phone size={18} /> Call
                   </a>
                   <a href="https://wa.me/2340000000" className="flex items-center justify-center gap-2 bg-solar-green text-white p-3 rounded-xl font-bold">
                     <MessageSquare size={18} /> WhatsApp
                   </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
