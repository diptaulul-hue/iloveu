import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '../contexts/AppContext';

export default function LoveWordsSection() {
  const { love_words } = useApp();
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % love_words.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [love_words.length]);

  if (love_words.length === 0) return null;

  return (
    <section id="love-words" className="py-20 px-4 relative">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-rose-300 font-poppins text-sm tracking-widest uppercase">From the Heart</span>
          <h2 className="text-4xl md:text-5xl font-playfair font-bold text-rose-600 mt-2">
            Love <span className="shimmer-text">Words</span> 💝
          </h2>
          <div className="flex justify-center mt-3">
            <div className="w-20 h-0.5 bg-gradient-to-r from-transparent via-rose-400 to-transparent" />
          </div>
        </motion.div>

        <div className="text-center">
          <div className="glass rounded-3xl p-8 md:p-14 soft-shadow-lg relative overflow-hidden min-h-[250px] flex items-center justify-center">
            {/* Decorative Elements */}
            <motion.div
              animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.2, 0.1] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute -top-8 -left-8 text-8xl"
            >
              ❤️
            </motion.div>
            <motion.div
              animate={{ scale: [1, 1.1, 1], opacity: [0.1, 0.15, 0.1] }}
              transition={{ duration: 2.5, repeat: Infinity, delay: 1 }}
              className="absolute -bottom-6 -right-6 text-7xl"
            >
              💕
            </motion.div>

            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -20, scale: 0.95 }}
                transition={{ duration: 0.6 }}
                className="relative z-10"
              >
                <p className="font-dancing text-2xl md:text-4xl text-rose-600 leading-relaxed max-w-2xl">
                  "{love_words[currentIndex]?.quote}"
                </p>
                <div className="mt-6 flex items-center justify-center gap-1">
                  {[...Array(Math.min(love_words.length, 7))].map((_, i) => (
                    <motion.div
                      key={i}
                      className={`w-2 h-2 rounded-full transition-all duration-300 ${
                        i === currentIndex ? 'bg-rose-500 w-6' : 'bg-rose-200'
                      }`}
                      onClick={() => setCurrentIndex(i)}
                    />
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
