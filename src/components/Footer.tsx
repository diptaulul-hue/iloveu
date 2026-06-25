import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative py-12 px-4 border-t border-rose-100">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="text-3xl mb-3">
            <motion.span
              animate={{ scale: [1, 1.15, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="inline-block"
            >
              ❤️
            </motion.span>
          </div>

          <p className="font-vibes text-3xl md:text-4xl text-rose-500 mb-3">
            Andre & Lulu
          </p>

          <p className="font-playfair italic text-rose-400 mb-6">
            Two Souls. One Heart. Forever.
          </p>

          <div className="flex justify-center items-center gap-3 mb-6">
            <div className="h-px w-12 bg-gradient-to-r from-transparent to-rose-300" />
            <Heart className="text-rose-300 w-4 h-4" />
            <div className="h-px w-12 bg-gradient-to-l from-transparent to-rose-300" />
          </div>

          <p className="text-rose-300 text-xs font-poppins">
            Made with infinite love by Andre for Lulu 💕
          </p>
          <p className="text-rose-200 text-xs font-poppins mt-1">
            © {new Date().getFullYear()} ANDRE & LULU — Forever & Always
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
