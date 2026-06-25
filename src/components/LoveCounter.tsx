import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Heart, Calendar, Clock } from 'lucide-react';

export default function LoveCounter() {
  const [time, setTime] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const startDate = new Date('2022-02-14T00:00:00');

    const calculate = () => {
      const now = new Date();
      const diff = now.getTime() - startDate.getTime();
      setTime({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((diff % (1000 * 60)) / 1000),
      });
    };

    calculate();
    const interval = setInterval(calculate, 1000);
    return () => clearInterval(interval);
  }, []);

  const units = [
    { label: 'Days', value: time.days, icon: Calendar },
    { label: 'Hours', value: time.hours, icon: Clock },
    { label: 'Minutes', value: time.minutes, icon: Clock },
    { label: 'Seconds', value: time.seconds, icon: Clock },
  ];

  return (
    <div className="text-center">
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-rose-400 font-poppins text-sm md:text-base mb-4 tracking-wider uppercase"
      >
        <Heart className="inline w-4 h-4 mr-1" />
        Relationship Since 14 February 2022
        <Heart className="inline w-4 h-4 ml-1" />
      </motion.p>

      <div className="flex flex-wrap justify-center gap-3 md:gap-5">
        {units.map((unit, i) => (
          <motion.div
            key={unit.label}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="glass rounded-2xl px-4 py-4 md:px-6 md:py-5 soft-shadow min-w-[80px] md:min-w-[110px]"
          >
            <motion.div
              key={unit.value}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-2xl md:text-4xl font-bold shimmer-text font-playfair"
            >
              {unit.value}
            </motion.div>
            <p className="text-rose-300 text-xs md:text-sm font-poppins mt-1">{unit.label}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
