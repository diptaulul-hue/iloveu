import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Lock, Eye, EyeOff, Heart, Sparkles } from 'lucide-react';
import { useApp } from '../contexts/AppContext';

export default function LoveLogin() {
  const { setIsLoginModalOpen, isLoginModalOpen, setIsAdmin } = useApp();
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [showDashboard, setShowDashboard] = useState(false);

  // Tabs
  type Tab = 'photos' | 'songs' | 'events' | 'love_words' | 'settings';
  const [activeTab, setActiveTab] = useState<Tab>('photos');

  // Form states
  const [newPhoto, setNewPhoto] = useState({ image_url: '', caption: '', description: '' });
  const [newSong, setNewSong] = useState({ spotify_url: '', audio_url: '', title: '', type: 'track' });
  const [newEvent, setNewEvent] = useState({ title: '', date: '', description: '', emoji: '❤️' });
  const [newLoveWord, setNewLoveWord] = useState({ quote: '' });
  const [editingItem, setEditingItem] = useState<string | null>(null);
  const [editData, setEditData] = useState<any>({});

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'AndreLulu#2022*') {
      setIsAdmin(true);
      setShowDashboard(true);
      setError('');
      setPassword('');
    } else {
      setError('Password yang kamu masukkan salah, sayang 💔');
    }
  };

  const closeLogin = () => {
    setIsLoginModalOpen(false);
    setError('');
    setPassword('');
    setShowDashboard(false);
  };

  return (
    <AnimatePresence>
      {isLoginModalOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLogin}
            className="fixed inset-0 bg-black/50 z-50 backdrop-blur-sm"
          />

          {/* Login Modal */}
          {!showDashboard ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 30 }}
              className="fixed inset-0 flex items-center justify-center z-50 p-4"
              onClick={closeLogin}
            >
              <div
                onClick={(e) => e.stopPropagation()}
                className="glass rounded-3xl p-8 max-w-md w-full soft-shadow-lg relative overflow-hidden"
              >
                <motion.div
                  animate={{ scale: [1, 1.1, 1], rotate: [0, 5, -5, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="absolute -top-6 -right-6 text-7xl opacity-20"
                >
                  ❤️
                </motion.div>

                <button
                  onClick={closeLogin}
                  className="absolute top-4 right-4 text-rose-300 hover:text-rose-500 transition-colors"
                >
                  <X size={20} />
                </button>

                <div className="text-center mb-6">
                  <motion.div
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className="text-5xl mb-3"
                  >
                    🗝️
                  </motion.div>
                  <h3 className="text-2xl font-playfair font-bold text-rose-600">Love Login</h3>
                  <p className="text-rose-400 text-sm mt-1 font-poppins">Masukkan password rahasia kita 💕</p>
                </div>

                <form onSubmit={handleLogin} className="space-y-4">
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-rose-300" size={18} />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => { setPassword(e.target.value); setError(''); }}
                      placeholder="Secret Password..."
                      className="w-full pl-10 pr-12 py-3 rounded-xl bg-white/50 border border-rose-200 focus:border-rose-400 focus:ring-2 focus:ring-rose-200 outline-none text-rose-700 placeholder-rose-300 font-poppins transition-all"
                      autoFocus
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-rose-300 hover:text-rose-500"
                    >
                      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>

                  {error && (
                    <motion.p
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-rose-500 text-sm text-center"
                    >
                      {error}
                    </motion.p>
                  )}

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    className="w-full py-3 bg-gradient-to-r from-rose-400 to-pink-500 text-white rounded-xl font-poppins font-medium shadow-lg shadow-rose-200 hover:shadow-rose-300 transition-all flex items-center justify-center gap-2"
                  >
                    <Heart size={18} className="fill-white" />
                    Enter Love Zone
                  </motion.button>
                </form>
              </div>
            </motion.div>
          ) : (
            /* ADMIN DASHBOARD */
            <AdminDashboard
              closeLogin={closeLogin}
              activeTab={activeTab}
              setActiveTab={setActiveTab}
              newPhoto={newPhoto}
              setNewPhoto={setNewPhoto}
              newSong={newSong}
              setNewSong={setNewSong}
              newEvent={newEvent}
              setNewEvent={setNewEvent}
              newLoveWord={newLoveWord}
              setNewLoveWord={setNewLoveWord}
              editingItem={editingItem}
              setEditingItem={setEditingItem}
              editData={editData}
              setEditData={setEditData}
            />
          )}
        </>
      )}
    </AnimatePresence>
  );
}

function AdminDashboard({
  closeLogin,
  activeTab,
  setActiveTab,
  newPhoto,
  setNewPhoto,
  newSong,
  setNewSong,
  newEvent,
  setNewEvent,
  newLoveWord,
  setNewLoveWord,
  editingItem,
  setEditingItem,
  editData,
  setEditData,
}: {
  closeLogin: () => void;
  activeTab: string;
  setActiveTab: (t: any) => void;
  newPhoto: any;
  setNewPhoto: (v: any) => void;
  newSong: any;
  setNewSong: (v: any) => void;
  newEvent: any;
  setNewEvent: (v: any) => void;
  newLoveWord: any;
  setNewLoveWord: (v: any) => void;
  editingItem: string | null;
  setEditingItem: (v: string | null) => void;
  editData: any;
  setEditData: (v: any) => void;
}) {
  const {
    photos, songs, events, love_words, settings,
    addPhoto, updatePhoto, deletePhoto,
    addSong, updateSong, deleteSong,
    addEvent, updateEvent, deleteEvent,
    addLoveWord, updateLoveWord, deleteLoveWord,
    updateSettings,
  } = useApp();

  const tabs = [
    { id: 'photos', label: '📸 Photos', count: photos.length },
    { id: 'songs', label: '🎵 Songs', count: songs.length },
    { id: 'events', label: '📅 Timeline', count: events.length },
    { id: 'love_words', label: '💝 Love Words', count: love_words.length },
    { id: 'settings', label: '⚙️ Settings', count: 0 },
  ];

  const handleAddPhoto = (e: React.FormEvent) => {
    e.preventDefault();
    addPhoto(newPhoto);
    setNewPhoto({ image_url: '', caption: '', description: '' });
  };

  const handleAddSong = (e: React.FormEvent) => {
    e.preventDefault();
    addSong(newSong);
    setNewSong({ spotify_url: '', audio_url: '', title: '', type: 'track' });
  };

  const handleAddEvent = (e: React.FormEvent) => {
    e.preventDefault();
    addEvent(newEvent);
    setNewEvent({ title: '', date: '', description: '', emoji: '❤️' });
  };

  const handleAddLoveWord = (e: React.FormEvent) => {
    e.preventDefault();
    addLoveWord(newLoveWord);
    setNewLoveWord({ quote: '' });
  };

  const handleSaveEdit = (type: string, id: string) => {
    switch (type) {
      case 'photo': updatePhoto(id, editData); break;
      case 'song': updateSong(id, editData); break;
      case 'event': updateEvent(id, editData); break;
      case 'love_word': updateLoveWord(id, editData); break;
    }
    setEditingItem(null);
    setEditData({});
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-gradient-to-br from-rose-50/95 to-pink-50/95 backdrop-blur-lg z-50 overflow-y-auto"
    >
      <div className="max-w-6xl mx-auto p-4 md:p-8 min-h-screen">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl md:text-4xl font-playfair font-bold text-rose-600 flex items-center gap-2">
              <Sparkles className="text-rose-400" />
              Love Admin
              <Sparkles className="text-rose-400" />
            </h2>
            <p className="text-rose-400 text-sm font-poppins mt-1">Manage your love story ❤️</p>
          </div>
          <button
            onClick={closeLogin}
            className="glass rounded-xl px-4 py-2 text-rose-500 hover:bg-rose-100 transition-colors font-poppins text-sm"
          >
            ✕ Close
          </button>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-2 mb-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-xl text-sm font-poppins font-medium transition-all ${
                activeTab === tab.id
                  ? 'bg-gradient-to-r from-rose-400 to-pink-500 text-white shadow-lg shadow-rose-200'
                  : 'glass text-rose-500 hover:bg-rose-100'
              }`}
            >
              {tab.label}
              {tab.count > 0 && (
                <span className={`ml-1 text-xs ${activeTab === tab.id ? 'text-white/80' : 'text-rose-400'}`}>
                  ({tab.count})
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Add Form */}
          <div className="lg:col-span-1">
            <div className="glass rounded-2xl p-6 soft-shadow sticky top-4">
              <h3 className="text-lg font-playfair font-bold text-rose-600 mb-4">
                Add New {activeTab === 'photos' ? 'Photo' : activeTab === 'songs' ? 'Song' : activeTab === 'events' ? 'Event' : activeTab === 'love_words' ? 'Love Word' : 'Setting'}
              </h3>

              {activeTab === 'photos' && (
                <form onSubmit={handleAddPhoto} className="space-y-3">
                  <input
                    value={newPhoto.image_url}
                    onChange={(e) => setNewPhoto({ ...newPhoto, image_url: e.target.value })}
                    placeholder="Image URL (Cloudinary)"
                    className="w-full px-3 py-2 rounded-lg bg-white/60 border border-rose-200 focus:border-rose-400 outline-none text-sm font-poppins"
                    required
                  />
                  <input
                    value={newPhoto.caption}
                    onChange={(e) => setNewPhoto({ ...newPhoto, caption: e.target.value })}
                    placeholder="Caption"
                    className="w-full px-3 py-2 rounded-lg bg-white/60 border border-rose-200 focus:border-rose-400 outline-none text-sm font-poppins"
                    required
                  />
                  <textarea
                    value={newPhoto.description}
                    onChange={(e) => setNewPhoto({ ...newPhoto, description: e.target.value })}
                    placeholder="Description"
                    className="w-full px-3 py-2 rounded-lg bg-white/60 border border-rose-200 focus:border-rose-400 outline-none text-sm font-poppins resize-none h-20"
                  />
                  <motion.button whileTap={{ scale: 0.97 }} type="submit" className="w-full py-2 bg-gradient-to-r from-rose-400 to-pink-500 text-white rounded-lg font-poppins text-sm font-medium">
                    + Add Photo
                  </motion.button>
                </form>
              )}

              {activeTab === 'songs' && (
                <form onSubmit={handleAddSong} className="space-y-3">
                  <input
                    value={newSong.title}
                    onChange={(e) => setNewSong({ ...newSong, title: e.target.value })}
                    placeholder="Song Title"
                    className="w-full px-3 py-2 rounded-lg bg-white/60 border border-rose-200 focus:border-rose-400 outline-none text-sm font-poppins"
                    required
                  />
                  <input
                    value={newSong.audio_url}
                    onChange={(e) => setNewSong({ ...newSong, audio_url: e.target.value })}
                    placeholder="Audio URL (MP3 direct link - for in-site play)"
                    className="w-full px-3 py-2 rounded-lg bg-white/60 border border-rose-200 focus:border-rose-400 outline-none text-sm font-poppins"
                  />
                  <p className="text-[11px] text-rose-400 px-1 -mt-1">🎵 Masukkan link MP3 (play langsung di website)</p>
                  <input
                    value={newSong.spotify_url}
                    onChange={(e) => setNewSong({ ...newSong, spotify_url: e.target.value })}
                    placeholder="Info / External Link (Spotify, YouTube, etc.) - optional"
                    className="w-full px-3 py-2 rounded-lg bg-white/60 border border-rose-200 focus:border-rose-400 outline-none text-sm font-poppins"
                  />
                  <select
                    value={newSong.type}
                    onChange={(e) => setNewSong({ ...newSong, type: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg bg-white/60 border border-rose-200 focus:border-rose-400 outline-none text-sm font-poppins"
                  >
                    <option value="track">Track</option>
                    <option value="album">Album</option>
                    <option value="playlist">Playlist</option>
                  </select>
                  <motion.button whileTap={{ scale: 0.97 }} type="submit" className="w-full py-2 bg-gradient-to-r from-rose-400 to-pink-500 text-white rounded-lg font-poppins text-sm font-medium">
                    + Add Song
                  </motion.button>
                </form>
              )}

              {activeTab === 'events' && (
                <form onSubmit={handleAddEvent} className="space-y-3">
                  <input
                    value={newEvent.title}
                    onChange={(e) => setNewEvent({ ...newEvent, title: e.target.value })}
                    placeholder="Event Title"
                    className="w-full px-3 py-2 rounded-lg bg-white/60 border border-rose-200 focus:border-rose-400 outline-none text-sm font-poppins"
                    required
                  />
                  <input
                    type="date"
                    value={newEvent.date}
                    onChange={(e) => setNewEvent({ ...newEvent, date: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg bg-white/60 border border-rose-200 focus:border-rose-400 outline-none text-sm font-poppins"
                    required
                  />
                  <textarea
                    value={newEvent.description}
                    onChange={(e) => setNewEvent({ ...newEvent, description: e.target.value })}
                    placeholder="Description"
                    className="w-full px-3 py-2 rounded-lg bg-white/60 border border-rose-200 focus:border-rose-400 outline-none text-sm font-poppins resize-none h-20"
                    required
                  />
                  <select
                    value={newEvent.emoji}
                    onChange={(e) => setNewEvent({ ...newEvent, emoji: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg bg-white/60 border border-rose-200 focus:border-rose-400 outline-none text-sm font-poppins"
                  >
                    {['❤️', '💕', '🌹', '💍', '✨', '🌹', '💫', '🥰', '💖', '🎁', '✈️', '🏠', '🎄'].map(em => (
                      <option key={em} value={em}>{em} {em}</option>
                    ))}
                  </select>
                  <motion.button whileTap={{ scale: 0.97 }} type="submit" className="w-full py-2 bg-gradient-to-r from-rose-400 to-pink-500 text-white rounded-lg font-poppins text-sm font-medium">
                    + Add Event
                  </motion.button>
                </form>
              )}

              {activeTab === 'love_words' && (
                <form onSubmit={handleAddLoveWord} className="space-y-3">
                  <textarea
                    value={newLoveWord.quote}
                    onChange={(e) => setNewLoveWord({ quote: e.target.value })}
                    placeholder="Romantic quote..."
                    className="w-full px-3 py-2 rounded-lg bg-white/60 border border-rose-200 focus:border-rose-400 outline-none text-sm font-poppins resize-none h-28"
                    required
                  />
                  <motion.button whileTap={{ scale: 0.97 }} type="submit" className="w-full py-2 bg-gradient-to-r from-rose-400 to-pink-500 text-white rounded-lg font-poppins text-sm font-medium">
                    + Add Love Word
                  </motion.button>
                </form>
              )}

              {activeTab === 'settings' && (
                <div className="space-y-3">
                  <input
                    value={settings.background_music_url}
                    onChange={(e) => updateSettings({ background_music_url: e.target.value })}
                    placeholder="Background Music URL"
                    className="w-full px-3 py-2 rounded-lg bg-white/60 border border-rose-200 focus:border-rose-400 outline-none text-sm font-poppins"
                  />
                  <input
                    value={settings.background_music_title}
                    onChange={(e) => updateSettings({ background_music_title: e.target.value })}
                    placeholder="Music Title"
                    className="w-full px-3 py-2 rounded-lg bg-white/60 border border-rose-200 focus:border-rose-400 outline-none text-sm font-poppins"
                  />
                  <p className="text-xs text-rose-400 font-poppins">Changes save automatically ✨</p>
                </div>
              )}
            </div>
          </div>

          {/* Items List */}
          <div className="lg:col-span-2 space-y-3">
            {activeTab === 'photos' && photos.map((photo) => (
              <ItemCard
                key={photo.id}
                type="photo"
                editingItem={editingItem}
                setEditingItem={setEditingItem}
                editData={editData}
                setEditData={setEditData}
                handleSaveEdit={handleSaveEdit}
                deleteFn={deletePhoto}
                item={photo}
              />
            ))}

            {activeTab === 'songs' && songs.map((song) => (
              <ItemCard
                key={song.id}
                type="song"
                editingItem={editingItem}
                setEditingItem={setEditingItem}
                editData={editData}
                setEditData={setEditData}
                handleSaveEdit={handleSaveEdit}
                deleteFn={deleteSong}
                item={song}
              />
            ))}

            {activeTab === 'events' && events.map((event) => (
              <ItemCard
                key={event.id}
                type="event"
                editingItem={editingItem}
                setEditingItem={setEditingItem}
                editData={editData}
                setEditData={setEditData}
                handleSaveEdit={handleSaveEdit}
                deleteFn={deleteEvent}
                item={event}
              />
            ))}

            {activeTab === 'love_words' && love_words.map((word) => (
              <ItemCard
                key={word.id}
                type="love_word"
                editingItem={editingItem}
                setEditingItem={setEditingItem}
                editData={editData}
                setEditData={setEditData}
                handleSaveEdit={handleSaveEdit}
                deleteFn={deleteLoveWord}
                item={word}
              />
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function ItemCard({
  type,
  editingItem,
  setEditingItem,
  editData,
  setEditData,
  handleSaveEdit,
  deleteFn,
  item,
}: {
  type: string;
  editingItem: string | null;
  setEditingItem: (v: string | null) => void;
  editData: any;
  setEditData: (v: any) => void;
  handleSaveEdit: (t: string, id: string) => void;
  deleteFn: (id: string) => void;
  item: any;
}) {
  const isEditing = editingItem === item.id;

  const handleEdit = () => {
    setEditingItem(item.id);
    setEditData({ ...item });
  };

  const handleSave = () => {
    handleSaveEdit(type, item.id);
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="glass rounded-xl p-4 soft-shadow"
    >
      {isEditing ? (
        <div className="space-y-2">
          {type === 'photo' && (
            <>
              <input
                value={editData.image_url || ''}
                onChange={(e) => setEditData({ ...editData, image_url: e.target.value })}
                className="w-full px-2 py-1 rounded bg-white/60 border border-rose-200 text-xs font-poppins"
              />
              <input
                value={editData.caption || ''}
                onChange={(e) => setEditData({ ...editData, caption: e.target.value })}
                placeholder="Caption"
                className="w-full px-2 py-1 rounded bg-white/60 border border-rose-200 text-xs font-poppins"
              />
              <input
                value={editData.description || ''}
                onChange={(e) => setEditData({ ...editData, description: e.target.value })}
                placeholder="Description"
                className="w-full px-2 py-1 rounded bg-white/60 border border-rose-200 text-xs font-poppins"
              />
            </>
          )}
          {type === 'song' && (
            <>
              <input
                value={editData.title || ''}
                onChange={(e) => setEditData({ ...editData, title: e.target.value })}
                placeholder="Song Title"
                className="w-full px-2 py-1 rounded bg-white/60 border border-rose-200 text-xs font-poppins"
              />
              <input
                value={editData.audio_url || ''}
                onChange={(e) => setEditData({ ...editData, audio_url: e.target.value })}
                placeholder="Audio URL (MP3 - for in-site play)"
                className="w-full px-2 py-1 rounded bg-white/60 border border-rose-200 text-xs font-poppins"
              />
              <input
                value={editData.spotify_url || ''}
                onChange={(e) => setEditData({ ...editData, spotify_url: e.target.value })}
                placeholder="External Link (optional)"
                className="w-full px-2 py-1 rounded bg-white/60 border border-rose-200 text-xs font-poppins"
              />
            </>
          )}
          {type === 'event' && (
            <>
              <input
                value={editData.title || ''}
                onChange={(e) => setEditData({ ...editData, title: e.target.value })}
                placeholder="Title"
                className="w-full px-2 py-1 rounded bg-white/60 border border-rose-200 text-xs font-poppins"
              />
              <input
                type="date"
                value={editData.date || ''}
                onChange={(e) => setEditData({ ...editData, date: e.target.value })}
                className="w-full px-2 py-1 rounded bg-white/60 border border-rose-200 text-xs font-poppins"
              />
              <textarea
                value={editData.description || ''}
                onChange={(e) => setEditData({ ...editData, description: e.target.value })}
                className="w-full px-2 py-1 rounded bg-white/60 border border-rose-200 text-xs font-poppins resize-none h-16"
              />
            </>
          )}
          {type === 'love_word' && (
            <textarea
              value={editData.quote || ''}
              onChange={(e) => setEditData({ ...editData, quote: e.target.value })}
              className="w-full px-2 py-1 rounded bg-white/60 border border-rose-200 text-xs font-poppins resize-none h-20"
            />
          )}
          <div className="flex gap-2">
            <button onClick={handleSave} className="px-3 py-1 bg-rose-400 text-white rounded-lg text-xs font-poppins">Save</button>
            <button onClick={() => setEditingItem(null)} className="px-3 py-1 bg-rose-100 text-rose-500 rounded-lg text-xs font-poppins">Cancel</button>
          </div>
        </div>
      ) : (
        <>
          <div className="flex items-start justify-between gap-3">
            <div className="flex-1 min-w-0">
              {type === 'photo' && (
                <div className="flex gap-3">
                  <img src={item.image_url} alt={item.caption} className="w-16 h-16 rounded-lg object-cover" />
                  <div className="flex-1 min-w-0">
                    <h4 className="font-playfair font-semibold text-rose-700 text-sm truncate">{item.caption}</h4>
                    <p className="text-rose-400 text-xs font-poppins truncate">{item.description}</p>
                    <p className="text-rose-300 text-[10px] font-poppins mt-1">{new Date(item.created_at).toLocaleDateString()}</p>
                  </div>
                </div>
              )}
              {type === 'song' && (
                <div>
                  <h4 className="font-playfair font-semibold text-rose-700 text-sm">🎵 {item.title}</h4>
                  <p className="text-rose-400 text-xs font-poppins truncate">{item.spotify_url}</p>
                  <p className="text-rose-300 text-[10px] font-poppins mt-1 capitalize">{item.type}</p>
                </div>
              )}
              {type === 'event' && (
                <div>
                  <h4 className="font-playfair font-semibold text-rose-700 text-sm">{item.emoji} {item.title}</h4>
                  <p className="text-rose-400 text-xs font-poppins">{item.date}</p>
                  <p className="text-rose-400 text-xs font-poppins mt-1 line-clamp-2">{item.description}</p>
                </div>
              )}
              {type === 'love_word' && (
                <p className="font-dancing text-lg text-rose-600 italic">"{item.quote}"</p>
              )}
            </div>
            <div className="flex gap-1 shrink-0">
              <button onClick={handleEdit} className="p-1.5 rounded-lg hover:bg-rose-100 text-rose-400 transition-colors">
                ✏️
              </button>
              <button onClick={() => deleteFn(item.id)} className="p-1.5 rounded-lg hover:bg-rose-100 text-rose-400 transition-colors">
                🗑️
              </button>
            </div>
          </div>
        </>
      )}
    </motion.div>
  );
}
