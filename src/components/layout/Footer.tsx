import React from 'react';
import { Link } from 'react-router-dom';
import { Sun, Facebook, Twitter, Instagram, Mail, Phone, MapPin, ArrowRight } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-solar-blue text-white pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center gap-2">
              <div className="bg-solar-yellow p-1.5 rounded-lg">
                <Sun className="h-6 w-6 text-white" />
              </div>
              <span className="text-2xl font-bold tracking-tight">Lekzy Solar</span>
            </Link>
            <p className="text-gray-300 leading-relaxed">
              Nigeria's trusted provider for reliable, cost-effective solar energy solutions. Powering homes and businesses with clean energy.
            </p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-solar-yellow transition-colors"><Facebook size={20} /></a>
              <a href="#" className="hover:text-solar-yellow transition-colors"><Twitter size={20} /></a>
              <a href="#" className="hover:text-solar-yellow transition-colors"><Instagram size={20} /></a>
            </div>
          </div>

          {/* Solutions */}
          <div>
            <h4 className="text-lg font-bold mb-6">Our Solutions</h4>
            <ul className="space-y-4">
              <li>
                <Link to="/residential" className="text-gray-300 hover:text-solar-yellow transition-colors flex items-center gap-2">
                  <ArrowRight size={14} /> Residential Solar
                </Link>
              </li>
              <li>
                <Link to="/business" className="text-gray-300 hover:text-solar-yellow transition-colors flex items-center gap-2">
                  <ArrowRight size={14} /> Business Solar
                </Link>
              </li>
              <li>
                <Link to="/battery" className="text-gray-300 hover:text-solar-yellow transition-colors flex items-center gap-2">
                  <ArrowRight size={14} /> Battery Backup
                </Link>
              </li>
              <li>
                <Link to="/pricing" className="text-gray-300 hover:text-solar-yellow transition-colors flex items-center gap-2">
                  <ArrowRight size={14} /> Solar Packages
                </Link>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-6">Quick Links</h4>
            <ul className="space-y-4">
              <li><Link to="/about" className="text-gray-300 hover:text-solar-yellow transition-colors">About Us</Link></li>
              <li><Link to="/projects" className="text-gray-300 hover:text-solar-yellow transition-colors">Our Projects</Link></li>
              <li><Link to="/faq" className="text-gray-300 hover:text-solar-yellow transition-colors">Solar FAQ</Link></li>
              <li><Link to="/blog" className="text-gray-300 hover:text-solar-yellow transition-colors">Solar Blog</Link></li>
              <li><Link to="/contact" className="text-gray-300 hover:text-solar-yellow transition-colors">Get a Quote</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-bold mb-6">Contact Us</h4>
            <ul className="space-y-6">
              <li className="flex gap-3">
                <MapPin className="text-solar-yellow shrink-0" size={20} />
                <span className="text-gray-300">Lagos, Nigeria (Serving Nationwide)</span>
              </li>
              <li className="flex gap-3">
                <Phone className="text-solar-yellow shrink-0" size={20} />
                <span className="text-gray-300">+234 XXX XXX XXXX</span>
              </li>
              <li className="flex gap-3">
                <Mail className="text-solar-yellow shrink-0" size={20} />
                <span className="text-gray-300">info@lekzysolar.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
          <p>© {currentYear} Lekzy Solar. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
