import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Calendar, Users, Search, Star, StarHalf, MapPin, Building2, Wifi, ShieldCheck, Sparkles, Clock, CheckCircle2, ArrowRight, Coffee, Tv } from 'lucide-react';
import { cn } from '../lib/utils';

export default function Home() {
  return (
    <div className="w-full">
      {/* HERO SECTION */}
      <section className="relative min-h-[560px] flex items-center pt-20 px-4 md:px-12 mb-20 overflow-hidden">
        <div className="container mx-auto max-w-7xl relative z-20 flex flex-col lg:flex-row items-center gap-12">
          {/* Text Content */}
          <div className="w-full lg:w-1/2 z-10 pt-10 lg:pt-0">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 mb-6">
                <span className="w-2 h-2 rounded-full bg-[#C8A96A] animate-pulse"></span>
                <span className="text-[10px] uppercase tracking-widest text-[#C8A96A] font-bold">Premium Smart Hospitality</span>
              </div>
              <h1 className="text-5xl md:text-7xl font-extrabold leading-[1.1] mb-6">
                Stay Smart. <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-electric-blue to-soft-gold">Stay Nexstays.</span>
              </h1>
              <p className="text-lg text-white/60 mb-10 max-w-md font-body">
                Tech-driven premium stays curated for the modern traveler. Experience seamless luxury with our smart-check systems.
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <Link to="/rooms" className="px-8 py-4 bg-electric-blue hover:bg-electric-blue-hover text-white rounded-xl font-bold flex items-center gap-2 group transition-all">
                  Explore Rooms
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link to="/gallery" className="px-8 py-4 bg-white/5 border border-white/10 hover:bg-white/10 rounded-xl font-bold transition-all text-white">
                  Virtual Tour
                </Link>
              </div>
            </motion.div>
          </div>

          {/* Image Composition */}
          <div className="w-full lg:w-1/2 h-[400px] lg:h-[500px] relative hidden md:block">
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="absolute top-1/2 right-0 -translate-y-1/2 w-full max-w-[520px] h-[380px] rounded-3xl overflow-hidden border border-white/10 shadow-2xl"
            >
               <div className="absolute inset-0 bg-gradient-to-t from-[#0A1A2F] via-transparent to-transparent z-10"></div>
               <img src="https://images.unsplash.com/photo-1542314831-c6a4d14d8373?q=80&w=2670&auto=format&fit=crop" className="w-full h-full object-cover" alt="Hero" />
               <div className="absolute bottom-6 left-6 z-20">
                  <p className="text-soft-gold text-xs font-bold uppercase tracking-widest mb-1">Signature Suite</p>
                  <h3 className="text-xl font-bold font-heading text-white">The Grand Horizon</h3>
               </div>
            </motion.div>
            <div className="absolute top-[70%] right-[380px] w-48 h-48 bg-electric-blue/20 rounded-full blur-[60px]"></div>
          </div>
        </div>

        {/* BOOKING WIDGET (Absolute positioned like immersive UI) */}
        <div className="hidden lg:flex absolute bottom-[-40px] left-1/2 -translate-x-1/2 w-[90%] max-w-5xl h-32 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl items-center px-10 shadow-2xl z-30">
          <div className="flex-1 border-r border-white/10 py-2">
            <p className="text-[10px] uppercase tracking-widest text-white/40 mb-1 font-bold">Check-In</p>
            <div className="flex items-center gap-3">
              <span className="text-xl font-bold">Oct 24, 2024</span>
              <Calendar className="w-4 h-4 text-electric-blue" />
            </div>
          </div>
          <div className="flex-1 border-r border-white/10 px-10 py-2">
            <p className="text-[10px] uppercase tracking-widest text-white/40 mb-1 font-bold">Check-Out</p>
            <div className="flex items-center gap-3">
              <span className="text-xl font-bold">Oct 28, 2024</span>
              <Calendar className="w-4 h-4 text-electric-blue" />
            </div>
          </div>
          <div className="flex-1 px-10 py-2">
            <p className="text-[10px] uppercase tracking-widest text-white/40 mb-1 font-bold">Guests</p>
            <div className="flex items-center gap-3">
              <span className="text-xl font-bold">02 Adults</span>
              <Users className="w-4 h-4 text-electric-blue" />
            </div>
          </div>
          <button className="bg-electric-blue text-white px-10 h-16 rounded-xl font-bold text-lg hover:shadow-[0_0_30px_rgba(0,174,239,0.4)] transition-all uppercase">
            Search Availability
          </button>
        </div>
      </section>

      {/* MOBILE WIDGET */}
      <section className="relative z-30 mt-8 mb-16 container mx-auto px-4 lg:hidden">
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-4 md:p-8 shadow-2xl">
          <div className="flex flex-col md:flex-row gap-4 items-end">
            <div className="w-full md:flex-1 space-y-2">
              <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider ml-1">Check-in</label>
              <div className="relative">
                <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <input type="date" className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white focus:border-electric-blue focus:outline-none transition-colors [color-scheme:dark]" />
              </div>
            </div>
            <div className="w-full md:flex-1 space-y-2">
              <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider ml-1">Check-out</label>
              <div className="relative">
                <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <input type="date" className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white focus:border-electric-blue focus:outline-none transition-colors [color-scheme:dark]" />
              </div>
            </div>
            <div className="w-full md:flex-1 space-y-2">
              <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider ml-1">Guests</label>
              <div className="relative">
                <Users className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <select className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white focus:border-electric-blue focus:outline-none transition-colors appearance-none">
                  <option value="1" className="bg-midnight-blue">1 Guest</option>
                  <option value="2" className="bg-midnight-blue">2 Guests</option>
                  <option value="3" className="bg-midnight-blue">3 Guests</option>
                  <option value="4" className="bg-midnight-blue">4+ Guests</option>
                </select>
              </div>
            </div>
            <div className="w-full md:w-auto">
              <button className="w-full md:w-auto bg-electric-blue hover:bg-electric-blue-hover text-white px-8 py-3.5 rounded-xl font-medium transition-all hover:box-glow flex items-center justify-center gap-2 h-[50px]">
                <Search size={20} />
                <span>Search</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST STRIP */}
      <section className="mt-8 mb-20 lg:mt-24 border-y border-white/5">
        <div className="flex flex-wrap lg:flex-nowrap items-center justify-center lg:justify-between px-4 lg:px-12 py-8 max-w-[1440px] mx-auto gap-8">
          <div className="flex items-center gap-4 lg:gap-8 justify-center flex-wrap">
            <div className="flex flex-col text-center lg:text-left">
              <span className="text-2xl font-bold text-electric-blue">4.8<span className="text-sm text-white/40 font-normal ml-1">/5</span></span>
              <span className="text-[10px] uppercase tracking-tighter text-white/40">Guest Rating</span>
            </div>
            <div className="w-px h-8 bg-white/10 hidden lg:block"></div>
            <div className="flex flex-col text-center lg:text-left">
              <span className="text-2xl font-bold">25000+</span>
              <span className="text-[10px] uppercase tracking-tighter text-white/40">Happy Stays</span>
            </div>
            <div className="w-px h-8 bg-white/10 hidden lg:block"></div>
            <div className="flex flex-col text-center lg:text-left">
              <span className="text-2xl font-bold text-soft-gold">12</span>
              <span className="text-[10px] uppercase tracking-tighter text-white/40">Prime Cities</span>
            </div>
          </div>
          <div className="hidden md:flex items-center justify-center gap-8 lg:gap-12 opacity-50 grayscale flex-wrap">
            <span className="font-black text-lg lg:text-xl italic">Booking.com</span>
            <span className="font-black text-lg lg:text-xl italic">MakeMyTrip</span>
            <span className="font-black text-lg lg:text-xl italic">Agoda</span>
          </div>
        </div>
      </section>

      {/* AMENITIES */}
      <section className="py-24 container mx-auto px-4 max-w-7xl border-b border-white/5">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-sm font-bold text-electric-blue tracking-widest uppercase mb-3">Everything You Need</h2>
          <h3 className="text-4xl font-bold">Premium Amenities</h3>
        </div>
        <div className="flex flex-wrap justify-center gap-4 md:gap-6">
           {[ 
             {name: 'Smart Access', icon: <Search/>}, 
             {name: 'High-speed Wi-Fi', icon: <Wifi/>}, 
             {name: 'Premium Bedding', icon: <Sparkles/>},
             {name: 'Digital Concierge', icon: <Clock/>},
             {name: 'Lounge Access', icon: <Coffee/>},
             {name: 'Smart TV', icon: <Tv/>}
           ].map((item,i) => (
             <div key={i} className="flex flex-col items-center gap-3 glass-dark w-32 md:w-40 p-6 rounded-2xl hover:bg-white/10 transition-colors border border-white/5">
               <div className="text-soft-gold">{item.icon}</div>
               <div className="text-sm font-medium text-center">{item.name}</div>
             </div>
           ))}
        </div>
      </section>

      {/* ABOUT PREVIEW */}
      <section className="py-24 container mx-auto px-4 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-3xl overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=1974&auto=format&fit=crop" 
                alt="Modern Hotel Lobby" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-8 -right-8 glass-dark p-6 rounded-2xl hidden md:block border border-white/10 shadow-2xl">
              <div className="font-heading font-bold text-4xl text-soft-gold mb-1">5+</div>
              <div className="text-sm text-gray-300">Years of Excellence</div>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-sm font-bold text-electric-blue tracking-widest uppercase mb-3">About Nexstays</h2>
            <h3 className="text-4xl md:text-5xl font-bold mb-6">Redefining modern hospitality.</h3>
            <p className="text-gray-400 text-lg mb-8 leading-relaxed">
              We blend cutting-edge technology with unparalleled comfort to create a seamless stay experience. Whether you're traveling for business or leisure, our smart rooms anticipate your needs, ensuring you can focus on what matters most.
            </p>
            <ul className="space-y-4 mb-10">
              {['Contactless Smart Check-in', 'Premium Mattress & Linens', 'High-Speed Enterprise Wi-Fi', 'Fully Furnished Rooms'].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-gray-300">
                  <CheckCircle2 className="text-electric-blue flex-shrink-0" size={20} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <Link to="/about" className="inline-flex items-center gap-2 text-electric-blue font-medium hover:gap-4 transition-all">
              <span>Learn More About Us</span>
              <ArrowRight size={20} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ROOMS SHOWCASE */}
      <section className="py-24 bg-white/5">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div>
              <h2 className="text-sm font-bold text-electric-blue tracking-widest uppercase mb-3">Our Accommodations</h2>
              <h3 className="text-4xl font-bold">Featured Rooms</h3>
            </div>
            <Link to="/rooms" className="glass hover:bg-white/10 px-6 py-2.5 rounded-full font-medium transition-colors text-sm border border-white/20">
              View All Rooms
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { name: 'Fully Furnished Room (BnB)', price: 1995, img: 'https://images.unsplash.com/photo-1522771731535-6eaa898a1a45?q=80&w=2070&auto=format&fit=crop', features: ['Fully Furnished', 'Cozy Vibe', 'City View'] },
              { name: 'Smart Deluxe Room', price: 2495, img: 'https://kommodo.ai/i/bdizPPGKCw9ABuGe19cj', features: ['King Bed', 'City View', 'Smart Controls'] },
              { name: 'Premium Suite', price: 3495, img: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=2070&auto=format&fit=crop', features: ['Living Area', 'Ocean View', 'Lounge Access'] },
              { name: 'Executive Studio', price: 2995, img: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?q=80&w=2070&auto=format&fit=crop', features: ['Work Desk', 'Balcony', 'Mini Bar'] },
            ].slice(0, 3).map((room, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group rounded-2xl overflow-hidden glass-dark border border-white/10 hover:border-electric-blue/50 transition-all duration-300"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors z-10" />
                  <img src={room.img} alt={room.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute top-4 right-4 z-20 bg-midnight-blue/80 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/10">
                    <span className="font-bold text-soft-gold">₹{room.price}</span>
                    <span className="text-xs text-gray-300">/night</span>
                  </div>
                </div>
                <div className="p-6">
                  <h4 className="text-xl font-bold mb-3 group-hover:text-electric-blue transition-colors">{room.name}</h4>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {room.features.map((feat, j) => (
                      <span key={j} className="text-xs px-2.5 py-1 rounded-md bg-white/5 text-gray-300 border border-white/5">
                        {feat}
                      </span>
                    ))}
                  </div>
                  <Link to="/rooms" className="w-full block text-center border border-electric-blue text-electric-blue hover:bg-electric-blue hover:text-white py-2.5 rounded-lg font-medium transition-all hover:box-glow">
                    View Details
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* GALLERY PREVIEW */}
      <section className="py-24 bg-white/5">
        <div className="container mx-auto px-4 max-w-7xl text-center">
           <h2 className="text-sm font-bold text-electric-blue tracking-widest uppercase mb-3">Gallery</h2>
           <h3 className="text-4xl font-bold mb-12">Experience Nexstays</h3>
           <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
              <img src="https://kommodo.ai/i/bdizPPGKCw9ABuGe19cj" className="w-full h-48 object-cover rounded-xl" alt="Gallery 1" />
              <img src="https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=1974&auto=format&fit=crop" className="w-full h-48 object-cover rounded-xl" alt="Gallery 2" />
              <img src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=2070&auto=format&fit=crop" className="w-full h-48 object-cover rounded-xl hidden md:block" alt="Gallery 3" />
              <img src="https://images.unsplash.com/photo-1631049307264-da0ec9d70304?q=80&w=2070&auto=format&fit=crop" className="w-full h-48 object-cover rounded-xl hidden md:block" alt="Gallery 4" />
           </div>
           <Link to="/gallery" className="inline-flex glass hover:bg-white/10 px-8 py-3 rounded-full font-medium transition-colors border border-white/20">
             View Full Gallery
           </Link>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-24 container mx-auto px-4 max-w-7xl">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-sm font-bold text-electric-blue tracking-widest uppercase mb-3">The Nexstays Difference</h2>
          <h3 className="text-4xl font-bold">Why Choose Us</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { icon: <Search className="w-8 h-8" />, title: 'Smart Check-in', desc: 'Bypass the front desk with our seamless mobile app check-in.' },
            { icon: <ShieldCheck className="w-8 h-8" />, title: 'Hygienic Rooms', desc: 'Hospital-grade cleaning protocols for your peace of mind.' },
            { icon: <Wifi className="w-8 h-8" />, title: 'Fast Wi-Fi', desc: 'Enterprise-grade connectivity, perfect for remote work.' },
            { icon: <Clock className="w-8 h-8" />, title: '24/7 Support', desc: 'Our digital concierge is always available to assist you.' },
          ].map((feature, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center p-8 rounded-2xl glass-dark border border-white/5 hover:bg-white/5 transition-colors"
            >
              <div className="w-16 h-16 mx-auto bg-electric-blue/10 text-electric-blue rounded-2xl flex items-center justify-center mb-6">
                {feature.icon}
              </div>
              <h4 className="text-xl font-bold mb-3">{feature.title}</h4>
              <p className="text-gray-400 text-sm leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24 container mx-auto px-4 max-w-7xl text-center">
         <h2 className="text-sm font-bold text-electric-blue tracking-widest uppercase mb-3">Guest Reviews</h2>
         <h3 className="text-4xl font-bold mb-16">What They Say</h3>
         <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "Rahul Sharma", role: "Business Traveler", text: "Absolutely phenomenal experience. The seamless check-in and smart room features made my business trip so much easier. Highly recommended!", rating: 5 },
              { name: "Priya Patel", role: "Vacationer", text: "The stay was incredibly comfortable. The room was perfectly clean, well-furnished, and the location is great. We had a wonderful time here.", rating: 5 },
              { name: "Amit Verma", role: "Digital Nomad", text: "Fast Wi-Fi and a quiet environment made this the perfect place to get work done while traveling. Will definitely be coming back.", rating: 4.5 },
            ].map((review, i) => (
              <div key={i} className="glass-dark p-8 rounded-3xl border border-white/10 relative">
                 <div className="text-soft-gold flex justify-center gap-1 mb-6">
                   {Array.from({ length: Math.floor(review.rating) }).map((_, j) => (
                     <Star key={j} className="fill-current" size={20}/>
                   ))}
                   {review.rating % 1 !== 0 && (
                     <StarHalf key="half" className="fill-current" size={20}/>
                   )}
                 </div>
                 <p className="text-gray-300 italic mb-8">"{review.text}"</p>
                 <div className="font-bold">{review.name}</div>
                 <div className="text-sm text-gray-500">{review.role}</div>
              </div>
            ))}
         </div>
      </section>

      {/* FINAL CTA BANNER */}
      <section className="py-24 container mx-auto px-4 max-w-5xl">
        <div className="relative rounded-3xl overflow-hidden glass border border-electric-blue/30 p-12 text-center text-glow box-glow">
          <div className="absolute inset-0 bg-gradient-to-br from-electric-blue/20 to-midnight-blue/90" />
          <div className="relative z-10 max-w-2xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready for a seamless stay experience?</h2>
            <p className="text-lg text-gray-300 mb-8">Book directly with us for the best rates and exclusive perks.</p>
            <Link to="/rooms" className="inline-flex items-center gap-2 bg-electric-blue hover:bg-electric-blue-hover text-white px-8 py-4 rounded-full font-bold transition-all hover:scale-105 text-lg shadow-[0_0_20px_rgba(0,174,239,0.5)]">
              <span>Book Now</span>
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
