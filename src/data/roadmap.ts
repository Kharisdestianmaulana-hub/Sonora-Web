export type RoadmapStatus = "planned" | "in_progress" | "released";

export interface RoadmapItem {
  id: string;
  status: RoadmapStatus;
  category: { en: string; id: string };
  title: { en: string; id: string };
  desc: { en: string; id: string };
}

export interface RoadmapReleaseGroup {
  version: string;
  date: string;
  tagLabel: { en: string; id: string };
  items: RoadmapItem[];
}

/**
 * Edit this file directly (even on GitHub) to update Sonora's Roadmap.
 * Change any item's `status` between "planned", "in_progress", and "released".
 */
export const roadmapGroups: RoadmapReleaseGroup[] = [
  {
    version: "v1.3.0",
    date: "2026-12-10",
    tagLabel: { en: "Latest Release", id: "Rilis Terbaru" },
    items: [
      {
        id: "instant-playback",
        status: "released",
        category: { en: "Playback", id: "Pemutaran" },
        title: { en: "Instant Playback & Smart Network Modes", id: "Putar Instan & Mode Jaringan Pintar" },
        desc: {
          en: "Songs start immediately with Wi-Fi pre-buffering, persistent URL caching, and Auto Wi-Fi, Instant, or Data Saver modes.",
          id: "Lagu langsung berputar dengan pre-buffer Wi-Fi otomatis, cache URL persisten, dan mode Otomatis, Instan, atau Hemat Kuota.",
        },
      },
      {
        id: "charts-radar",
        status: "released",
        category: { en: "Home", id: "Beranda" },
        title: { en: "Music Charts & Release Radar", id: "Tangga Lagu & Release Radar" },
        desc: {
          en: "Indonesia and Global Top Songs chart switcher on Home plus new singles and albums from your top played artists.",
          id: "Tangga Lagu Musik Indonesia | Global di Beranda serta rilisan terbaru dari artis yang paling sering kamu putar.",
        },
      },
      {
        id: "local-music",
        status: "released",
        category: { en: "Library", id: "Perpustakaan" },
        title: { en: "On-Device Local Music & File Deletion", id: "Musik Lokal HP & Hapus File" },
        desc: {
          en: "Scan and play local MP3, M4A, and FLAC files in the Lokal tab with synced LRCLIB lyrics and direct device deletion.",
          id: "Pindai dan putar file MP3, M4A, dan FLAC di HP lewat tab Lokal lengkap dengan lirik LRCLIB serta hapus file langsung.",
        },
      },
      {
        id: "batch-download",
        status: "released",
        category: { en: "Offline", id: "Luring" },
        title: { en: "Batch Playlist & Album Download", id: "Unduh Semua Playlist & Album" },
        desc: {
          en: "One-tap Download All queueing for entire playlists, albums, and liked songs.",
          id: "Antrekan unduhan seluruh lagu dalam playlist, album, atau Lagu Disukai dengan satu ketukan.",
        },
      },
      {
        id: "share-to-sonora",
        status: "released",
        category: { en: "Sharing", id: "Berbagi" },
        title: { en: "Share to Sonora & Track Share Cards", id: "Share to Sonora & Kartu Lagu" },
        desc: {
          en: "Open YouTube or Spotify links directly from Android Share, and export dynamic-color Track Share Cards from Full Player.",
          id: "Buka tautan YouTube atau Spotify langsung dari menu Share Android, serta ekspor Kartu Lagu estetik dari Full Player.",
        },
      },
      {
        id: "auto-updater",
        status: "released",
        category: { en: "App Experience", id: "Pengalaman App" },
        title: { en: "In-App Auto-Updater & Adaptive Onboarding", id: "Cek Update Otomatis & Onboarding Baru" },
        desc: {
          en: "Stable/Beta GitHub release checker with direct APK install, optional background notifications, and 4-page Fresh vs 2-page Update onboarding.",
          id: "Cek rilis Stabil/Beta langsung dari GitHub dengan pasang APK otomatis, notifikasi latar belakang opsional, dan Onboarding adaptif.",
        },
      },
    ],
  },
  {
    version: "v1.2.0",
    date: "2026-12-06",
    tagLabel: { en: "Major Update", id: "Pembaruan Besar" },
    items: [
      {
        id: "sonora-vibes",
        status: "released",
        category: { en: "Discovery", id: "Eksplorasi" },
        title: { en: "Sonora Vibes", id: "Sonora Vibes" },
        desc: {
          en: "Full-screen vertical music video discovery feed with taste-based curation, chorus-hook start, and swipe pre-caching.",
          id: "Feed video musik vertikal layar penuh dengan kurasi selera musik, mulai dari bagian reff, dan pre-cache saat digeser.",
        },
      },
      {
        id: "sonora-wrapped",
        status: "released",
        category: { en: "Analytics", id: "Analitik" },
        title: { en: "Sonora Wrapped & Recap Hub", id: "Sonora Wrapped & Recap Hub" },
        desc: {
          en: "Animated 8-slide annual listening Story, Genre Analytics, Top 100 local playlist saving, and Gallery export.",
          id: "Story kilas balik 8 slide tahunan, Analisis Genre, simpan playlist Top 100 lokal, dan ekspor kartu ke Galeri.",
        },
      },
      {
        id: "widgets-driving",
        status: "released",
        category: { en: "Widgets & Player", id: "Widget & Pemutar" },
        title: { en: "Material You Widgets, Driving & Desktop Mode", id: "Widget Material You, Mode Berkendara & Desktop" },
        desc: {
          en: "4x1, 4x2, and 2x2 dynamic home widgets, oversized Driving Mode, 2-panel landscape Desktop Mode, and Smart Sleep Timer.",
          id: "Widget layar utama 4x1, 4x2, dan 2x2 dinamis, Mode Berkendara tombol besar, Mode Desktop 2 panel, dan Sleep Timer pintar.",
        },
      },
      {
        id: "m3-expressive",
        status: "released",
        category: { en: "Design", id: "Desain" },
        title: { en: "Material 3 Expressive UI Overhaul", id: "Perombakan UI Material 3 Expressive" },
        desc: {
          en: "Floating Pill Navigation, Wavy Mini Player, ExpressiveFlower badges, SharedTransitionLayout, and 5-band Equalizer.",
          id: "Navigasi Pill melayang, Mini Player gelombang, bentuk ExpressiveFlower, animasi SharedTransition, dan Equalizer 5-band.",
        },
      },
    ],
  },
  {
    version: "v1.0.0-beta",
    date: "2026-11-29",
    tagLabel: { en: "Initial Public Beta", id: "Beta Publik Pertama" },
    items: [
      {
        id: "core-player",
        status: "released",
        category: { en: "Foundation", id: "Pondasi" },
        title: { en: "Ad-Free Streaming, Search, Auto Radio & Offline Downloads", id: "Streaming Bebas Iklan, Pencarian, Auto Radio & Unduhan Luring" },
        desc: {
          en: "Core YouTube Music playback, synced LRCLIB lyrics, Skip Silence, local .sonora backup, and Material You theming.",
          id: "Pemutar musik inti tanpa iklan, lirik sinkron LRCLIB, Skip Silence, cadangan .sonora, dan tema Material You.",
        },
      },
    ],
  },
];
