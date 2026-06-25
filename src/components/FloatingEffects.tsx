import { useState } from 'react';
import { motion } from 'framer-motion';

export default function FloatingEffects() {
  const [hearts] = useState(() =>
    Array.from({ length: 15 }, (_, i) => ({
      id: `heart-${i}`,
      x: Math.random() * 100,
      delay: Math.random() * 12,
      duration: 12 + Math.random() * 10,
      size: 10 + Math.random() * 18,
      emoji: ['❤️', '💕', '💗', '💖', '💝', '💘', '💓'][Math.floor(Math.random() * 7)],
    }))
  );

  const [petals] = useState(() =>
    Array.from({ length: 12 }, (_, i) => ({
      id: `petal-${i}`,
      x: Math.random() * 100,
      delay: Math.random() * 15,
      duration: 14 + Math.random() * 10,
      size: 8 + Math.random() * 12,
      emoji: ['🌹', '🌸', '🌺', '🏵️', '💮'][Math.floor(Math.random() * 5)],
    }))
  );

  const [sparkles] = useState(() =>
    Array.from({ length: 20 }, (_, i) => ({
      id: `sparkle-${i}`,
      x: Math.random() * 100,
      y: Math.random() * 100,
      delay: Math.random() * 6,
      duration: 2 + Math.random() * 4,
      size: 2 + Math.random() * 4,
    }))
  );

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Floating Hearts */}
      {hearts.map((h) => (
        <motion.div
          key={h.id}
          className="absolute"
          style={{ left: `${h.x}%` }}
          animate={{
            y: ['-10vh', '-110vh'],
            x: [0, Math.sin(parseInt(h.id) || 0) * 60, -Math.sin(parseInt(h.id) || 0) * 40, 0],
            opacity: [0, 0.6, 0.6, 0],
          }}
          transition={{
            duration: h.duration,
            repeat: Infinity,
            delay: h.delay,
            ease: 'linear',
          }}
        >
          <span style={{ fontSize: h.size }}>{h.emoji}</span>
        </motion.div>
      ))}

      {/* Falling Petals */}
      {petals.map((p) => (
        <motion.div
          key={p.id}
          className="absolute"
          style={{ left: `${p.x}%` }}
          animate={{
            y: ['-5vh', '110vh'],
            x: [0, Math.cos(parseInt(p.id) || 0) * 50, -Math.cos(parseInt(p.id) || 0) * 30, 0],
            rotate: [0, 360, 720],
            opacity: [0, 0.5, 0.5, 0],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: 'linear',
          }}
        >
          <span style={{ fontSize: p.size }}>{p.emoji}</span>
        </motion.div>
      ))}

      {/* Sparkles */}
      {sparkles.map((s) => (
        <motion.div
          key={s.id}
          className="absolute rounded-full"
          style={{
            left: `${s.x}%`,
            top: `${s.y}%`,
            width: s.size,
            height: s.size,
            background: 'radial-gradient(circle, rgba(251,191,36,0.8), rgba(251,191,36,0))',
            boxShadow: '0 0 6px rgba(251,191,36,0.5)',
          }}
          animate={{
            opacity: [0, 1, 0],
            scale: [0, 1.5, 0],
          }}
          transition={{
            duration: s.duration,
            repeat: Infinity,
            delay: s.delay,
          }}
        />
      ))}
    </div>
  );
}
