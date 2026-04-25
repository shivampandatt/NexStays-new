import { motion } from 'motion/react';
import { Target, Lightbulb, Users as UsersIcon, ShieldCheck } from 'lucide-react';

export default function About() {
  return (
    <div className="w-full pt-20">
      {/* HEADER */}
      <section className="bg-white/5 py-16 border-b border-white/10 text-center px-4">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 font-heading">Our Story</h1>
        <p className="text-gray-400 max-w-2xl mx-auto">Redefining modern hospitality through innovation, comfort, and exceptional service.</p>
      </section>

      {/* BRAND STORY */}
      <section className="py-20 container mx-auto px-4 max-w-6xl">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <h2 className="text-3xl font-bold mb-6 font-heading">The Nexstays Journey</h2>
            <p className="text-gray-300 leading-relaxed mb-4">
              Founded in 2020, Nexstays began with a simple idea: what if your hotel room was as smart as your phone? We saw a gap in the hospitality industry between luxury comfort and modern technology.
            </p>
            <p className="text-gray-300 leading-relaxed">
              Today, we operate across multiple prime locations, offering completely contactless check-ins, app-controlled room environments, and a dedicated digital concierge team, all while maintaining the warmth and luxury of premium hospitality.
            </p>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative h-80 md:h-[400px] rounded-2xl overflow-hidden glass border border-white/10 p-2">
            <img src="https://images.unsplash.com/photo-1542314831-c6a4d14d8373?q=80&w=2670&auto=format&fit=crop" className="w-full h-full object-cover rounded-xl" alt="Lobby" />
          </motion.div>
        </div>
      </section>

      {/* MISSION & VISION */}
      <section className="py-20 bg-white/5 border-y border-white/10">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12">
            <div className="glass-dark p-8 rounded-2xl border border-white/10">
              <div className="w-12 h-12 bg-electric-blue/20 text-electric-blue rounded-xl flex items-center justify-center mb-6">
                <Target size={24} />
              </div>
              <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
              <p className="text-gray-400 leading-relaxed">
                To transform the travel experience by seamlessly integrating advanced technology with premium comfort, giving our guests complete control over their stay.
              </p>
            </div>
            <div className="glass-dark p-8 rounded-2xl border border-white/10">
              <div className="w-12 h-12 bg-soft-gold/20 text-soft-gold rounded-xl flex items-center justify-center mb-6">
                <Lightbulb size={24} />
              </div>
              <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
              <p className="text-gray-400 leading-relaxed">
                To become the global standard for smart hospitality, where every traveler experiences the perfect harmony of digital convenience and human connection.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* MORE ABOUT IMAGES */}
      <section className="py-20 container mx-auto px-4 max-w-6xl">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <img src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=2070&auto=format&fit=crop" className="w-full h-48 object-cover rounded-xl" alt="Room" />
            <img src="https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=1974&auto=format&fit=crop" className="w-full h-48 object-cover rounded-xl" alt="Lobby" />
            <img src="https://kommodo.ai/i/bdizPPGKCw9ABuGe19cj" className="w-full h-48 object-cover rounded-xl" alt="Lounge" />
            <img src="https://images.unsplash.com/photo-1631049307264-da0ec9d70304?q=80&w=2070&auto=format&fit=crop" className="w-full h-48 object-cover rounded-xl" alt="Detail" />
        </div>
      </section>
    </div>
  );
}
