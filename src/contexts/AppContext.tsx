import { createContext, useContext, useState, useCallback, ReactNode } from 'react';

// Types
export interface Photo {
  id: string;
  image_url: string;
  caption: string;
  description: string;
  created_at: string;
}

export interface Song {
  id: string;
  spotify_url: string;
  audio_url?: string;
  title: string;
  type: string;
  created_at: string;
}

export interface Event {
  id: string;
  title: string;
  date: string;
  description: string;
  emoji: string;
  created_at: string;
}

export interface LoveWord {
  id: string;
  quote: string;
  created_at: string;
}

export interface Settings {
  background_music_url: string;
  background_music_title: string;
  site_enabled: boolean;
}

export interface AppState {
  photos: Photo[];
  songs: Song[];
  events: Event[];
  love_words: LoveWord[];
  settings: Settings;
  isAdmin: boolean;
  isLoginModalOpen: boolean;
}

export interface AppContextType extends AppState {
  addPhoto: (photo: Omit<Photo, 'id' | 'created_at'>) => void;
  updatePhoto: (id: string, data: Partial<Photo>) => void;
  deletePhoto: (id: string) => void;
  addSong: (song: Omit<Song, 'id' | 'created_at'>) => void;
  updateSong: (id: string, data: Partial<Song>) => void;
  deleteSong: (id: string) => void;
  addEvent: (event: Omit<Event, 'id' | 'created_at'>) => void;
  updateEvent: (id: string, data: Partial<Event>) => void;
  deleteEvent: (id: string) => void;
  addLoveWord: (word: Omit<LoveWord, 'id' | 'created_at'>) => void;
  updateLoveWord: (id: string, data: Partial<LoveWord>) => void;
  deleteLoveWord: (id: string) => void;
  updateSettings: (data: Partial<Settings>) => void;
  setIsAdmin: (val: boolean) => void;
  setIsLoginModalOpen: (val: boolean) => void;
  checkAdmin: (password: string) => boolean;
}

const ADMIN_PASSWORD = 'AndreLulu#2022*';

const defaultSettings: Settings = {
  background_music_url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
  background_music_title: 'Our Love Song',
  site_enabled: true,
};

const initialPhotos: Photo[] = [
  {
    id: '1',
    image_url: 'https://images.unsplash.com/photo-1529634597503-139d3726fed5?w=600&h=800&fit=crop',
    caption: 'Our Beautiful Moments',
    description: 'Every moment with you is precious',
    created_at: '2022-02-14T00:00:00Z',
  },
  {
    id: '2',
    image_url: 'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=600&h=600&fit=crop',
    caption: 'Love is Beautiful',
    description: 'The way you look at me takes my breath away',
    created_at: '2022-03-14T00:00:00Z',
  },
  {
    id: '3',
    image_url: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=600&h=900&fit=crop',
    caption: 'Together Forever',
    description: 'Hand in hand, heart to heart',
    created_at: '2022-06-14T00:00:00Z',
  },
  {
    id: '4',
    image_url: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?w=600&h=700&fit=crop',
    caption: 'Sunset Lovers',
    description: 'Golden hour with my golden heart',
    created_at: '2022-09-14T00:00:00Z',
  },
  {
    id: '5',
    image_url: 'https://images.unsplash.com/photo-1544078751-58fee2d8a03b?w=600&h=600&fit=crop',
    caption: 'Our Adventure',
    description: 'Every adventure is better with you',
    created_at: '2023-02-14T00:00:00Z',
  },
  {
    id: '6',
    image_url: 'https://images.unsplash.com/photo-1518568814500-bf0f8d125f46?w=600&h=800&fit=crop',
    caption: 'Winter Love',
    description: 'Warm hearts in a cold world',
    created_at: '2023-12-14T00:00:00Z',
  },
];

const initialSongs: Song[] = [
  {
    id: '1',
    spotify_url: 'https://open.spotify.com/track/1dGr1c8CrMLDpJ6kVBmsIo',
    audio_url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    title: 'Lover — Taylor Swift',
    type: 'track',
    created_at: '2022-02-14T00:00:00Z',
  },
  {
    id: '2',
    spotify_url: 'https://open.spotify.com/track/5Q0Nhxo0l2bP3pNjp5sgji',
    audio_url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    title: 'Perfect — Ed Sheeran',
    type: 'track',
    created_at: '2022-05-20T00:00:00Z',
  },
  {
    id: '3',
    spotify_url: 'https://open.spotify.com/track/0nbXyq5TXYPCO7pr3N8a4I',
    audio_url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    title: 'Someone Like You — Adele',
    type: 'track',
    created_at: '2022-08-10T00:00:00Z',
  },
];

const initialEvents: Event[] = [
  {
    id: '1',
    title: 'First Meeting',
    date: '2022-01-15',
    description: 'The day our paths crossed and everything changed. That magical moment when I first saw you and knew you were different.',
    emoji: '💫',
    created_at: '2022-01-15T00:00:00Z',
  },
  {
    id: '2',
    title: 'First Date',
    date: '2022-02-14',
    description: 'Valentine\'s Day was the perfect day to spend with you. Coffee, laughter, and the beginning of forever.',
    emoji: '🌹',
    created_at: '2022-02-14T00:00:00Z',
  },
  {
    id: '3',
    title: 'First "I Love You"',
    date: '2022-03-20',
    description: 'Three words that changed everything. Your smile when you said it back was the most beautiful thing.',
    emoji: '❤️',
    created_at: '2022-03-20T00:00:00Z',
  },
  {
    id: '4',
    title: 'First Anniversary',
    date: '2023-02-14',
    description: 'One year of pure love, joy, and endless adventures together. Here\'s to many more.',
    emoji: '💍',
    created_at: '2023-02-14T00:00:00Z',
  },
  {
    id: '5',
    title: 'Our First Trip',
    date: '2023-07-22',
    description: 'Exploring the world together. Every place is magical with you by my side.',
    emoji: '✈️',
    created_at: '2023-07-22T00:00:00Z',
  },
  {
    id: '6',
    title: 'Second Anniversary',
    date: '2024-02-14',
    description: 'Two years stronger, deeper, and more beautiful than ever. You are my everything.',
    emoji: '✨',
    created_at: '2024-02-14T00:00:00Z',
  },
];

const initialLoveWords: LoveWord[] = [
  { id: '1', quote: 'Kamu adalah rumah paling hangat untuk hatiku. ❤️', created_at: '2022-02-14T00:00:00Z' },
  { id: '2', quote: 'Setiap detik bersamamu adalah hadiah terindah. 🎁', created_at: '2022-03-01T00:00:00Z' },
  { id: '3', quote: 'You are the reason my heart smiles. 💕', created_at: '2022-04-15T00:00:00Z' },
  { id: '4', quote: 'In a world full of temporary, you are permanent. 🌹', created_at: '2022-06-01T00:00:00Z' },
  { id: '5', quote: 'Aku mencintaimu lebih dari kemarin, tapi kurang dari besok. 💖', created_at: '2022-07-20T00:00:00Z' },
  { id: '6', quote: 'You are my today and all of my tomorrows. ✨', created_at: '2022-09-10T00:00:00Z' },
  { id: '7', quote: 'Hatiku hanya mengenal satu nama — LULU. 💗', created_at: '2023-01-01T00:00:00Z' },
  { id: '8', quote: 'Every love story is beautiful, but ours is my favorite. 📖', created_at: '2023-02-14T00:00:00Z' },
];

const AppContext = createContext<AppContextType | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [photos, setPhotos] = useState<Photo[]>(initialPhotos);
  const [songs, setSongs] = useState<Song[]>(initialSongs);
  const [events, setEvents] = useState<Event[]>(initialEvents);
  const [love_words, setLoveWords] = useState<LoveWord[]>(initialLoveWords);
  const [settings, setSettings] = useState<Settings>(defaultSettings);
  const [isAdmin, setIsAdmin] = useState<boolean>(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState<boolean>(false);

  const checkAdmin = useCallback((password: string) => {
    if (password === ADMIN_PASSWORD) {
      setIsAdmin(true);
      setIsLoginModalOpen(false);
      return true;
    }
    return false;
  }, []);

  // Photo operations
  const addPhoto = useCallback((photo: Omit<Photo, 'id' | 'created_at'>) => {
    const newPhoto = { ...photo, id: Date.now().toString(), created_at: new Date().toISOString() };
    setPhotos(prev => [...prev, newPhoto]);
  }, []);

  const updatePhoto = useCallback((id: string, data: Partial<Photo>) => {
    setPhotos(prev => prev.map(p => p.id === id ? { ...p, ...data } : p));
  }, []);

  const deletePhoto = useCallback((id: string) => {
    setPhotos(prev => prev.filter(p => p.id !== id));
  }, []);

  // Song operations
  const addSong = useCallback((song: Omit<Song, 'id' | 'created_at'>) => {
    const newSong = { ...song, id: Date.now().toString(), created_at: new Date().toISOString() };
    setSongs(prev => [...prev, newSong]);
  }, []);

  const updateSong = useCallback((id: string, data: Partial<Song>) => {
    setSongs(prev => prev.map(s => s.id === id ? { ...s, ...data } : s));
  }, []);

  const deleteSong = useCallback((id: string) => {
    setSongs(prev => prev.filter(s => s.id !== id));
  }, []);

  // Event operations
  const addEvent = useCallback((event: Omit<Event, 'id' | 'created_at'>) => {
    const newEvent = { ...event, id: Date.now().toString(), created_at: new Date().toISOString() };
    setEvents(prev => [...prev, newEvent]);
  }, []);

  const updateEvent = useCallback((id: string, data: Partial<Event>) => {
    setEvents(prev => prev.map(e => e.id === id ? { ...e, ...data } : e));
  }, []);

  const deleteEvent = useCallback((id: string) => {
    setEvents(prev => prev.filter(e => e.id !== id));
  }, []);

  // Love word operations
  const addLoveWord = useCallback((word: Omit<LoveWord, 'id' | 'created_at'>) => {
    const newWord = { ...word, id: Date.now().toString(), created_at: new Date().toISOString() };
    setLoveWords(prev => [...prev, newWord]);
  }, []);

  const updateLoveWord = useCallback((id: string, data: Partial<LoveWord>) => {
    setLoveWords(prev => prev.map(w => w.id === id ? { ...w, ...data } : w));
  }, []);

  const deleteLoveWord = useCallback((id: string) => {
    setLoveWords(prev => prev.filter(w => w.id !== id));
  }, []);

  // Settings
  const updateSettings = useCallback((data: Partial<Settings>) => {
    setSettings(prev => ({ ...prev, ...data }));
  }, []);

  return (
    <AppContext.Provider value={{
      photos, songs, events, love_words, settings,
      isAdmin, isLoginModalOpen,
      addPhoto, updatePhoto, deletePhoto,
      addSong, updateSong, deleteSong,
      addEvent, updateEvent, deleteEvent,
      addLoveWord, updateLoveWord, deleteLoveWord,
      updateSettings, setIsAdmin, setIsLoginModalOpen,
      checkAdmin,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
