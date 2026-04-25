import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Send } from 'lucide-react';

export default function Contact() {
  return (
    <div className="w-full pt-20">
      {/* HEADER */}
      <section className="bg-white/5 py-16 border-b border-white/10 text-center px-4">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 font-heading">Get in Touch</h1>
        <p className="text-gray-400 max-w-2xl mx-auto">We're here to help make your stay perfect. Reach out to us anytime.</p>
      </section>

      <section className="py-20 container mx-auto px-4 max-w-7xl">
        <div className="grid md:grid-cols-2 gap-12">
          {/* INFO & MAP */}
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="space-y-8">
            <div>
              <h2 className="text-3xl font-bold mb-6 font-heading">Contact Information</h2>
              <ul className="space-y-6">
                <li className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center text-electric-blue shrink-0 border border-white/10">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold mb-1">Our Location</h4>
                    <p className="text-gray-400 leading-relaxed">
                      Paramount Golf Foreste,<br />
                      Zeta 1, Greater Noida,<br />
                      201310
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center text-electric-blue shrink-0 border border-white/10">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold mb-1">Phone Number</h4>
                    <a href="tel:+919541232576" className="text-gray-400 hover:text-electric-blue transition-colors inline-block">+91 95412 32576</a><br/>
                    <a href="https://wa.me/919541232576" target="_blank" rel="noopener noreferrer" className="text-green-400 hover:text-green-300 transition-colors inline-block text-sm mt-1">Chat on WhatsApp</a>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center text-electric-blue shrink-0 border border-white/10">
                    <Mail size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold mb-1">Email Address</h4>
                    <a href="mailto:contact@nexstays.co.in" className="text-gray-400 hover:text-electric-blue transition-colors">contact@nexstays.co.in</a>
                  </div>
                </li>
              </ul>
            </div>

            {/* MAP MOCKUP */}
            <div className="h-64 w-full rounded-2xl overflow-hidden glass border border-white/10 relative group">
              <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=2074&auto=format&fit=crop" className="w-full h-full object-cover grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500" alt="Map" />
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                 <MapPin className="text-electric-blue drop-shadow-[0_0_10px_rgba(0,174,239,0.8)]" size={48} />
              </div>
            </div>
          </motion.div>

          {/* FORM */}
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
            <div className="glass-dark p-8 md:p-10 rounded-2xl border border-white/10 shadow-2xl relative overflow-hidden">
               {/* Decorative glow */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-electric-blue/10 rounded-full blur-[100px] pointer-events-none" />
              
              <h2 className="text-2xl font-bold mb-6 font-heading">Send us a message</h2>
              <form className="space-y-6 relative z-10" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-300">First Name</label>
                    <input type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-electric-blue focus:outline-none transition-colors" placeholder="John" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-300">Last Name</label>
                    <input type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-electric-blue focus:outline-none transition-colors" placeholder="Doe" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-300">Email Address</label>
                  <input type="email" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-electric-blue focus:outline-none transition-colors" placeholder="john@example.com" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-300">Subject</label>
                  <input type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-electric-blue focus:outline-none transition-colors" placeholder="How can we help?" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-300">Message</label>
                  <textarea rows={5} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-electric-blue focus:outline-none transition-colors resize-none" placeholder="Your message here..."></textarea>
                </div>
                <button type="submit" className="w-full bg-electric-blue hover:bg-electric-blue-hover text-white py-4 rounded-xl font-bold transition-all hover:box-glow flex items-center justify-center gap-2 mt-4 text-lg">
                  <Send size={20} />
                  <span>Send Message</span>
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
