import { Phone, CalendarCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import WhatsAppIcon from './WhatsAppIcon';

export default function FloatingActions() {
  // Indian WhatsApp Number format (+91)
  const WHATSAPP_LINK = "https://wa.me/919876543210";
  const PHONE_LINK = "tel:+919876543210";

  return (
    <>
      {/* Desktop Floating WhatsApp */}
      <a 
        href={WHATSAPP_LINK} 
        target="_blank" 
        rel="noopener noreferrer"
        className="hidden md:flex fixed bottom-8 right-8 w-14 h-14 bg-[#25D366] text-white rounded-full items-center justify-center shadow-[0_0_20px_rgba(37,211,102,0.4)] hover:scale-110 transition-transform z-50 group"
        aria-label="Chat on WhatsApp"
      >
        <WhatsAppIcon size={28} />
        <span className="absolute right-full mr-4 bg-white text-midnight-blue px-3 py-1.5 rounded-lg text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none shadow-lg">
          Chat with us
        </span>
      </a>

      {/* Desktop Floating Book Now (Left Side) */}
      <Link 
        to="/rooms"
        className="hidden md:flex fixed bottom-8 left-8 bg-electric-blue text-white px-6 py-3 rounded-full items-center gap-2 font-medium box-glow hover:scale-105 transition-transform z-50"
      >
        <CalendarCheck size={20} />
        <span>Book Now</span>
      </Link>

      {/* Mobile Sticky Bottom Bar */}
      <div className="md:hidden fixed bottom-0 left-0 w-full glass-dark border-t border-white/10 p-4 z-50 flex items-center justify-between gap-3 safe-area-bottom">
        <a 
          href={PHONE_LINK} 
          className="flex-1 flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white py-3 rounded-xl font-medium transition-colors border border-white/5"
        >
          <Phone size={18} />
          <span>Call</span>
        </a>
        <a 
          href={WHATSAPP_LINK} 
          target="_blank" 
          rel="noopener noreferrer"
          className="flex-1 flex items-center justify-center gap-2 bg-[#25D366] text-white py-3 rounded-xl font-medium transition-colors shadow-lg shadow-green-500/20"
        >
          <WhatsAppIcon size={18} />
          <span>WhatsApp</span>
        </a>
        <Link 
          to="/rooms"
          className="flex-[1.5] flex items-center justify-center gap-2 bg-electric-blue text-white py-3 rounded-xl font-medium transition-colors box-glow"
        >
          <CalendarCheck size={18} />
          <span>Book Now</span>
        </Link>
      </div>

      {/* Padding for mobile bottom bar */}
      <div className="h-20 md:hidden w-full shrink-0" />
    </>
  );
}
