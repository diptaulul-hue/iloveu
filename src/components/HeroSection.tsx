import { motion } from 'framer-motion';
import LoveCounter from './LoveCounter';

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated Gradient Background */}
      <div className="absolute inset-0">
        <motion.div
          animate={{
            background: [
              'linear-gradient(135deg, #fff5f7 0%, #ffe4e6 30%, #fce7f3 60%, #fff1f2 100%)',
              'linear-gradient(135deg, #ffe4e6 0%, #fff5f7 30%, #fce7f3 60%, #fdf2f8 100%)',
              'linear-gradient(135deg, #fce7f3 0%, #fff5f7 30%, #ffe4e6 60%, #fff1f2 100%)',
              'linear-gradient(135deg, #fff5f7 0%, #ffe4e6 30%, #fce7f3 60%, #fff1f2 100%)',
            ],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
          className="absolute inset-0"
        />
        {/* Decorative circles */}
        <motion.div
          animate={{ scale: [1, 1.1, 1], opacity: [0.05, 0.1, 0.05] }}
          transition={{ duration: 6, repeat: Infinity }}
          className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-rose-300 blur-3xl"
        />
        <motion.div
          animate={{ scale: [1.1, 1, 1.1], opacity: [0.08, 0.05, 0.08] }}
          transition={{ duration: 8, repeat: Infinity, delay: 2 }}
          className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-pink-300 blur-3xl"
        />
      </div>

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        {/* Floating Hearts above title */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="text-4xl md:text-5xl mb-4"
        >
          <motion.span
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 2, repeat: Infinity, delay: 0 }}
            className="inline-block"
          >
            💕
          </motion.span>
          <motion.span
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
            className="inline-block mx-2"
          >
            ❤️
          </motion.span>
          <motion.span
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 2, repeat: Infinity, delay: 1 }}
            className="inline-block"
          >
            💕
          </motion.span>
        </motion.div>

        {/* Main Title */}
        <motion.h1
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="font-vibes text-6xl md:text-8xl lg:text-9xl shimmer-text mb-2 leading-tight"
        >
          ANDRE & LULU
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="flex justify-center mb-4"
        >
          <motion.span
            animate={{ scale: [1, 1.2, 1], rotate: [0, 10, -10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="text-3xl md:text-4xl"
          >
            ❤️
          </motion.span>
        </motion.div>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="font-playfair italic text-xl md:text-2xl text-rose-400 mb-3"
        >
          "Two Souls. One Heart. Forever."
        </motion.p>

        {/* Decorative Line */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="flex justify-center items-center gap-3 mb-10"
        >
          <div className="h-px w-16 md:w-24 bg-gradient-to-r from-transparent to-rose-300" />
          <span className="text-rose-300 text-lg">✦</span>
          <div className="h-px w-16 md:w-24 bg-gradient-to-l from-transparent to-rose-300" />
        </motion.div>

        {/* Love Counter */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
        >
          <LoveCounter />
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="text-rose-300 font-poppins text-xs tracking-widest uppercase flex flex-col items-center gap-2"
          >
            <span>Scroll Down</span>
            <span className="text-lg">↓</span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
