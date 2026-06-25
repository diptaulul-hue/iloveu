import { motion } from 'framer-motion';

export default function SectionDivider({ emoji = '❤️' }: { emoji?: string }) {
  return (
    <div className="flex justify-center items-center py-4">
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="flex items-center gap-3"
      >
        <div className="h-px w-16 md:w-32 bg-gradient-to-r from-transparent to-rose-300" />
        <motion.span
          animate={{ scale: [1, 1.1, 1], rotate: [0, 5, -5, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="text-lg"
        >
          {emoji}
        </motion.span>
        <div className="h-px w-16 md:w-32 bg-gradient-to-l from-transparent to-rose-300" />
      </motion.div>
    </div>
  );
}
