import { motion } from 'framer-motion';
import { useApp } from '../contexts/AppContext';

export default function TimelineSection() {
  const { events } = useApp();
  const sortedEvents = [...events].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  return (
    <section id="timeline" className="py-20 px-4 relative">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-rose-300 font-poppins text-sm tracking-widest uppercase">Our Journey</span>
          <h2 className="text-4xl md:text-5xl font-playfair font-bold text-rose-600 mt-2">
            Love <span className="shimmer-text">Timeline</span> 💕
          </h2>
          <div className="flex justify-center mt-3">
            <div className="w-20 h-0.5 bg-gradient-to-r from-transparent via-rose-400 to-transparent" />
          </div>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Center Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-rose-300 via-pink-400 to-rose-300 transform md:-translate-x-1/2" />

          {sortedEvents.map((event, i) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: i * 0.1 }}
              className={`relative flex items-start mb-12 ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} flex-row`}
            >
              {/* Dot */}
              <div className="absolute left-4 md:left-1/2 w-4 h-4 rounded-full bg-gradient-to-br from-rose-400 to-pink-500 border-4 border-white transform -translate-x-1/2 z-10 shadow-lg shadow-rose-200" />

              {/* Content */}
              <div className={`ml-12 md:ml-0 md:w-1/2 ${i % 2 === 0 ? 'md:pr-12' : 'md:pl-12'}`}>
                <motion.div
                  whileHover={{ y: -4 }}
                  className="glass rounded-2xl p-5 soft-shadow hover:soft-shadow-lg transition-all duration-300"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-2xl">{event.emoji}</span>
                    <div>
                      <h3 className="font-playfair font-bold text-rose-700 text-lg">{event.title}</h3>
                      <p className="text-rose-400 text-xs font-poppins">
                        {new Date(event.date).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric',
                        })}
                      </p>
                    </div>
                  </div>
                  <p className="text-rose-500 font-poppins text-sm leading-relaxed">{event.description}</p>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
