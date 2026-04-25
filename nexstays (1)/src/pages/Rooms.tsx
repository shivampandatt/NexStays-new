import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Filter, Users, Wifi, Tv, Coffee, Wind, ChevronRight, Check, X, CalendarCheck } from 'lucide-react';
import { cn } from '../lib/utils';

const ROOMS = [
  {
    id: '0',
    name: 'Fully Furnished Room (BnB)',
    price: 1995,
    type: 'studio',
    guests: 2,
    img: 'https://images.unsplash.com/photo-1522771731535-6eaa898a1a45?q=80&w=2070&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1522771731535-6eaa898a1a45?q=80&w=2070&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1493809842364-78817add7ffb?q=80&w=2070&auto=format&fit=crop'
    ],
    features: ['Fully Furnished', 'Cozy Vibe', 'City View'],
    amenities: [<Wifi key="1" size={16} />, <Tv key="2" size={16} />, <Coffee key="3" size={16} />],
    desc: 'Feel right at home in our fully furnished BnB style rooms. Perfect for long stays and travelers who want a home-cooked meal featuring a kitchenette and cozy living space.'
  },
  {
    id: '1',
    name: 'Smart Deluxe Room',
    price: 2495,
    type: 'deluxe',
    guests: 2,
    img: 'https://kommodo.ai/i/bdizPPGKCw9ABuGe19cj',
    gallery: [
      'https://kommodo.ai/i/bdizPPGKCw9ABuGe19cj',
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=2070&auto=format&fit=crop'
    ],
    features: ['King Bed', 'City View', 'Smart Controls'],
    amenities: [<Wifi key="1" size={16} />, <Tv key="2" size={16} />, <Coffee key="3" size={16} />, <Wind key="4" size={16} />],
    desc: 'Experience pure comfort with smart room controls and breath-taking city views. The Smart Deluxe room is perfect for couples or solo travelers looking for a modern touch.'
  },
  {
    id: '2',
    name: 'Premium Suite',
    price: 3495,
    type: 'suite',
    guests: 4,
    img: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=2070&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=2070&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?q=80&w=2070&auto=format&fit=crop'
    ],
    features: ['Living Area', 'Ocean View', 'Lounge Access'],
    amenities: [<Wifi key="1" size={16} />, <Tv key="2" size={16} />, <Coffee key="3" size={16} />, <Wind key="4" size={16} />],
    desc: 'Our Premium Suite offers unparalleled luxury with a separate living area, stunning ocean views, and exclusive access to the lounge.'
  },
  {
    id: '3',
    name: 'Executive Studio',
    price: 2995,
    type: 'studio',
    guests: 2,
    img: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?q=80&w=2070&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?q=80&w=2070&auto=format&fit=crop',
      'https://kommodo.ai/i/bdizPPGKCw9ABuGe19cj'
    ],
    features: ['Work Desk', 'Balcony', 'Mini Bar'],
    amenities: [<Wifi key="1" size={16} />, <Tv key="2" size={16} />, <Coffee key="3" size={16} />, <Wind key="4" size={16} />],
    desc: 'Designed for the business traveler, this studio includes a dedicated ergonomic workspace, fast Wi-Fi, and a private balcony.'
  },
  {
    id: '4',
    name: 'Family Connected Rooms',
    price: 320,
    type: 'family',
    guests: 6,
    img: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?q=80&w=1974&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1566665797739-1674de7a421a?q=80&w=1974&auto=format&fit=crop'
    ],
    features: ['2 Bedrooms', 'Play Area', 'Kitchenette'],
    amenities: [<Wifi key="1" size={16} />, <Tv key="2" size={16} />, <Wind key="4" size={16} />],
    desc: 'Spacious connected rooms giving you and your family the space you need. Includes a small kitchenette and play area for kids.'
  }
];

export default function Rooms() {
  const [filterType, setFilterType] = useState('all');
  const [selectedRoom, setSelectedRoom] = useState<typeof ROOMS[0] | null>(null);

  const filteredRooms = ROOMS.filter(r => filterType === 'all' || r.type === filterType);

  return (
    <div className="w-full pt-20">
      {/* HEADER BANNER */}
      <section className="bg-white/5 py-16 border-b border-white/10 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 font-heading">Explore Our Rooms</h1>
        <p className="text-gray-400 max-w-2xl mx-auto">Find the perfect space for your stay. Every room is designed with intelligent features and premium comfort.</p>
      </section>

      {/* FILTER BAR */}
      <section className="py-8 border-b border-white/5 sticky top-20 z-40 bg-midnight-blue/90 backdrop-blur-md">
        <div className="container mx-auto px-4 max-w-7xl flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="flex items-center gap-3">
            <Filter size={20} className="text-electric-blue" />
            <span className="font-medium">Filters:</span>
            <select 
              className="bg-white/5 border border-white/10 rounded-lg px-4 py-2 focus:outline-none focus:border-electric-blue text-sm"
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
            >
              <option value="all" className="bg-midnight-blue">All Types</option>
              <option value="deluxe" className="bg-midnight-blue">Deluxe</option>
              <option value="suite" className="bg-midnight-blue">Suite</option>
              <option value="studio" className="bg-midnight-blue">Studio</option>
              <option value="family" className="bg-midnight-blue">Family</option>
            </select>
          </div>
          <div className="text-sm text-gray-400">
            Showing {filteredRooms.length} rooms
          </div>
        </div>
      </section>

      {/* LISTINGS */}
      <section className="py-12 container mx-auto px-4 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredRooms.map((room) => (
            <motion.div 
              key={room.id}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              whileHover={{ y: -5 }}
              className="glass border border-white/10 rounded-2xl overflow-hidden flex flex-col sm:flex-row group"
            >
              <div className="w-full sm:w-2/5 h-64 sm:h-auto relative overflow-hidden">
                <img src={room.img} alt={room.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute top-2 left-2 bg-black/60 backdrop-blur-sm px-2 py-1 rounded text-xs border border-white/10 flex items-center gap-1">
                  <Users size={12} /> max {room.guests}
                </div>
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-bold font-heading">{room.name}</h3>
                    <div className="text-right">
                      <div className="text-soft-gold font-bold text-lg">₹{room.price}</div>
                      <div className="text-xs text-gray-400">/night</div>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {room.features.slice(0, 2).map((feat, i) => (
                      <span key={i} className="text-xs bg-white/5 border border-white/10 px-2 py-1 rounded text-gray-300">
                        {feat}
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-3 text-gray-400 mb-6">
                    {room.amenities}
                  </div>
                </div>
                <div className="flex gap-3">
                  <button 
                    onClick={() => setSelectedRoom(room)}
                    className="flex-1 border border-electric-blue text-electric-blue hover:bg-electric-blue hover:text-white py-2 rounded-lg text-sm font-medium transition-colors"
                  >
                    View Details
                  </button>
                  <button className="flex-1 bg-electric-blue text-white hover:bg-electric-blue-hover py-2 rounded-lg text-sm font-medium transition-colors box-glow">
                    Book Now
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ROOM DETAIL MODAL  */}
      <AnimatePresence>
        {selectedRoom && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 overflow-hidden">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedRoom(null)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-5xl max-h-[90vh] bg-[#0A1A2F] border border-white/20 rounded-2xl overflow-hidden flex flex-col md:flex-row shadow-2xl"
            >
              <button 
                onClick={() => setSelectedRoom(null)}
                className="absolute top-4 right-4 z-10 w-8 h-8 bg-black/50 hover:bg-black/80 rounded-full flex items-center justify-center text-white transition-colors border border-white/20"
              >
                <X size={20} />
              </button>

              {/* Image Slider side */}
              <div className="w-full md:w-1/2 h-64 md:h-auto relative bg-black flex-shrink-0">
                <img src={selectedRoom.img} className="w-full h-full object-cover" alt="" />
                {/* Simulated badge */}
                <div className="absolute bottom-4 left-4 right-4 flex gap-2 overflow-x-auto">
                    {selectedRoom.gallery.map((g, i) => (
                       <img key={i} src={g} className="w-16 h-16 rounded border-2 border-white/50 object-cover cursor-pointer" alt=""/>
                    ))}
                </div>
              </div>

              {/* Info panel */}
              <div className="w-full md:w-1/2 p-6 md:p-8 overflow-y-auto">
                <div className="uppercase text-xs text-electric-blue font-bold tracking-widest mb-1">{selectedRoom.type}</div>
                <h2 className="text-3xl font-bold font-heading mb-4">{selectedRoom.name}</h2>
                <div className="flex items-center gap-4 mb-6">
                  <div className="text-3xl font-bold text-soft-gold">₹{selectedRoom.price}<span className="text-lg text-gray-400 font-normal">/night</span></div>
                </div>
                
                <p className="text-gray-300 leading-relaxed mb-6">{selectedRoom.desc}</p>
                
                <h4 className="font-bold mb-3 border-b border-white/10 pb-2">Key Features</h4>
                <ul className="space-y-2 mb-6">
                  {selectedRoom.features.map((f, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-gray-300">
                      <Check size={16} className="text-electric-blue" /> {f}
                    </li>
                  ))}
                </ul>

                <h4 className="font-bold mb-3 border-b border-white/10 pb-2">Amenities</h4>
                <div className="flex gap-4 text-gray-300 mb-8">
                  <div className="flex flex-col items-center gap-1"><Wifi/> <span className="text-[10px]">Wi-Fi</span></div>
                  <div className="flex flex-col items-center gap-1"><Tv/> <span className="text-[10px]">Smart TV</span></div>
                  <div className="flex flex-col items-center gap-1"><Wind/> <span className="text-[10px]">AC</span></div>
                </div>

                <div className="bg-white/5 border border-white/10 p-4 rounded-xl flex items-center justify-between">
                  <div>
                    <div className="text-sm font-semibold">Availability</div>
                    <div className="text-xs text-green-400 flex items-center gap-1"><Check size={12}/> Rooms Available</div>
                  </div>
                  <button className="bg-electric-blue hover:bg-electric-blue-hover text-white px-6 py-2.5 rounded-lg text-sm font-bold flex items-center gap-2 box-glow transition-all">
                    <CalendarCheck size={16} /> Book Now
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
