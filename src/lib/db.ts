// ANDRE & LULU ❤️
// Database Layer — Supabase Realtime + Cloudinary
//
// Semua data menggunakan Supabase untuk realtime sync via channel().on()

import { supabase, supabaseEnabled } from "./supabase";
import { uploadToCloudinary, cloudinaryEnabled } from "./cloudinary";

// ============================================================
// TYPES
// ============================================================

export type Photo = {
  id: string;
  image_url: string;
  caption: string;
  description?: string | null;
  created_at: string;
};

export type Song = {
  id: string;
  spotify_url: string;
  title?: string | null;
  note?: string | null;
  created_at: string;
};

export type LoveEvent = {
  id: string;
  date: string;
  title: string;
  description: string;
  icon?: string | null;
  created_at: string;
};

export type LoveWord = {
  id: string;
  quote: string;
  author?: string | null;
  created_at: string;
};

export type SiteSettings = {
  id: number;
  background_music_url: string;
  background_music_title: string;
  hero_title: string;
  hero_subtitle: string;
  anniversary_date: string;
};

type Unsubscribe = () => void;

const __s = (): Exclude<typeof supabase, null> => { if (!supabase) throw new Error("Supabase not ready"); return supabase; };

// ============================================================
// DEMO MODE DATA
// ============================================================

const seedPhotos: Photo[] = [
  { id: "dp1", image_url: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?q=80&w=1200&auto=format&fit=crop", caption: "Sore di Florence", description: "Gelato pertama kita berdua.", created_at: new Date(Date.now()-86400000*20).toISOString() },
  { id: "dp2", image_url: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?q=80&w=1200&auto=format&fit=crop", caption: "Golden Hour", description: "Cahaya yang memelukmu.", created_at: new Date(Date.now()-86400000*40).toISOString() },
  { id: "dp3", image_url: "https://images.unsplash.com/photo-1529636798458-92182e662485?q=80&w=1200&auto=format&fit=crop", caption: "Paris di hati kita", description: "Gerimis tipis, tawa keras.", created_at: new Date(Date.now()-86400000*60).toISOString() },
  { id: "dp4", image_url: "https://images.unsplash.com/photo-1504196606672-aef5c9cefc88?q=80&w=1200&auto=format&fit=crop", caption: "Sarapan santai", description: "Minggu itu milik kita.", created_at: new Date(Date.now()-86400000*80).toISOString() },
  { id: "dp5", image_url: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=1200&auto=format&fit=crop", caption: "Sunset di rumah", description: "Tempat favorit.", created_at: new Date(Date.now()-86400000*120).toISOString() },
];

const seedSongs: Song[] = [
  { id: "ds1", spotify_url: "https://open.spotify.com/track/0V3wPSX9ygBnCm8psDIegu", title: "Perfect - Ed Sheeran", note: "Lagu dansa", created_at: new Date().toISOString() },
  { id: "ds2", spotify_url: "https://open.spotify.com/track/1dGr1c8CrMLDpV6mPbImSI", title: "All of Me - John Legend", note: "Slow dance pertama", created_at: new Date().toISOString() },
];

const seedEvents: LoveEvent[] = [
  { id: "de1", date: "2022-02-14", title: "Awal dari segalanya", description: "Dua hati bilang iya.", icon: "💘", created_at: new Date("2022-02-14").toISOString() },
  { id: "de2", date: "2022-06-10", title: "Trip pertama", description: "Ketemu kamu lagi.", icon: "🚞", created_at: new Date("2022-06-10").toISOString() },
  { id: "de3", date: "2023-11-02", title: "Rumah kita", description: "Pulang bersama.", icon: "🏡", created_at: new Date("2023-11-02").toISOString() },
];

const seedWords: LoveWord[] = [
  { id: "dw1", quote: "Aku akan memilihmu di semua kehidupan, di semua semesta.", author: "Andre untuk Lulu", created_at: new Date().toISOString() },
  { id: "dw2", quote: "Cinta kita itu tenang. Itu rumah. Itu tawa di dapur.", author: "Lulu", created_at: new Date().toISOString() },
  { id: "dw3", quote: "Mencintaimu itu mudah — karena aku menemukan rumah di matamu.", author: "Andre", created_at: new Date().toISOString() },
];

const seedSettings: SiteSettings = {
  id: 1,
  background_music_url: "https://cdn.pixabay.com/audio/2022/10/30/audio_d1718ab41b.mp3",
  background_music_title: "Love Piano – Lullaby for Lulu",
  hero_title: "ANDRE & LULU",
  hero_subtitle: "Two Souls. One Heart. Forever.",
  anniversary_date: "2022-02-14",
};

let demoStore = {
  photos: [...seedPhotos],
  songs: [...seedSongs],
  events: [...seedEvents],
  loveWords: [...seedWords],
  settings: { ...seedSettings },
};

type DemoTable = keyof typeof demoStore;
type ListenerMap = Map<DemoTable, Set<(data: any) => void>>;
const listenerSet: ListenerMap = new Map();

function notify(table: DemoTable, data: any) {
  const s = listenerSet.get(table);
  if (s) s.forEach(fn => fn(data));
}

// Cross-tab sync
try {
  const bc = typeof window !== "undefined" ? new BroadcastChannel("andre-lulu-sync") : null;
  if (bc) bc.onmessage = (e: MessageEvent) => {
    const t = e.data?.table as DemoTable;
    if (t && t in demoStore) notify(t, (demoStore as any)[t]);
  };
} catch {}

function broadcast(table: DemoTable) {
  try {
    if (typeof window === "undefined") return;
    const bc = new BroadcastChannel("andre-lulu-sync");
    bc.postMessage({ table, ts: Date.now(), _a: true });
    setTimeout(() => bc.close(), 100);
  } catch {}
}

// ============================================================
// SUBSCRIBE FUNCTIONS
// ============================================================

export function subscribePhotos(cb: (data: Photo[]) => void): Unsubscribe {
  if (!supabaseEnabled || !supabase) return makeSub("photos", cb);
  const s = __s();
  s.from("photos").select("*").order("created_at", { ascending: false }).then(r => { if (r.data) cb(r.data); });
  const ch = s.channel("ph")
    .on("postgres_changes", { event: "*", schema: "public", table: "photos" }, async () => {
      const r = await s.from("photos").select("*").order("created_at", { ascending: false });
      if (r.data) cb(r.data);
    })
    .subscribe();
  return () => void s.removeChannel(ch);
}

export function subscribeSongs(cb: (data: Song[]) => void): Unsubscribe {
  if (!supabaseEnabled || !supabase) return makeSub("songs", cb);
  const s = __s();
  s.from("songs").select("*").order("created_at", { ascending: false }).then(r => { if (r.data) cb(r.data); });
  const ch = s.channel("so")
    .on("postgres_changes", { event: "*", schema: "public", table: "songs" }, async () => {
      const r = await s.from("songs").select("*").order("created_at", { ascending: false });
      if (r.data) cb(r.data);
    })
    .subscribe();
  return () => void s.removeChannel(ch);
}

export function subscribeEvents(cb: (data: LoveEvent[]) => void): Unsubscribe {
  if (!supabaseEnabled || !supabase) return makeSub("events", cb);
  const s = __s();
  s.from("events").select("*").order("date", { ascending: true }).then(r => { if (r.data) cb(r.data); });
  const ch = s.channel("ev")
    .on("postgres_changes", { event: "*", schema: "public", table: "events" }, async () => {
      const r = await s.from("events").select("*").order("date", { ascending: true });
      if (r.data) cb(r.data);
    })
    .subscribe();
  return () => void s.removeChannel(ch);
}

export function subscribeLoveWords(cb: (data: LoveWord[]) => void): Unsubscribe {
  if (!supabaseEnabled || !supabase) return makeSub("loveWords", cb);
  const s = __s();
  s.from("love_words").select("*").order("created_at", { ascending: false }).then(r => { if (r.data) cb(r.data); });
  const ch = s.channel("lw")
    .on("postgres_changes", { event: "*", schema: "public", table: "love_words" }, async () => {
      const r = await s.from("love_words").select("*").order("created_at", { ascending: false });
      if (r.data) cb(r.data);
    })
    .subscribe();
  return () => void s.removeChannel(ch);
}

export function subscribeSettings(cb: (data: SiteSettings) => void): Unsubscribe {
  if (!supabaseEnabled || !supabase) return makeSubSettings(cb);
  const s = __s();
  s.from("settings").select("*").eq("id", 1).single().then(r => { if (r.data) cb(r.data as SiteSettings); });
  const ch = s.channel("st")
    .on("postgres_changes", { event: "*", schema: "public", table: "settings" }, async () => {
      const r = await s.from("settings").select("*").eq("id", 1).single();
      if (r.data) cb(r.data as SiteSettings);
    })
    .subscribe();
  return () => void s.removeChannel(ch);
}

function makeSub<T>(table: DemoTable, cb: (data: T[]) => void): Unsubscribe {
  const arr = (demoStore as any)[table] as T[];
  cb(arr);
  const fn: any = cb;
  let set = listenerSet.get(table); if (!set) { set = new Set(); listenerSet.set(table, set); }
  set.add(fn);
  return () => set.delete(fn);
}

function makeSubSettings(cb: (data: SiteSettings) => void): Unsubscribe {
  cb(demoStore.settings);
  const fn: any = cb;
  let set = listenerSet.get("settings"); if (!set) { set = new Set(); listenerSet.set("settings", set); }
  set.add(fn);
  return () => set.delete(fn);
}

// ============================================================
// CRUD — PHOTOS
// ============================================================

async function fileToDataURL(file: File): Promise<string> {
  return new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(r.result as string); r.onerror = rej; r.readAsDataURL(file); });
}

export async function addPhoto(input: { caption: string; description?: string; imageUrl?: string; file?: File | null }) {
  let imageUrl = input.imageUrl || "";
  if (input.file && cloudinaryEnabled) {
    imageUrl = await uploadToCloudinary(input.file);
  } else if (input.file) {
    imageUrl = await fileToDataURL(input.file);
  }

  if (!supabaseEnabled || !supabase) {
    const p: Photo = { id: "p_" + Math.random().toString(36).slice(2, 9), image_url: imageUrl, caption: input.caption, description: input.description || "", created_at: new Date().toISOString() };
    demoStore.photos.unshift(p);
    notify("photos", [...demoStore.photos]); broadcast("photos");
    return p.id;
  }
  const { data, error } = await __s().from("photos").insert({ image_url: imageUrl, caption: input.caption, description: input.description || "" }).select().single();
  if (error) throw error;
  return data.id;
}

export async function updatePhoto(id: string, data: Partial<Photo> & { file?: File | null }) {
  if (!supabaseEnabled || !supabase) {
    const i = demoStore.photos.findIndex(p => p.id === id);
    if (i >= 0) {
      let url = data.image_url ?? demoStore.photos[i].image_url;
      if (data.file) url = await fileToDataURL(data.file);
      demoStore.photos[i] = { ...demoStore.photos[i], ...data, image_url: url, file: undefined } as Photo;
    }
    notify("photos", [...demoStore.photos]); broadcast("photos"); return;
  }
  const up: Record<string, any> = {};
  if (data.caption !== undefined) up.caption = data.caption;
  if (data.description !== undefined) up.description = data.description;
  if (data.file && cloudinaryEnabled) up.image_url = await uploadToCloudinary(data.file);
  else if (data.image_url) up.image_url = data.image_url;
  const { error } = await __s().from("photos").update(up).eq("id", id);
  if (error) throw error;
}

export async function deletePhoto(id: string) {
  if (!supabaseEnabled || !supabase) {
    demoStore.photos = demoStore.photos.filter(p => p.id !== id);
    notify("photos", [...demoStore.photos]); broadcast("photos"); return;
  }
  const { error } = await __s().from("photos").delete().eq("id", id);
  if (error) throw error;
}

// ============================================================
// CRUD — SONGS
// ============================================================

export async function addSong(input: { spotifyUrl: string; title?: string; note?: string }) {
  if (!supabaseEnabled || !supabase) {
    const s: Song = { id: "s_" + Math.random().toString(36).slice(2, 8), spotify_url: input.spotifyUrl, title: input.title || "", note: input.note || "", created_at: new Date().toISOString() };
    demoStore.songs.unshift(s);
    notify("songs", [...demoStore.songs]); broadcast("songs"); return s.id;
  }
  const { data, error } = await __s().from("songs").insert({ spotify_url: input.spotifyUrl, title: input.title || "", note: input.note || "" }).select().single();
  if (error) throw error;
  return data.id;
}

export async function updateSong(id: string, data: Partial<Song>) {
  if (!supabaseEnabled || !supabase) {
    const i = demoStore.songs.findIndex(s => s.id === id);
    if (i >= 0) demoStore.songs[i] = { ...demoStore.songs[i], ...data };
    notify("songs", [...demoStore.songs]); broadcast("songs"); return;
  }
  const u: any = {};
  if (data.spotify_url !== undefined) u.spotify_url = data.spotify_url;
  if (data.title !== undefined) u.title = data.title;
  if (data.note !== undefined) u.note = data.note;
  const { error } = await __s().from("songs").update(u).eq("id", id);
  if (error) throw error;
}

export async function deleteSong(id: string) {
  if (!supabaseEnabled || !supabase) { demoStore.songs = demoStore.songs.filter(s => s.id !== id); notify("songs", [...demoStore.songs]); broadcast("songs"); return; }
  const { error } = await __s().from("songs").delete().eq("id", id);
  if (error) throw error;
}

// ============================================================
// CRUD — EVENTS
// ============================================================

export async function addEvent(input: { date: string; title: string; description: string; icon?: string }) {
  if (!supabaseEnabled || !supabase) {
    const e: LoveEvent = { id: "e_" + Math.random().toString(36).slice(2, 8), date: input.date, title: input.title, description: input.description, icon: input.icon || "💞", created_at: new Date().toISOString() };
    demoStore.events.push(e);
    notify("events", [...demoStore.events]); broadcast("events"); return e.id;
  }
  const { data, error } = await __s().from("events").insert(input).select().single();
  if (error) throw error;
  return data.id;
}

export async function updateEvent(id: string, data: Partial<LoveEvent>) {
  if (!supabaseEnabled || !supabase) {
    const i = demoStore.events.findIndex(e => e.id === id);
    if (i >= 0) demoStore.events[i] = { ...demoStore.events[i], ...data };
    notify("events", [...demoStore.events]); broadcast("events"); return;
  }
  const { error } = await __s().from("events").update(data as any).eq("id", id);
  if (error) throw error;
}

export async function deleteEvent(id: string) {
  if (!supabaseEnabled || !supabase) { demoStore.events = demoStore.events.filter(e => e.id !== id); notify("events", [...demoStore.events]); broadcast("events"); return; }
  const { error } = await __s().from("events").delete().eq("id", id);
  if (error) throw error;
}

// ============================================================
// CRUD — LOVE WORDS
// ============================================================

export async function addLoveWord(input: { quote: string; author?: string }) {
  if (!supabaseEnabled || !supabase) {
    const w: LoveWord = { id: "w_" + Math.random().toString(36).slice(2, 8), quote: input.quote, author: input.author || "", created_at: new Date().toISOString() };
    demoStore.loveWords.unshift(w);
    notify("loveWords", [...demoStore.loveWords]); broadcast("loveWords"); return w.id;
  }
  const { data, error } = await __s().from("love_words").insert(input).select().single();
  if (error) throw error;
  return data.id;
}

export async function updateLoveWord(id: string, data: Partial<LoveWord>) {
  if (!supabaseEnabled || !supabase) {
    const i = demoStore.loveWords.findIndex(w => w.id === id);
    if (i >= 0) demoStore.loveWords[i] = { ...demoStore.loveWords[i], ...data };
    notify("loveWords", [...demoStore.loveWords]); broadcast("loveWords"); return;
  }
  const { error } = await __s().from("love_words").update(data as any).eq("id", id);
  if (error) throw error;
}

export async function deleteLoveWord(id: string) {
  if (!supabaseEnabled || !supabase) { demoStore.loveWords = demoStore.loveWords.filter(w => w.id !== id); notify("loveWords", [...demoStore.loveWords]); broadcast("loveWords"); return; }
  const { error } = await __s().from("love_words").delete().eq("id", id);
  if (error) throw error;
}

// ============================================================
// SETTINGS
// ============================================================

export async function saveSettings(settings: SiteSettings) {
  if (!supabaseEnabled || !supabase) {
    Object.assign(demoStore.settings, settings);
    notify("settings", demoStore.settings); broadcast("settings"); return;
  }
  const { error } = await __s().from("settings").upsert({
    id: 1,
    background_music_url: settings.background_music_url || "",
    background_music_title: settings.background_music_title || "",
    hero_title: settings.hero_title || "",
    hero_subtitle: settings.hero_subtitle || "",
    anniversary_date: settings.anniversary_date || "2022-02-14",
  }, { onConflict: "id" });
  if (error) throw error;
}

export async function ensureSeed() {
  if (!supabaseEnabled || !supabase) return;
  const { count } = await __s().from("settings").select("*", { count: "exact", head: true });
  if (!count) await saveSettings(seedSettings);
}

export { supabaseEnabled, cloudinaryEnabled };
