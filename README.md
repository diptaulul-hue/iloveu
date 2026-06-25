# ANDRE & LULU ❤️

Website romantis premium dengan **Supabase Realtime** + **Cloudinary Storage**.

## ✨ Fitur

- **Realtime Sync (Supabase Channel)** — Semua perubahan muncul di semua device tanpa refresh
- **Cloudinary Storage** — Upload foto ke Cloudinary, URL tersimpan di Supabase
- **Love Music** — Musik background autoplay, realtime untuk semua pengunjung
- **Galeri Foto** — Masonry grid, lightbox, upload ke Cloudinary
- **Spotify Embed** — Track/album/playlist otomatis
- **Timeline Cinta** — Kisah perjalanan hubungan
- **Kata-Kata Cinta** — Kutipan romantis berputar
- **Admin Dashboard** — CRUD lengkap, realtime sync
- **Login** — Password only (`AndreLulu#2022*`)

## ⚡ Setup

### 1. Supabase

1. Buat project di [supabase.com](https://supabase.com) (Free)
2. Buka **SQL Editor**, jalankan schema dari `src/lib/supabase.ts`
3. Copy **URL** dan **Anon Key** dari Settings → API → Project API keys

### 2. Cloudinary (Opsional tapi Direkomendasikan)

1. Daftar di [cloudinary.com](https://cloudinary.com) (Free 25GB/bulan)
2. Dapatkan Cloud Name, API Key, API Secret
3. Buat **Unsigned Upload Preset**:
   - Settings → Upload → Add upload preset
   - Name: `andre-lulu-unsigned`
   - Mode: Unsigned
   - Folder: `andre-lulu/photos`

### 3. Environment Variables

```bash
cp .env.example .env
```

Isi `.env`:
```env
NEXT_PUBLIC_SUPABASE_URL=https://xxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...
CLOUDINARY_CLOUD_NAME=your-name
CLOUDINARY_API_KEY=1234567890
CLOUDINARY_API_SECRET=abcdef123456
ADMIN_PASSWORD=AndreLulu#2022*
```

### 4. Jalankan

```bash
npm install
npm run dev
```

## 🚀 Deploy ke Vercel

```bash
npm run build
vercel --prod
```

Set environment variables di Vercel dashboard.

## 📊 Struktur Database (Supabase)

| Tabel | Deskripsi | Fields |
|-------|-----------|--------|
| `photos` | Galeri foto | id, image_url, caption, description, created_at |
| `songs` | Spotify lagu | id, spotify_url, title, note, created_at |
| `events` | Timeline | id, date, title, description, icon, created_at |
| `love_words` | Kata cinta | id, quote, author, created_at |
| `settings` | Konfigurasi site | id(1), background_music_url, hero_title, dll |

Semua tabel pakai **Realtime Replication** via `channel().on()`.

## 🔑 Password Admin

Default: `AndreLulu#2022*`  
Ubah via env: `ADMIN_PASSWORD=password-mu`

---

Dibuat dengan ❤️ untuk Andre & Lulu
