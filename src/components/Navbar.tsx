import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Menu, X } from 'lucide-react';
import { useApp } from '../contexts/AppContext';

export default function Navbar() {
  const { isAdmin, setIsLoginModalOpen } = useApp();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Songs', href: '#songs' },
    { label: 'Timeline', href: '#timeline' },
    { label: 'Love Words', href: '#love-words' },
    { label: 'Share', href: '#share' },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled ? 'glass shadow-lg shadow-rose-100/50' : 'bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <a href="#home" className="font-vibes text-2xl text-rose-500 hover:text-rose-600 transition-colors">
          A & L <span className="text-rose-400">❤️</span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-poppins text-sm text-rose-400 hover:text-rose-600 transition-colors relative group"
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-rose-400 group-hover:w-full transition-all duration-300" />
            </a>
          ))}

          {/* Login Button */}
          {!isAdmin && (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsLoginModalOpen(true)}
              className="w-8 h-8 rounded-full bg-gradient-to-br from-rose-400 to-pink-500 flex items-center justify-center text-white shadow-md shadow-rose-200"
            >
              <Heart size={14} fill="white" />
            </motion.button>
          )}

          {isAdmin && (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsLoginModalOpen(true)}
              className="px-4 py-1.5 rounded-lg bg-gradient-to-r from-rose-400 to-pink-500 text-white text-xs font-poppins font-medium shadow-md"
            >
              ⚙️ Admin
            </motion.button>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-rose-400"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass border-t border-rose-100"
          >
            <div className="max-w-6xl mx-auto px-4 py-4 flex flex-col gap-3">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="font-poppins text-sm text-rose-400 hover:text-rose-600 py-2 transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <button
                onClick={() => { setIsLoginModalOpen(true); setIsMenuOpen(false); }}
                className="flex items-center gap-2 py-2 text-rose-400 hover:text-rose-600 font-poppins text-sm"
              >
                <Heart size={16} />
                {isAdmin ? 'Admin Dashboard' : 'Love Login'}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
