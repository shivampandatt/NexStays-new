import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ZoomIn } from 'lucide-react';
import { cn } from '../lib/utils';

const IMAGES = [
  { id: 1, category: 'rooms', url: 'https://kommodo.ai/i/bdizPPGKCw9ABuGe19cj' },
  { id: 2, category: 'lobby', url: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=1974&auto=format&fit=crop' },
  { id: 3, category: 'amenities', url: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=2070&auto=format&fit=crop' },
  { id: 4, category: 'rooms', url: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?q=80&w=2070&auto=format&fit=crop' },
  { id: 5, category: 'lobby', url: 'https://images.unsplash.com/photo-1542314831-c6a4d14d8373?q=80&w=2670&auto=format&fit=crop' },
  { id: 6, category: 'amenities', url: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?q=80&w=1974&auto=format&fit=crop' },
];

export default function Gallery() {
  const [filter, setFilter] = useState('all');
  const [lightboxImg, setLightboxImg] = useState<string | null>(null);

  const filteredImages = filter === 'all' ? IMAGES : IMAGES.filter(img => img.category === filter);

  return (
    <div className="w-full pt-20 pb-20">
      {/* HEADER */}
      <section className="bg-white/5 py-16 border-b border-white/10 text-center px-4 mb-12">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 font-heading">Our Gallery</h1>
        <p className="text-gray-400 max-w-2xl mx-auto">Take a glimpse into the Nexstays experience.</p>
        
        {/* FILTERS */}
        <div className="flex flex-wrap justify-center gap-4 mt-8">
          {['all', 'rooms', 'lobby', 'amenities'].map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={cn(
                'px-6 py-2 rounded-full text-sm font-medium transition-all capitalize',
                filter === cat 
                  ? 'bg-electric-blue text-white shadow-[0_0_15px_rgba(0,174,239,0.3)]' 
                  : 'bg-white/5 text-gray-300 hover:bg-white/10 border border-white/10'
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* MASONRY GRID */}
      <section className="container mx-auto px-4 max-w-7xl">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          <AnimatePresence>
            {filteredImages.map((img) => (
              <motion.div
                key={img.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="relative group rounded-xl overflow-hidden aspect-square cursor-pointer"
                onClick={() => setLightboxImg(img.url)}
              >
                <img src={img.url} alt="" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-midnight-blue/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-[2px]">
                  <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center backdrop-blur-sm border border-white/30 text-white">
                    <ZoomIn size={24} />
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </section>

      {/* LIGHTBOX */}
      <AnimatePresence>
        {lightboxImg && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setLightboxImg(null)}
          >
            <button 
              className="absolute top-6 right-6 text-white bg-white/10 hover:bg-white/20 p-2 rounded-full transition-colors border border-white/20"
              onClick={() => setLightboxImg(null)}
            >
              <X size={24} />
            </button>
            <motion.img 
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              src={lightboxImg} 
              alt="Lightbox" 
              className="max-w-full max-h-[90vh] object-contain rounded-lg shadow-2xl border border-white/10"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
