import { motion } from 'framer-motion';
import { Music, Play, Pause, SkipForward, SkipBack } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import { useApp, type Song } from '../contexts/AppContext';

export default function SpotifySection() {
  const { songs } = useApp();
  const [currentSongId, setCurrentSongId] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const currentSong = songs.find(s => s.id === currentSongId) || songs[0];

  // Get playable audio URL
  const getAudioUrl = (song: Song) => {
    return song.audio_url || 
      (song.spotify_url.includes('open.spotify.com') ? null : song.spotify_url) ||
      null;
  };

  const playSong = (songId: string) => {
    if (currentSongId === songId && isPlaying) {
      audioRef.current?.pause();
      setIsPlaying(false);
      return;
    }

    const song = songs.find(s => s.id === songId);
    if (!song) return;
    const audioUrl = getAudioUrl(song);

    if (!audioUrl) {
      // If no audio_url, open spotify in new tab
      window.open(song.spotify_url, '_blank');
      return;
    }

    if (currentSongId !== songId && audioRef.current) {
      audioRef.current.src = audioUrl;
      audioRef.current.load();
    }

    setCurrentSongId(songId);
    setTimeout(() => {
      audioRef.current?.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
    }, 50);
  };

  const togglePlayPause = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play().then(() => setIsPlaying(true)).catch(()=>{});
    }
  };

  const playNext = () => {
    const currentIdx = songs.findIndex(s => s.id === currentSongId);
    const next = songs[(currentIdx + 1) % songs.length];
    if (next) playSong(next.id);
  };

  const playPrev = () => {
    const currentIdx = songs.findIndex(s => s.id === currentSongId);
    const prev = songs[(currentIdx - 1 + songs.length) % songs.length];
    if (prev) playSong(prev.id);
  };

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const updateTime = () => setCurrentTime(audio.currentTime);
    const setAudioDuration = () => setDuration(audio.duration || 0);
    const handleEnded = () => { playNext(); };

    audio.addEventListener('timeupdate', updateTime);
    audio.addEventListener('loadedmetadata', setAudioDuration);
    audio.addEventListener('ended', handleEnded);

    return () => {
      audio.removeEventListener('timeupdate', updateTime);
      audio.removeEventListener('loadedmetadata', setAudioDuration);
      audio.removeEventListener('ended', handleEnded);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentSongId, songs.length]);

  const formatTime = (t: number) => {
    if (!isFinite(t)) return '0:00';
    const m = Math.floor(t / 60);
    const s = Math.floor(t % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  const progress = duration ? (currentTime / duration) * 100 : 0;

  return (
    <section id="songs" className="py-20 px-4 relative">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-rose-300 font-poppins text-sm tracking-widest uppercase">Our Soundtrack</span>
          <h2 className="text-4xl md:text-5xl font-playfair font-bold text-rose-600 mt-2">
            Love <span className="shimmer-text">Melodies</span> 🎵
          </h2>
          <div className="flex justify-center mt-3">
            <div className="w-20 h-0.5 bg-gradient-to-r from-transparent via-rose-400 to-transparent" />
          </div>
          <p className="text-rose-400 font-poppins mt-4 max-w-lg mx-auto text-sm">
            Tap any card to play instantly in-site. No external app needed.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* Song List */}
          <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-5">
            {songs.map((song, i) => {
              const active = song.id === currentSongId;
              const audioUrl = getAudioUrl(song);
              return (
                <motion.div
                  key={song.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  onClick={() => playSong(song.id)}
                  className={`glass rounded-2xl p-5 soft-shadow hover:soft-shadow-lg transition-all cursor-pointer group relative overflow-hidden ${
                    active ? 'ring-2 ring-rose-400 ring-offset-2 ring-offset-rose-50' : ''
                  }`}
                >
                  {/* Active glow */}
                  {active && isPlaying && (
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-br from-rose-100/40 to-pink-100/40 pointer-events-none"
                      animate={{ opacity: [0.4, 0.7, 0.4] }}
                      transition={{ duration: 1.8, repeat: Infinity }}
                    />
                  )}

                  <div className="relative z-10 flex items-center gap-4">
                    {/* Cover / Icon */}
                    <div className={`w-14 h-14 rounded-xl flex items-center justify-center shrink-0 transition-all ${
                      active ? 'bg-gradient-to-br from-rose-500 to-pink-500' : 'bg-gradient-to-br from-rose-400 to-pink-500 group-hover:scale-105'
                    }`}>
                      {active && isPlaying ? (
                        <Pause size={22} className="text-white" fill="white" />
                      ) : (
                        <Play size={22} className="text-white ml-0.5" fill="white" />
                      )}
                    </div>

                    <div className="min-w-0 flex-1">
                      <h4 className="font-playfair font-semibold text-rose-700 text-[15px] truncate">{song.title}</h4>
                      <p className="text-rose-400 text-xs font-poppins capitalize mt-0.5">
                        {audioUrl ? 'Tap to play • In-site' : 'Spotify link'}
                      </p>
                      {active && isPlaying && (
                        <div className="flex gap-0.5 mt-2">
                          {Array.from({ length: 10 }).map((_, j) => (
                            <motion.span
                              key={j}
                              className="w-0.5 bg-rose-400 rounded-full inline-block"
                              animate={{ height: [5, 12 + Math.random()*8, 5] }}
                              transition={{ duration: 0.45 + Math.random()*0.3, repeat: Infinity, delay: j*0.05 }}
                            />
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Now Playing Card */}
          <div className="lg:col-span-1 lg:sticky lg:top-24">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="glass rounded-[28px] p-7 soft-shadow-lg"
            >
              <p className="text-rose-300 text-[11px] font-poppins uppercase tracking-widest mb-2">Now Playing</p>
              
              <div className="w-full aspect-square rounded-2xl bg-gradient-to-br from-rose-100 via-pink-100 to-rose-200 mb-5 flex items-center justify-center relative overflow-hidden">
                <motion.div
                  animate={isPlaying ? { rotate: 360 } : {}}
                  transition={isPlaying ? { duration: 20, repeat: Infinity, ease: 'linear' } : {}}
                  className="w-40 h-40 rounded-full bg-gradient-to-br from-white/70 to-white/40 flex items-center justify-center shadow-inner"
                >
                  <div className="w-14 h-14 rounded-full bg-rose-400/90 flex items-center justify-center">
                    <Music className="text-white" size={24} />
                  </div>
                </motion.div>
                {isPlaying && (
                  <div className="absolute inset-0 bg-rose-200/20 animate-pulse" />
                )}
              </div>

              <h3 className="font-playfair font-bold text-rose-700 text-lg mb-1 truncate">
                {currentSong ? currentSong.title : 'Choose a song'}
              </h3>
              <p className="text-rose-400 text-xs font-poppins mb-4">Andre & Lulu Playlist</p>

              {/* Progress bar */}
              <div className="mb-4">
                <div
                  className="w-full h-1.5 bg-rose-100 rounded-full cursor-pointer relative"
                  onClick={(e) => {
                    if (!audioRef.current || !duration) return;
                    const rect = e.currentTarget.getBoundingClientRect();
                    const pct = (e.clientX - rect.left) / rect.width;
                    audioRef.current.currentTime = pct * duration;
                  }}
                >
                  <div
                    className="h-full bg-gradient-to-r from-rose-400 to-pink-500 rounded-full transition-all"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <div className="flex justify-between text-[11px] text-rose-400 font-poppins mt-1.5">
                  <span>{formatTime(currentTime)}</span>
                  <span>{formatTime(duration)}</span>
                </div>
              </div>

              {/* Controls */}
              <div className="flex items-center justify-center gap-6">
                <button
                  onClick={playPrev}
                  className="text-rose-400 hover:text-rose-600 transition-colors"
                >
                  <SkipBack size={22} fill="currentColor" />
                </button>

                <motion.button
                  whileTap={{ scale: 0.88 }}
                  onClick={togglePlayPause}
                  disabled={!currentSongId}
                  className="w-14 h-14 rounded-full bg-gradient-to-br from-rose-500 to-pink-500 flex items-center justify-center text-white shadow-lg shadow-rose-300 disabled:opacity-40"
                >
                  {isPlaying ? <Pause size={22} fill="white" /> : <Play size={22} fill="white" className="ml-0.5" />}
                </motion.button>

                <button
                  onClick={playNext}
                  className="text-rose-400 hover:text-rose-600 transition-colors"
                >
                  <SkipForward size={22} fill="currentColor" />
                </button>
              </div>

              <p className="text-center text-rose-300 text-[11px] font-poppins mt-5">
                🎧 In-site player • No external app
              </p>
            </motion.div>
          </div>
        </div>

        {/* Audio element */}
        <audio
          ref={audioRef}
          preload="metadata"
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
        />
      </div>
    </section>
  );
}
