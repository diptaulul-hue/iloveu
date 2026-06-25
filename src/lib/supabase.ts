// ANDRE & LULU ❤️
// Supabase Client Configuration
//
// ============================================
// SETUP SUPABASE:
// 1. Buat project di https://supabase.com
// 2. SQL Editor → jalankan schema di bawah
// 3. Dapatkan URL & Anon Key dari Settings → API
// 4. Set environment variables
// ============================================

import { createClient, type SupabaseClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.NEXT_PUBLIC_SUPABASE_URL || "";
const supabaseAnonKey = import.meta.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";

let supabase: SupabaseClient | null = null;
let supabaseEnabled = false;

try {
  if (supabaseUrl && supabaseAnonKey && !supabaseUrl.includes("your-project")) {
    supabase = createClient(supabaseUrl, supabaseAnonKey);
    supabaseEnabled = true;
    console.log("[Andre & Lulu] ✅ Supabase Live Mode Aktif ❤️");
  } else {
    console.log("[Andre & Lulu] Running in Demo Mode — aktifkan Supabase untuk realtime lintas device");
  }
} catch (e) {
  console.warn("[Andre & Lulu] Supabase init error:", e);
}

export { supabase, supabaseEnabled };

/*
============================================
SUPABASE SQL SCHEMA (jalankan di SQL Editor):
============================================

-- TABEL PHOTO GALLERY
CREATE TABLE IF NOT EXISTS photos (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  image_url TEXT NOT NULL,
  caption TEXT NOT NULL,
  description TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_photos_created_at ON photos(created_at DESC);

-- TABEL SONGS / SPOTIFY
CREATE TABLE IF NOT EXISTS songs (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  spotify_url TEXT NOT NULL,
  title TEXT,
  note TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_songs_created_at ON songs(created_at DESC);

-- TABEL TIMELINE EVENTS
CREATE TABLE IF NOT EXISTS events (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  date DATE NOT NULL,
  title TEXT NOT NULL,
  description TEXT,
  icon TEXT DEFAULT '💞',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_events_date ON events(date ASC);

-- TABEL LOVE WORDS / QUOTES
CREATE TABLE IF NOT EXISTS love_words (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  quote TEXT NOT NULL,
  author TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_love_words_created_at ON love_words(created_at DESC);

-- TABEL SETTINGS (single row)
CREATE TABLE IF NOT EXISTS settings (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  background_music_url TEXT NOT NULL DEFAULT '',
  background_music_title TEXT NOT NULL DEFAULT 'Love Piano – Lullaby for Lulu',
  hero_title TEXT NOT NULL DEFAULT 'ANDRE & LULU',
  hero_subtitle TEXT NOT NULL DEFAULT 'Two Souls. One Heart. Forever.',
  anniversary_date DATE NOT NULL DEFAULT '2022-02-14'
);

INSERT INTO settings (id, background_music_url, background_music_title, hero_title, hero_subtitle, anniversary_date)
VALUES (1, 
  'https://cdn.pixabay.com/audio/2022/10/30/audio_d1718ab41b.mp3',
  'Love Piano – Lullaby for Lulu',
  'ANDRE & LULU',
  'Two Souls. One Heart. Forever.',
  '2022-02-14'
) ON CONFLICT (id) DO NOTHING;

-- ENABLE ROW LEVEL SECURITY (RLS)
ALTER TABLE photos ENABLE ROW LEVEL SECURITY;
ALTER TABLE songs ENABLE ROW LEVEL SECURITY;
ALTER TABLE events ENABLE ROW LEVEL SECURITY;
ALTER TABLE love_words ENABLE ROW LEVEL SECURITY;
ALTER TABLE settings ENABLE ROW LEVEL SECURITY;

-- ALLOW SEMUA ORANG BACA
CREATE POLICY "photos_read" ON photos FOR SELECT USING (true);
CREATE POLICY "songs_read" ON songs FOR SELECT USING (true);
CREATE POLICY "events_read" ON events FOR SELECT USING (true);
CREATE POLICY "love_words_read" ON love_words FOR SELECT USING (true);
CREATE POLICY "settings_read" ON settings FOR SELECT USING (true);

-- ALLOW SEMUA ORANG WRITE (untuk admin via password check di frontend)
CREATE POLICY "photos_write" ON photos FOR ALL USING (true);
CREATE POLICY "songs_write" ON songs FOR ALL USING (true);
CREATE POLICY "events_write" ON events FOR ALL USING (true);
CREATE POLICY "love_words_write" ON love_words FOR ALL USING (true);
CREATE POLICY "settings_write" ON settings FOR ALL USING (true);

-- REALTIME
ALTER PUBLICATION supabase_realtime ADD TABLE photos;
ALTER PUBLICATION supabase_realtime ADD TABLE songs;
ALTER PUBLICATION supabase_realtime ADD TABLE events;
ALTER PUBLICATION supabase_realtime ADD TABLE love_words;
ALTER PUBLICATION supabase_realtime ADD TABLE settings;

*/
