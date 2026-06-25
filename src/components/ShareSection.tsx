import { motion } from 'framer-motion';
import { MessageCircle, Send, Link2, Check } from 'lucide-react';
import { useState } from 'react';

export default function ShareSection() {
  const [copied, setCopied] = useState(false);
  const url = window.location.href;

  const shareLinks = [
    {
      name: 'WhatsApp',
      icon: <MessageCircle size={18} />,
      url: `https://wa.me/?text=${encodeURIComponent(`Check out ANDRE & LULU ❤️ — Two Souls. One Heart. Forever. ${url}`)}`,
      color: 'bg-green-500 hover:bg-green-600',
    },
    {
      name: 'Facebook',
      icon: <span className="font-bold text-sm">f</span>,
      url: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
      color: 'bg-blue-600 hover:bg-blue-700',
    },
    {
      name: 'Telegram',
      icon: <Send size={18} />,
      url: `https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent('ANDRE & LULU ❤️ — Two Souls. One Heart. Forever.')}`,
      color: 'bg-sky-500 hover:bg-sky-600',
    },
  ];

  const handleCopy = () => {
    navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="py-20 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-rose-300 font-poppins text-sm tracking-widest uppercase">Share Our Love</span>
          <h2 className="text-4xl md:text-5xl font-playfair font-bold text-rose-600 mt-2">
            Share the <span className="shimmer-text">Love</span> 💌
          </h2>
          <div className="flex justify-center mt-3 mb-8">
            <div className="w-20 h-0.5 bg-gradient-to-r from-transparent via-rose-400 to-transparent" />
          </div>

          <p className="text-rose-400 font-poppins text-sm mb-8 max-w-lg mx-auto">
            Share our love story with everyone you know. Let love spread far and wide.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            {shareLinks.map((link) => (
              <motion.a
                key={link.name}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.95 }}
                className={`${link.color} text-white px-6 py-3 rounded-xl font-poppins text-sm font-medium flex items-center gap-2 shadow-lg transition-all`}
              >
                {link.icon}
                Share on {link.name}
              </motion.a>
            ))}

            <motion.button
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleCopy}
              className="glass text-rose-500 px-6 py-3 rounded-xl font-poppins text-sm font-medium flex items-center gap-2 shadow-lg hover:bg-rose-100 transition-all"
            >
              {copied ? <Check size={18} /> : <Link2 size={18} />}
              {copied ? 'Copied!' : 'Copy Link'}
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
