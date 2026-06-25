import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { useApp } from '../contexts/AppContext';

export default function PhotoGallery() {
  const { photos } = useApp();
  const [selectedPhoto, setSelectedPhoto] = useState<string | null>(null);

  const currentIndex = selectedPhoto ? photos.findIndex(p => p.id === selectedPhoto) : -1;

  const navigate = (dir: number) => {
    if (currentIndex === -1) return;
    const newIndex = (currentIndex + dir + photos.length) % photos.length;
    setSelectedPhoto(photos[newIndex].id);
  };

  return (
    <section id="gallery" className="py-20 px-4 relative">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-rose-300 font-poppins text-sm tracking-widest uppercase">Our Memories</span>
          <h2 className="text-4xl md:text-5xl font-playfair font-bold text-rose-600 mt-2">
            Love <span className="shimmer-text">Gallery</span> ❤️
          </h2>
          <div className="flex justify-center mt-3">
            <div className="w-20 h-0.5 bg-gradient-to-r from-transparent via-rose-400 to-transparent" />
          </div>
        </motion.div>

        {/* Masonry Grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
          {photos.map((photo, i) => (
            <motion.div
              key={photo.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="break-inside-avoid"
            >
              <motion.div
                whileHover={{ y: -6, scale: 1.01 }}
                className="glass rounded-2xl overflow-hidden soft-shadow cursor-pointer group"
                onClick={() => setSelectedPhoto(photo.id)}
              >
                <div className="relative overflow-hidden">
                  <img
                    src={photo.image_url}
                    alt={photo.caption}
                    className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                    <div>
                      <p className="text-white font-playfair font-semibold">{photo.caption}</p>
                      <p className="text-white/70 text-sm font-poppins">{photo.description}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Lightbox */}
        <AnimatePresence>
          {selectedPhoto && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
              onClick={() => setSelectedPhoto(null)}
            >
              <button
                onClick={() => setSelectedPhoto(null)}
                className="absolute top-4 right-4 text-white/70 hover:text-white transition-colors z-10"
              >
                <X size={28} />
              </button>

              <button
                onClick={(e) => { e.stopPropagation(); navigate(-1); }}
                className="absolute left-4 md:left-8 text-white/70 hover:text-white transition-colors p-2 glass rounded-full"
              >
                <ChevronLeft size={24} />
              </button>

              <div
                className="max-w-4xl max-h-[85vh] w-full"
                onClick={(e) => e.stopPropagation()}
              >
                <img
                  src={photos[currentIndex]?.image_url}
                  alt={photos[currentIndex]?.caption}
                  className="w-full h-auto max-h-[75vh] object-contain rounded-2xl"
                />
                <div className="text-center mt-4">
                  <h3 className="text-white font-playfair text-xl">{photos[currentIndex]?.caption}</h3>
                  <p className="text-white/60 font-poppins text-sm">{photos[currentIndex]?.description}</p>
                </div>
              </div>

              <button
                onClick={(e) => { e.stopPropagation(); navigate(1); }}
                className="absolute right-4 md:right-8 text-white/70 hover:text-white transition-colors p-2 glass rounded-full"
              >
                <ChevronRight size={24} />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
