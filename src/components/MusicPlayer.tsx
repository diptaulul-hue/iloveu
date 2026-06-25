import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Volume2, VolumeX } from 'lucide-react';
import { useApp } from '../contexts/AppContext';

export default function MusicPlayer() {
  const { settings } = useApp();
  const [isPlaying, setIsPlaying] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Default romantic music
  const defaultMusicUrl = settings.background_music_url || 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3';

  // Initialize audio on mount
  useEffect(() => {
    const audio = new Audio(defaultMusicUrl);
    audio.loop = true;
    audio.volume = 0.35;
    audio.preload = 'auto';
    audioRef.current = audio;

    // Autoplay attempt
    const playAudio = async () => {
      try {
        await audio.play();
        setIsPlaying(true);
        triggerTooltip();
      } catch (err) {
        console.log('Autoplay blocked, waiting for user interaction');
        setIsPlaying(false);
      }
    };

    playAudio();

    // Interaction fallback to activate music
    const enableOnInteraction = () => {
      if (!isPlaying && audioRef.current) {
        audioRef.current.play()
          .then(() => {
            setIsPlaying(true);
            triggerTooltip();
          })
          .catch(() => {});
      }
      document.removeEventListener('click', enableOnInteraction);
      document.removeEventListener('touchstart', enableOnInteraction);
    };
    document.addEventListener('click', enableOnInteraction);
    document.addEventListener('touchstart', enableOnInteraction);

    return () => {
      audio.pause();
      audio.src = '';
      document.removeEventListener('click', enableOnInteraction);
      document.removeEventListener('touchstart', enableOnInteraction);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const triggerTooltip = () => {
    setShowTooltip(true);
    setTimeout(() => setShowTooltip(false), 4000);
  };

  // Handle setting updates
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const newUrl = settings.background_music_url || defaultMusicUrl;
    if (audio.src !== newUrl) {
      const wasPlaying = !audio.paused;
      audio.src = newUrl;
      audio.load();
      if (wasPlaying) {
        audio.play()
          .then(() => {
            setIsPlaying(true);
            triggerTooltip();
          })
          .catch(() => setIsPlaying(false));
      }
    }
  }, [settings.background_music_url, defaultMusicUrl]);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio.play()
        .then(() => {
          setIsPlaying(true);
          triggerTooltip();
        })
        .catch(() => setIsPlaying(false));
    }
  };

  return (
    <>
      <audio ref={audioRef} loop preload="auto" />

      <div className="fixed bottom-6 right-6 z-40 flex items-center gap-3">
        {/* Track Title Tooltip */}
        <AnimatePresence>
          {(showTooltip || !isPlaying) && (
            <motion.div
              initial={{ opacity: 0, x: 20, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 20, scale: 0.9 }}
              className="glass px-4 py-2 rounded-2xl soft-shadow-lg text-rose-600 font-poppins text-xs font-semibold whitespace-nowrap flex items-center gap-2"
            >
              {isPlaying ? (
                <>
                  <Volume2 size={14} className="text-rose-500 animate-bounce" />
                  <span>Playing: {settings.background_music_title || 'Our Love Song'}</span>
                </>
              ) : (
                <>
                  <VolumeX size={14} className="text-rose-400" />
                  <span>Music Muted (Tap to Play 🎵)</span>
                </>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Direct Toggle Button */}
        <motion.button
          whileHover={{ scale: 1.15 }}
          whileTap={{ scale: 0.9 }}
          onClick={togglePlay}
          className="relative w-14 h-14 rounded-full bg-gradient-to-br from-rose-400 to-pink-500 flex items-center justify-center text-white shadow-xl shadow-rose-300/50 rose-glow cursor-pointer"
        >
          {isPlaying ? (
            <Volume2 size={24} className="animate-pulse" />
          ) : (
            <VolumeX size={24} />
          )}

          {isPlaying && (
            <>
              {/* Rotating wave ring */}
              <motion.span
                animate={{ scale: [1, 1.8, 1], opacity: [0.4, 0, 0.4] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute inset-0 rounded-full border-2 border-rose-300 pointer-events-none"
              />
              <span className="absolute -top-0.5 -right-0.5 w-3.5 h-3.5 bg-green-400 rounded-full border-2 border-white animate-pulse" />
            </>
          )}
        </motion.button>
      </div>
    </>
  );
}
