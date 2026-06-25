import { motion } from 'framer-motion';

export default function OurStory() {
  return (
    <section className="py-20 px-4 relative">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <span className="text-rose-300 font-poppins text-sm tracking-widest uppercase">About Us</span>
          <h2 className="text-4xl md:text-5xl font-playfair font-bold text-rose-600 mt-2 mb-8">
            Our <span className="shimmer-text">Love Story</span> 💫
          </h2>
          <div className="flex justify-center mb-10">
            <div className="w-20 h-0.5 bg-gradient-to-r from-transparent via-rose-400 to-transparent" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="glass rounded-3xl p-8 soft-shadow-lg"
            >
              <div className="text-4xl mb-4">👨‍❤️‍👩</div>
              <h3 className="font-playfair text-2xl font-bold text-rose-600 mb-3">Andre & Lulu</h3>
              <p className="text-rose-500 font-poppins text-sm leading-relaxed mb-4">
                Sometimes, the universe conspires to bring two souls together. Ours was destined to intertwine.
              </p>
              <p className="text-rose-400 font-poppins text-sm leading-relaxed">
                From that very first glance, we knew something magical was happening. A connection beyond words,
                a love beyond measure.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-4"
            >
              <div className="glass rounded-2xl p-5 soft-shadow">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-rose-400 to-pink-500 flex items-center justify-center text-white font-bold text-lg">
                    A
                  </div>
                  <div>
                    <h4 className="font-playfair font-semibold text-rose-700">Andre</h4>
                    <p className="text-rose-400 text-xs font-poppins">The Protector ❤️</p>
                  </div>
                </div>
              </div>

              <div className="flex justify-center">
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                  className="text-3xl"
                >
                  💕
                </motion.div>
              </div>

              <div className="glass rounded-2xl p-5 soft-shadow">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-pink-400 to-rose-500 flex items-center justify-center text-white font-bold text-lg">
                    L
                  </div>
                  <div>
                    <h4 className="font-playfair font-semibold text-rose-700">Lulu</h4>
                    <p className="text-rose-400 text-xs font-poppins">The Light ✨</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Relationship Badges */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="mt-12 flex flex-wrap justify-center gap-4"
          >
            {[
              { emoji: '💕', label: 'In Love' },
              { emoji: '🔒', label: 'Committed' },
              { emoji: '🌹', label: 'Forever' },
              { emoji: '💍', label: 'Devoted' },
            ].map((badge) => (
              <motion.div
                key={badge.label}
                whileHover={{ scale: 1.05, y: -3 }}
                className="glass rounded-xl px-5 py-3 soft-shadow flex items-center gap-2"
              >
                <span className="text-xl">{badge.emoji}</span>
                <span className="text-rose-500 text-sm font-poppins font-medium">{badge.label}</span>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
