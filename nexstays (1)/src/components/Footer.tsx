import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Youtube, MapPin, Phone, Mail } from 'lucide-react';
import Logo from './Logo';

export default function Footer() {
  return (
    <footer className="bg-[#050D1A] border-t border-white/10 pt-16 pb-8 text-gray-300">
      <div className="container mx-auto px-4 md:px-8 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center gap-2 group inline-flex">
              <Logo className="w-10 h-10 object-contain drop-shadow-[0_0_8px_rgba(0,174,239,0.4)]" />
              <span className="font-heading font-bold text-xl tracking-wide text-white group-hover:text-electric-blue transition-colors">
                NEXSTAYS
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-gray-400">
              Tech-driven premium stays for modern travelers. Experience the perfect blend of smart amenities and exceptional hospitality.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-electric-blue hover:text-white transition-colors">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-electric-blue hover:text-white transition-colors">
                <Twitter size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-electric-blue hover:text-white transition-colors">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-electric-blue hover:text-white transition-colors">
                <Youtube size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-bold text-white mb-6 text-lg">Quick Links</h4>
            <ul className="space-y-4">
              <li><Link to="/about" className="hover:text-electric-blue transition-colors text-sm">About Us</Link></li>
              <li><Link to="/rooms" className="hover:text-electric-blue transition-colors text-sm">Our Rooms</Link></li>
              <li><Link to="/gallery" className="hover:text-electric-blue transition-colors text-sm">Gallery</Link></li>
              <li><Link to="/contact" className="hover:text-electric-blue transition-colors text-sm">Contact</Link></li>
              <li><a href="#" className="hover:text-electric-blue transition-colors text-sm">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-electric-blue transition-colors text-sm">Terms of Service</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-heading font-bold text-white mb-6 text-lg">Location & Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-4">
                <MapPin className="text-soft-gold shrink-0 mt-1" size={20} />
                <span className="text-sm text-gray-400">
                  Paramount Golf Foreste,<br />
                  Zeta 1, Greater Noida,<br />
                  201310
                </span>
              </li>
              <li className="flex items-center gap-4">
                <Phone className="text-soft-gold shrink-0" size={20} />
                <a href="tel:+919541232576" className="text-sm hover:text-electric-blue transition-colors">
                  +91 95412 32576
                </a>
              </li>
              <li className="flex items-center gap-4">
                <Mail className="text-soft-gold shrink-0" size={20} />
                <a href="mailto:contact@nexstays.co.in" className="text-sm hover:text-electric-blue transition-colors">
                  contact@nexstays.co.in
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-heading font-bold text-white mb-6 text-lg">Newsletter</h4>
            <p className="text-sm text-gray-400 mb-4">
              Subscribe to get special offers, free giveaways, and updates.
            </p>
            <form className="flex flex-col gap-3">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-electric-blue transition-colors w-full text-white"
              />
              <button 
                type="submit" 
                className="bg-electric-blue hover:bg-electric-blue-hover text-white px-4 py-3 rounded-lg text-sm font-medium transition-colors w-full"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-500">
            &copy; {new Date().getFullYear()} Nexstays. All rights reserved.
          </p>
          <div className="flex gap-4 text-sm text-gray-500">
             <span className="flex items-center gap-1">Designed with <span className="text-electric-blue">♥</span></span>
          </div>
        </div>
      </div>
    </footer>
  );
}
