import { motion } from 'framer-motion';
import { useApp } from '../contexts/AppContext';

export default function LoveLoginButton() {
  const { isAdmin, setIsLoginModalOpen } = useApp();

  if (isAdmin) return null;

  return (
    <motion.button
      onClick={() => setIsLoginModalOpen(true)}
      animate={{
        y: [0, -8, 0],
        scale: [1, 1.05, 1],
      }}
      transition={{
        y: { duration: 2, repeat: Infinity, ease: 'easeInOut' },
        scale: { duration: 1.5, repeat: Infinity },
      }}
      whileHover={{ scale: 1.15 }}
      whileTap={{ scale: 0.9 }}
      className="fixed bottom-20 right-4 z-40 w-14 h-14 rounded-full bg-gradient-to-br from-rose-500 to-pink-600 flex items-center justify-center text-white shadow-xl shadow-rose-300/50"
      style={{
        clipPath: 'path("M7 2C3.13 2 0 5.13 0 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z")',
      }}
    >
      <span className="text-2xl" style={{ marginTop: '-4px' }}>❤️</span>

      {/* Glow ring */}
      <motion.div
        animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute inset-0 rounded-full border-2 border-rose-300"
      />
    </motion.button>
  );
}
