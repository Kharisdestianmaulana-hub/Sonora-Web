export const translations = {
  en: {
    nav: {
      app: "App",
      guides: "Guides",
      developers: "Developers",
      stage: "Explore",
      pillars: "Highlights",
      install: "Install",
      faq: "FAQ",
      download: "Download",
      mega: {
        exploreDesc: "Preview all 7 app modes & screens",
        pillarsDesc: "Smooth sound, offline & dynamic look",
        installDesc: "Start listening in 30 seconds",
        faqDesc: "Common answers for new listeners",
        bannerTitle: "New in v1.2.0: Sonora Vibes & Wrapped",
        bannerCta: "Download →",
      },
    },
    banner: {
      cta: "Download v1.2.0 →",
      text: "Latest Sonora version available",
      textMobile: "New release out",
    },
    hero: {
      badge: "Version 1.2.0 • Material You Design",
      titleLine1: "Music that",
      titleAccent: "feels alive.",
      subtitle:
        "A lightweight, ad-free Android music app built for everyday listening. Play songs smoothly, follow live lyrics over music videos, discover tracks with Vibes, and save music for offline trips.",
      ctaPrimary: "Download App (APK)",
      ctaSecondary: "Read Guides",
      chip1: "No Ads",
      chip2: "19.5 MB App",
      chip3: "Android 8.0+",
      chip4: "100% Free",
    },
    stage: {
      eyebrow: "Inside the app",
      title: "Every listening moment, covered",
      subtitle:
        "Pick any feature on the left to preview the real app screen—including wide landscape mode for tablets and desks.",
      items: [
        {
          id: "vibes",
          tag: "01 • Discovery",
          title: "Sonora Vibes",
          desc: "Swipe through vertical music videos tailored to your taste, jumping straight to the catchy chorus so you can find new favorites fast.",
          img: "/images/vibes.webp",
          landscape: false,
        },
        {
          id: "lyrics",
          tag: "02 • Lyrics & Video",
          title: "Music Video & Live Lyrics",
          desc: "Switch between album cover, official music video, or gentle animated art with lyrics that scroll in time—plus shareable lyric quote cards.",
          img: "/images/lyrics.webp",
          landscape: false,
        },
        {
          id: "wrapped",
          tag: "03 • Year in Review",
          title: "Sonora Wrapped",
          desc: "An auto-playing 8-slide story of your favorite artists, genres, and listening habits that you can pause, save to Gallery, or turn into a Top 100 playlist.",
          img: "/images/wrapped.webp",
          landscape: false,
        },
        {
          id: "analytics",
          tag: "04 • Insights",
          title: "Listening Stats",
          desc: "See your daily streaks, peak listening hours, favorite genres, and how often you finish full tracks.",
          img: "/images/analytics.webp",
          landscape: false,
        },
        {
          id: "driving",
          tag: "05 • On The Road",
          title: "Driving Mode",
          desc: "Extra-large, high-contrast buttons that keep your screen awake so you can skip or pause safely with a quick glance.",
          img: "/images/driving.webp",
          landscape: false,
        },
        {
          id: "desktop",
          tag: "06 • Landscape",
          title: "Desktop Mode",
          desc: "Turn your phone or tablet sideways for a clean two-panel view with big album art on the left and live lyrics on the right.",
          img: "/images/desktop.webp",
          landscape: true,
        },
        {
          id: "downloads",
          tag: "07 • Offline",
          title: "Save for Offline",
          desc: "Pick smaller files to save storage or higher quality for crisp headphones, saved right into your Downloads/Sonora folder.",
          img: "/images/downloads.webp",
          landscape: false,
        },
      ],
    },
    pillars: {
      eyebrow: "Why Sonora",
      title: "Simple, thoughtful, never bloated",
      subtitle:
        "Designed to open fast, respect your battery, and stay out of the way of your music.",
      audio: {
        badge: "Audio & Controls",
        title: "Dial in how it sounds",
        desc: "Shape bass and vocals with the built-in Equalizer, blend songs with smooth Crossfade, skip quiet gaps, and let the Sleep Timer fade out over 10 seconds.",
        pills: ["Equalizer On", "Crossfade 4s", "Skip Gaps On", "Sleep Fade 10s"],
      },
      lyrics: {
        badge: "Live Lyrics",
        line1: "Sing along, word by word",
        line2: "Every beat lights up in time",
        line3: "Save favorite lines as cards",
        title: "Lyrics that move with the song",
        desc: "Switch between album cover, official video, or animated art—and share your favorite lines as quote cards.",
      },
      offline: {
        badge: "Offline & Backup",
        title: "Your music stays yours",
        desc: "Save songs for flights or commutes into Downloads/Sonora, and back up your playlists and history into one .sonora file.",
        pill1: "Downloads/Sonora",
        pill2: "backup.sonora",
      },
      theme: {
        badge: "Material You",
        title: "Tap a color to try it live",
        desc: "Colors shift naturally to match your wallpaper or album cover—with zero ads or clutter.",
      },
    },
    useCases: {
      eyebrow: "Everyday Moments",
      title: "Fits right into your day",
      items: [
        {
          title: "On the road",
          desc: "Driving Mode gives you extra-large buttons and keeps your screen awake.",
        },
        {
          title: "Offline & flights",
          desc: "Save tracks to Downloads/Sonora so music keeps playing without signal.",
        },
        {
          title: "At your desk",
          desc: "Desktop Mode splits your screen cleanly between artwork and live lyrics.",
        },
        {
          title: "Before sleep",
          desc: "Smart Sleep Timer lowers the volume softly over 10 seconds before pausing.",
        },
      ],
    },
    trust: {
      eyebrow: "Different & Safe",
      title: "Built better, built transparent",
      compareTitle: "Everyday listening vs. Sonora",
      compareRows: [
        { label: "Audio ads between songs", usual: "Frequent breaks", sonora: "Never" },
        { label: "Live lyrics & quote cards", usual: "Often locked", sonora: "Included free" },
        { label: "Save music offline", usual: "Paid plan needed", sonora: "Direct to phone" },
        { label: "App colors & look", usual: "Fixed layout", sonora: "Follows wallpaper" },
      ],
      privacyBadge: "Privacy & Safety",
      privacyTitle: "Safe to install, open to inspect",
      privacyDesc: "No sneaky trackers, no forced Google login, and full source code available for anyone to verify.",
      privacyPoints: [
        "No Google account required to stream or download",
        "Zero tracking SDKs or background ad services",
        "100% open source on GitHub—anyone can read the code",
      ],
    },
    install: {
      eyebrow: "Quick Setup",
      title: "Start listening in 30 seconds",
      steps: [
        { num: "01", title: "Download the App", desc: "Grab Sonora-1.2.0.apk (19.5 MB) from our official release page." },
        { num: "02", title: "Allow & Install", desc: "Tap the file and allow Android to install it on your phone." },
        { num: "03", title: "Press Play", desc: "Start streaming right away—no sign-in required, or restore a backup." },
      ],
    },
    faq: {
      eyebrow: "FAQ",
      title: "Common questions",
      items: [
        {
          q: "Do I have to sign in with a Google account?",
          a: "No. You can search, stream, save offline songs, and explore Sonora Vibes right away without logging in. Sign-in is completely optional if you want to pull your personal YouTube Music playlists.",
        },
        {
          q: "Where do downloaded songs go?",
          a: "Every song you save offline goes straight to your phone's Downloads/Sonora folder, so you can play it anytime even without internet.",
        },
        {
          q: "How do I move my playlists to a new phone?",
          a: "Open Settings and export a .sonora backup file. On your new phone, restore that single file to bring back your playlists, liked songs, listening history, and theme colors.",
        },
        {
          q: "Are there any ads or hidden subscriptions?",
          a: "None at all. Sonora is free, community-built, and contains zero ads or tracking.",
        },
        {
          q: "Can I use Sonora on iPhone or PC?",
          a: "Sonora is built specifically for Android 8.0 and newer so it stays fast, lightweight, and matches your phone's Material You colors.",
        },
      ],
    },
    outro: {
      title: "Sonora v1.2.0",
      subtitle: "Lightweight Material You Music Player for Android",
      primary: "Download App (APK)",
      secondary: "Read User Guides",
    },
    guides: {
      eyebrow: "User Guides",
      title: "Get the most out of Sonora",
      subtitle:
        "Clear, everyday walkthroughs for installing, saving songs offline, using Sonora without a Google account, and backing up your library.",
      items: [
        {
          tag: "Account & Privacy",
          img: "/images/guide-no-login.webp",
          title: "Using Sonora without a Google login",
          summary: "Almost everything works right out of the box—no account required.",
          points: [
            "What works without signing in: full music search, streaming, Sonora Vibes, live lyrics, lyric quote cards, offline downloads, local playlists, listening stats, Wrapped, and Equalizer.",
            "How recommendations work: without an account, Sonora builds your Home picks and Vibes from what you listen to locally on your phone.",
            "When optional login helps: if you sign in via Settings, Sonora can also load your personal YouTube Music playlists.",
          ],
        },
        {
          tag: "Setup & Updates",
          img: "/images/settings-backup.webp",
          title: "Installing, updating, and moving to a new phone",
          summary: "Keep your playlists and listening history safe when switching devices.",
          points: [
            "Updating Sonora: simply install the newer APK over your existing app—your local playlists and history stay intact.",
            "Switching phones: go to Settings → Backup & Restore to save a .sonora file. It bundles your playlists, liked songs, history, and theme without saving any login passwords.",
          ],
        },
        {
          tag: "Offline Music",
          img: "/images/downloads.webp",
          title: "Saving songs for offline listening",
          summary: "Pick the file size and audio quality that fits your storage.",
          points: [
            "Tap the download button on any song or player screen to choose between data-saving options or higher-clarity audio.",
            "Saved tracks appear in Library → Downloaded and live inside your phone's Downloads/Sonora folder.",
          ],
        },
        {
          tag: "Lyrics & Video",
          img: "/images/lyrics.webp",
          title: "Music videos, live lyrics, and quote cards",
          summary: "Turn any song into a visual, sing-along experience.",
          points: [
            "Use the Cover / Video pill at the top of the player to switch between album artwork and the music video.",
            "Open Lyrics to follow along word-by-word, switch between Classic and Apple-style layouts, or tap lines to export a shareable Lyric Card.",
          ],
        },
        {
          tag: "Comfort Modes",
          img: "/images/driving.webp",
          title: "Driving Mode, Desktop Mode, and Sleep Timer",
          summary: "Tailored layouts for the road, your desk, and bedtime.",
          points: [
            "Driving Mode: tap the car icon in the player for huge, easy-to-tap buttons and a screen that stays awake.",
            "Desktop Mode: tap the expand icon or rotate sideways for a two-panel widescreen player with live lyrics.",
            "Smart Sleep Timer: set a countdown or choose 'End of Track'—Sonora gently lowers the volume over 10 seconds before pausing.",
          ],
        },
      ],
    },
    dev: {
      eyebrow: "For Developers",
      title: "Under the hood of Sonora",
      subtitle:
        "Technical architecture, libraries, media pipeline, and build instructions for contributors and Android developers.",
      badges: ["Kotlin 2.x", "Jetpack Compose", "Media3 ExoPlayer", "Hilt DI", "GPLv3"],
      nodes: ["Compose UI", "ViewModel", "Media3 Engine", "APIs & Room"],
      layers: [
        {
          tag: "01 • Presentation",
          title: "UI & Jetpack Compose",
          desc: "100% Jetpack Compose with custom Material 3 Expressive shapes, spring physics, and adaptive layouts.",
          cards: [
            { name: "Expressive Shapes", detail: "ExpressiveFlowerShape, wavy squircle buttons, and squiggly progress bars." },
            { name: "Hero Transitions", detail: "SharedTransitionLayout animating artwork and controls between Mini & Full Player." },
            { name: "Dynamic Theming", detail: "Wallpaper & artwork seed extraction with Light, Dark, and AMOLED Black modes." },
          ],
        },
        {
          tag: "02 • Architecture",
          title: "MVVM, DI & Local Data",
          desc: "Clean separation between UI state, domain repositories, and encrypted/local persistence.",
          cards: [
            { name: "MVVM + Hilt DI", detail: "Unidirectional StateFlow streams powered by Kotlin Coroutines & Hilt." },
            { name: "Room Database", detail: "Stores listening history, local playlists, cached lyrics, and genre metadata." },
            { name: "Preferences & Auth", detail: "DataStore + EncryptedSharedPreferences for settings and optional SAPISIDHASH cookies." },
          ],
        },
        {
          tag: "03 • Playback",
          title: "Media3 & Audio Effects",
          desc: "Low-overhead background audio service with seamless transitions and Vibes video pre-caching.",
          cards: [
            { name: "ExoPlayer & Service", detail: "MediaSessionService + CacheDataSource for gapless playback and media notifications." },
            { name: "DSP & Audio Tweaks", detail: "Built-in Equalizer, automatic Crossfade, Skip Silence, and 10s fade-out Sleep Timer." },
            { name: "SimpleCache Vibes", detail: "Disk pre-caching for instant vertical Music Video swiping in Sonora Vibes." },
          ],
        },
        {
          tag: "04 • Network",
          title: "Extraction, Lyrics & Genre",
          desc: "Multi-source Ktor networking pipeline for streams, official MVs, synced lyrics, and genre tags.",
          cards: [
            { name: "InnerTube & NewPipe", detail: "Ktor (OkHttp) search, stream resolution, and MusicVideoMatcher MV scoring." },
            { name: "LRCLIB Synced Lyrics", detail: "Multi-stage matching with iTunes international fallback for non-Latin titles." },
            { name: "Genre Analytics", detail: "Hybrid local + iTunes Search API primaryGenreName classification for Wrapped." },
          ],
        },
      ],
      buildTitle: "Build from Source",
      buildNote: "Requires Android Studio Ladybug+ / JDK 17–25 • minSdk 26 • targetSdk 35",
      copyBtn: "Copy",
      copiedBtn: "Copied ✓",
      ctaRepo: "Open GitHub Repository",
      ctaChangelog: "View Changelog",
    },
    download: {
      eyebrow: "Releases",
      title: "Download Sonora for Android",
      subtitle:
        "Get the latest stable APK or browse previous releases directly from GitHub.",
      latestBadge: "Latest Release",
      latestBtn: "Download Sonora-1.2.0.apk",
      githubBtn: "View Release Notes",
      archiveTitle: "Previous Versions",
      archiveBtn: "Download from GitHub",
      versions: [
        {
          version: "v1.2.0",
          date: "2026-12-06",
          apk: "Sonora-1.2.0.apk • 19.5 MB",
          summary:
            "Added Sonora Vibes vertical MV discovery, auto-playing 8-slide Sonora Wrapped & Recap Hub, Driving Mode, Smart Sleep Timer, and refreshed Player & Home layouts.",
          url: "https://github.com/Kharisdestianmaulana-hub/Sonora/releases/download/v1.2.0/Sonora-1.2.0.apk",
          tagUrl: "https://github.com/Kharisdestianmaulana-hub/Sonora/releases/tag/v1.2.0",
        },
        {
          version: "v1.1.0",
          date: "2026-11-29",
          apk: "Sonora-1.1.0.apk",
          summary:
            "Full Material 3 Expressive redesign, Floating Pill Navigation, Wavy Mini Player, 2-panel Desktop Mode, Shared Element transitions, and non-Latin lyrics fallback.",
          url: "https://github.com/Kharisdestianmaulana-hub/Sonora/releases/tag/v1.1.0",
          tagUrl: "https://github.com/Kharisdestianmaulana-hub/Sonora/releases/tag/v1.1.0",
        },
        {
          version: "v1.0.0-beta",
          date: "2026-11-29",
          apk: "Public Beta",
          summary:
            "Initial public release with ad-free music streaming, Cover/Video mode, synced lyrics & quote cards, offline downloads, listening analytics, and .sonora local backup.",
          url: "https://github.com/Kharisdestianmaulana-hub/Sonora/releases/tag/v1.0.0-beta",
          tagUrl: "https://github.com/Kharisdestianmaulana-hub/Sonora/releases/tag/v1.0.0-beta",
        },
      ],
    },
    footer: {
      tagline: "Lightweight Material You music player for Android.",
      links: {
        releases: "Releases",
        changelog: "Changelog",
        issues: "Issues",
        source: "Source",
      },
      license: "GPLv3 Open Source • Built for Android 8.0+",
      disclaimer:
        "Sonora is an independent open-source project and is not affiliated with Google LLC, YouTube Music, or Spotify AB.",
    },
  },
  id: {
    nav: {
      app: "Aplikasi",
      guides: "Panduan",
      developers: "Developer",
      stage: "Jelajah",
      pillars: "Keunggulan",
      install: "Pasang",
      faq: "FAQ",
      download: "Unduh",
      mega: {
        exploreDesc: "Lihat 7 mode dan tampilan asli aplikasi",
        pillarsDesc: "Suara jernih, simpan luring & warna dinamis",
        installDesc: "Mulai dengarkan dalam 30 detik",
        faqDesc: "Jawaban singkat untuk pengguna baru",
        bannerTitle: "Baru di v1.2.0: Sonora Vibes & Wrapped",
        bannerCta: "Unduh →",
      },
    },
    banner: {
      cta: "Unduh v1.2.0 →",
      text: "Versi Sonora terbaru tersedia",
      textMobile: "Versi baru rilis",
    },
    hero: {
      badge: "Versi 1.2.0 • Desain Material You",
      titleLine1: "Pemutar musik yang",
      titleAccent: "terasa hidup.",
      subtitle:
        "Aplikasi musik Android yang ringan dan bebas iklan untuk dipakai sehari-hari. Putar lagu dengan lancar, ikuti lirik di atas video musik, temukan lagu baru lewat Vibes, dan simpan lagu untuk didengar tanpa internet.",
      ctaPrimary: "Unduh Aplikasi (APK)",
      ctaSecondary: "Baca Panduan",
      chip1: "Tanpa Iklan",
      chip2: "Ukuran 19.5 MB",
      chip3: "Android 8.0+",
      chip4: "100% Gratis",
    },
    stage: {
      eyebrow: "Isi Aplikasi",
      title: "Pas untuk tiap suasana dengar",
      subtitle:
        "Pilih fitur di sebelah kiri untuk melihat tampilan aslinya—termasuk layar lebar Mode Desktop untuk tablet atau meja kerja.",
      items: [
        {
          id: "vibes",
          tag: "01 • Eksplorasi",
          title: "Sonora Vibes",
          desc: "Geser video musik vertikal yang disesuaikan dengan seleramu, langsung mulai di bagian reff supaya cepat menemukan lagu favorit baru.",
          img: "/images/vibes.webp",
          landscape: false,
        },
        {
          id: "lyrics",
          tag: "02 • Lirik & Video",
          title: "Video Musik & Lirik Berjalan",
          desc: "Berpindah mulus antara sampul album, video musik resmi, atau animasi halus lengkap dengan lirik yang ikut bergerak—plus kartu lirik siap bagikan.",
          img: "/images/lyrics.webp",
          landscape: false,
        },
        {
          id: "wrapped",
          tag: "03 • Kilas Balik",
          title: "Sonora Wrapped",
          desc: "Cerita 8 slide otomatis tentang artis, genre, dan kebiasaan dengarmu yang bisa dijeda, disimpan ke Galeri, atau dijadikan playlist Top 100.",
          img: "/images/wrapped.webp",
          landscape: false,
        },
        {
          id: "analytics",
          tag: "04 • Statistik",
          title: "Statistik Mendengarkan",
          desc: "Lihat streak harian, jam paling sering putar lagu, genre favorit, dan seberapa sering kamu menuntaskan lagu.",
          img: "/images/analytics.webp",
          landscape: false,
        },
        {
          id: "driving",
          tag: "05 • Di Jalan",
          title: "Mode Berkendara",
          desc: "Tombol ekstra besar dengan kontras tinggi dan layar tetap menyala agar aman dilihat sekilas saat menyetir.",
          img: "/images/driving.webp",
          landscape: false,
        },
        {
          id: "desktop",
          tag: "06 • Layar Lebar",
          title: "Mode Desktop",
          desc: "Putar layar ke samping untuk tampilan dua panel: sampul penuh di kiri, lirik berjalan dan kontrol di kanan.",
          img: "/images/desktop.webp",
          landscape: true,
        },
        {
          id: "downloads",
          tag: "07 • Luring",
          title: "Simpan Tanpa Internet",
          desc: "Pilih ukuran hemat memori atau kualitas jernih untuk earphone, otomatis tersimpan di folder Downloads/Sonora.",
          img: "/images/downloads.webp",
          landscape: false,
        },
      ],
    },
    pillars: {
      eyebrow: "Kenapa Sonora",
      title: "Ringkas, ekspresif, fokus ke musik",
      subtitle:
        "Dibuat supaya cepat dibuka, hemat baterai, dan tidak mengganggu dengan menu yang rumit.",
      audio: {
        badge: "Suara & Kontrol",
        title: "Atur suara sesuai selera",
        desc: "Sesuaikan bass dan vokal lewat Equalizer bawaan, sambungkan lagu dengan Crossfade halus, lewati bagian sunyi, dan biarkan Timer Tidur mengecil pelan 10 detik.",
        pills: ["Equalizer Aktif", "Crossfade 4d", "Lewati Jeda", "Timer Tidur 10d"],
      },
      lyrics: {
        badge: "Lirik Berjalan",
        line1: "Ikuti tiap baris lagunya",
        line2: "Menyala pas mengikuti irama",
        line3: "Bagikan jadi kartu kutipan",
        title: "Lirik yang ikut bergerak",
        desc: "Berpindah mulus antara sampul album, video musik resmi, atau animasi halus—lalu simpan baris favorit jadi kartu lirik.",
      },
      offline: {
        badge: "Luring & Cadangan",
        title: "Koleksimu tetap aman",
        desc: "Simpan lagu ke Downloads/Sonora untuk didengar tanpa sinyal, dan cadangkan playlist serta riwayat ke satu file .sonora.",
        pill1: "Downloads/Sonora",
        pill2: "backup.sonora",
      },
      theme: {
        badge: "Material You",
        title: "Ketuk warna untuk mencoba",
        desc: "Warna aplikasi otomatis menyesuaikan wallpaper atau sampul album—bebas iklan selamanya.",
      },
    },
    useCases: {
      eyebrow: "Tiap Situasi",
      title: "Pas menemani aktivitasmu",
      items: [
        {
          title: "Saat menyetir",
          desc: "Mode Berkendara menampilkan tombol besar agar aman dilihat sekilas.",
        },
        {
          title: "Sinyal hilang",
          desc: "Simpan lagu ke Downloads/Sonora supaya tetap jalan di pesawat atau kereta.",
        },
        {
          title: "Di meja kerja",
          desc: "Mode Desktop membagi layar untuk sampul penuh dan lirik berjalan.",
        },
        {
          title: "Sebelum tidur",
          desc: "Timer Tidur mengecilkan suara pelan selama 10 detik sebelum berhenti.",
        },
      ],
    },
    trust: {
      eyebrow: "Beda & Aman",
      title: "Lebih nyaman, tetap transparan",
      compareTitle: "Aplikasi umum vs. Sonora",
      compareRows: [
        { label: "Iklan di tengah lagu", usual: "Sering muncul", sonora: "Bebas iklan" },
        { label: "Lirik berjalan & kartu lirik", usual: "Sering dibatasi", sonora: "Gratis penuh" },
        { label: "Simpan lagu luring", usual: "Perlu langganan", sonora: "Langsung ke HP" },
        { label: "Warna tampilan", usual: "Seragam kaku", sonora: "Ikut wallpaper" },
      ],
      privacyBadge: "Privasi & Keamanan",
      privacyTitle: "Aman dipasang, kodenya terbuka",
      privacyDesc: "Tanpa pelacak tersembunyi, tanpa wajib login Google, dan seluruh kode sumbernya terbuka untuk diperiksa siapa saja.",
      privacyPoints: [
        "Bisa putar dan unduh lagu tanpa masuk akun Google",
        "Nol pelacak iklan atau layanan latar yang boros baterai",
        "100% open source di GitHub—siapa saja bisa mengecek isinya",
      ],
    },
    install: {
      eyebrow: "Mulai Cepat",
      title: "Pasang dalam 30 detik",
      steps: [
        { num: "01", title: "Unduh Aplikasi", desc: "Ambil file Sonora-1.2.0.apk (19.5 MB) dari halaman rilis resmi kami." },
        { num: "02", title: "Izinkan & Pasang", desc: "Ketuk file APK lalu izinkan Android memasangnya di HP kamu." },
        { num: "03", title: "Langsung Putar", desc: "Musik bisa langsung diputar tanpa login, atau pulihkan file cadangan." },
      ],
    },
    faq: {
      eyebrow: "FAQ",
      title: "Pertanyaan yang sering muncul",
      items: [
        {
          q: "Apakah harus login akun Google?",
          a: "Tidak wajib. Kamu bisa langsung mencari lagu, memutar musik, menyimpan lagu luring, dan membuka Sonora Vibes tanpa akun. Login hanya opsional kalau mau menarik playlist pribadi dari akun YouTube Music.",
        },
        {
          q: "Di mana lagu yang diunduh disimpan?",
          a: "Semua lagu luring tersimpan rapi di folder Downloads/Sonora di HP kamu, jadi tetap bisa diputar kapan saja tanpa internet.",
        },
        {
          q: "Bagaimana cara memindahkan playlist ke HP baru?",
          a: "Buka Pengaturan lalu ekspor file cadangan .sonora. Di HP baru, cukup impor satu file itu untuk mengembalikan playlist, lagu disukai, riwayat putar, dan warna tema.",
        },
        {
          q: "Apakah ada iklan atau biaya langganan?",
          a: "Tidak ada sama sekali. Sonora gratis, terbuka untuk komunitas, tanpa iklan dan tanpa pelacak.",
        },
        {
          q: "Apakah Sonora tersedia untuk iPhone atau PC?",
          a: "Saat ini Sonora dibuat khusus untuk Android 8.0 ke atas agar tetap ringan, cepat, dan menyatu dengan warna Material You di HP Android.",
        },
      ],
    },
    outro: {
      title: "Sonora v1.2.0",
      subtitle: "Pemutar Musik Material You yang Ringan untuk Android",
      primary: "Unduh Aplikasi (APK)",
      secondary: "Baca Panduan",
    },
    guides: {
      eyebrow: "Panduan Pengguna",
      title: "Cara pakai Sonora biar makin maksimal",
      subtitle:
        "Panduan singkat dengan bahasa sehari-hari: mulai dari pakai tanpa akun Google, simpan lagu luring, sampai pindah HP.",
      items: [
        {
          tag: "Akun & Privasi",
          img: "/images/guide-no-login.webp",
          title: "Pakai Sonora tanpa login akun Google",
          summary: "Hampir semua fitur langsung berjalan begitu aplikasi dibuka—tanpa perlu masuk akun.",
          points: [
            "Yang langsung jalan tanpa login: cari lagu, streaming penuh, Sonora Vibes, lirik berjalan, kartu lirik, unduh lagu luring, playlist lokal, statistik dengar, Wrapped, dan Equalizer.",
            "Cara kerja rekomendasi: tanpa akun Google, Sonora menyusun rekomendasi Beranda dan Vibes dari riwayat lagu yang sering kamu putar di HP.",
            "Kapan login opsional dibutuhkan: kalau kamu masuk lewat Pengaturan, Sonora baru bisa mengambil daftar playlist pribadi dari akun YouTube Music kamu.",
          ],
        },
        {
          tag: "Pasang & Pindah HP",
          img: "/images/settings-backup.webp",
          title: "Cara update dan cadangkan data (.sonora)",
          summary: "Playlist dan riwayat lagumu tetap aman saat ganti versi atau ganti HP.",
          points: [
            "Update versi baru: cukup pasang APK versi terbaru menimpa aplikasi lama—playlist lokal dan riwayat tidak akan hilang.",
            "Pindah ke HP baru: buka Pengaturan → Cadangkan & Pulihkan untuk membuat file .sonora. File ini menyimpan playlist, lagu disukai, riwayat, dan tema tanpa menyimpan kata sandi akun.",
          ],
        },
        {
          tag: "Musik Luring",
          img: "/images/downloads.webp",
          title: "Simpan lagu untuk didengar tanpa internet",
          summary: "Pilih ukuran file yang hemat penyimpanan atau suara yang lebih jernih.",
          points: [
            "Ketuk ikon unduh di lagu atau pemutar untuk memilih kualitas yang kamu mau.",
            "Lagu yang sudah tersimpan muncul di tab Koleksi → Unduhan dan tersimpan langsung di folder Downloads/Sonora.",
          ],
        },
        {
          tag: "Lirik & Video",
          img: "/images/lyrics.webp",
          title: "Ganti sampul ke Video Musik & buat Kartu Lirik",
          summary: "Nikmati lagu sambil melihat video musik atau menyanyi ikut lirik.",
          points: [
            "Ketuk tombol Sampul / Video di bagian atas pemutar untuk beralih antara sampul album dan video musik.",
            "Buka Lirik untuk melihat teks berjalan otomatis, ganti gaya tampilan, atau pilih baris lirik favorit untuk dibagikan sebagai gambar.",
          ],
        },
        {
          tag: "Mode Nyaman",
          img: "/images/driving.webp",
          title: "Mode Berkendara, Mode Desktop, dan Timer Tidur",
          summary: "Tampilan khusus untuk di mobil, meja kerja, dan sebelum tidur.",
          points: [
            "Mode Berkendara: ketuk ikon mobil di pemutar untuk menampilkan tombol besar yang mudah ditekan dan layar tetap menyala.",
            "Mode Desktop: ketuk ikon layar penuh atau miringkan HP untuk tampilan dua panel dengan lirik di sisi kanan.",
            "Timer Tidur Pintar: atur hitungan menit atau pilih 'Akhir Lagu'—suara akan mengecil pelan selama 10 detik sebelum berhenti.",
          ],
        },
      ],
    },
    dev: {
      eyebrow: "Untuk Developer",
      title: "Arsitektur & Teknologi di Balik Sonora",
      subtitle:
        "Ringkasan stack teknis, arsitektur aplikasi, mesin audio, dan panduan build bagi kontributor maupun developer Android.",
      badges: ["Kotlin 2.x", "Jetpack Compose", "Media3 ExoPlayer", "Hilt DI", "GPLv3"],
      nodes: ["Compose UI", "ViewModel", "Mesin Media3", "API & Room"],
      layers: [
        {
          tag: "01 • Tampilan",
          title: "UI & Jetpack Compose",
          desc: "100% Jetpack Compose dengan bentuk Material 3 Expressive, fisika pegas, dan layout adaptif.",
          cards: [
            { name: "Bentuk Ekspresif", detail: "ExpressiveFlowerShape, tombol wavy squircle, dan progress bar bergelombang." },
            { name: "Transisi Hero", detail: "SharedTransitionLayout untuk animasi mulus antara Mini Player & Full Player." },
            { name: "Tema Dinamis", detail: "Ekstraksi warna wallpaper & sampul album dengan mode Light, Dark, dan AMOLED Black." },
          ],
        },
        {
          tag: "02 • Arsitektur",
          title: "MVVM, DI & Data Lokal",
          desc: "Pemisahan bersih antara state UI, repository domain, dan penyimpanan lokal terenkripsi.",
          cards: [
            { name: "MVVM + Hilt DI", detail: "Aliran StateFlow satu arah dengan Kotlin Coroutines & Hilt." },
            { name: "Room Database", detail: "Menyimpan riwayat putar, playlist lokal, cache lirik, dan metadata genre." },
            { name: "Preferensi & Sesi", detail: "DataStore + EncryptedSharedPreferences untuk pengaturan dan cookie SAPISIDHASH opsional." },
          ],
        },
        {
          tag: "03 • Pemutaran",
          title: "Media3 & Efek Audio",
          desc: "Layanan audio latar belakang ringan dengan transisi halus dan pre-cache video Vibes.",
          cards: [
            { name: "ExoPlayer & Service", detail: "MediaSessionService + CacheDataSource untuk pemutaran tanpa jeda dan notifikasi media." },
            { name: "DSP & Efek Suara", detail: "Equalizer bawaan, Crossfade otomatis, Skip Silence, dan Sleep Timer fade-out 10 detik." },
            { name: "SimpleCache Vibes", detail: "Pre-cache disk agar swipe video musik vertikal di Sonora Vibes langsung instan." },
          ],
        },
        {
          tag: "04 • Jaringan",
          title: "Ekstraksi, Lirik & Genre",
          desc: "Pipeline jaringan Ktor multi-sumber untuk stream, MV resmi, lirik sinkron, dan genre.",
          cards: [
            { name: "InnerTube & NewPipe", detail: "Pencarian via Ktor (OkHttp), resolusi stream, dan skor kecocokan MusicVideoMatcher." },
            { name: "Lirik Sinkron LRCLIB", detail: "Pencocokan multi-tahap dengan fallback iTunes internasional untuk judul non-Latin." },
            { name: "Analitik Genre", detail: "Klasifikasi hybrid lokal + iTunes Search API primaryGenreName untuk Wrapped." },
          ],
        },
      ],
      buildTitle: "Build dari Source",
      buildNote: "Butuh Android Studio Ladybug+ / JDK 17–25 • minSdk 26 • targetSdk 35",
      copyBtn: "Salin",
      copiedBtn: "Tersalin ✓",
      ctaRepo: "Buka Repositori GitHub",
      ctaChangelog: "Lihat Changelog",
    },
    download: {
      eyebrow: "Rilis Resmi",
      title: "Unduh Sonora untuk Android",
      subtitle:
        "Ambil APK versi terbaru atau lihat arsip versi sebelumnya langsung dari GitHub.",
      latestBadge: "Versi Terbaru",
      latestBtn: "Unduh Sonora-1.2.0.apk",
      githubBtn: "Catatan Rilis",
      archiveTitle: "Versi Sebelumnya",
      archiveBtn: "Unduh di GitHub",
      versions: [
        {
          version: "v1.2.0",
          date: "2026-12-06",
          apk: "Sonora-1.2.0.apk • 19.5 MB",
          summary:
            "Hadirnya Sonora Vibes (feed MV vertikal), Sonora Wrapped 8 slide otomatis, Mode Berkendara, Timer Tidur Pintar, dan penyegaran Beranda & Pemutar.",
          url: "https://github.com/Kharisdestianmaulana-hub/Sonora/releases/download/v1.2.0/Sonora-1.2.0.apk",
          tagUrl: "https://github.com/Kharisdestianmaulana-hub/Sonora/releases/tag/v1.2.0",
        },
        {
          version: "v1.1.0",
          date: "2026-11-29",
          apk: "Sonora-1.1.0.apk",
          summary:
            "Perombakan desain Material 3 Expressive, bilah navigasi pil mengambang, Mini Player bergelombang, Mode Desktop 2-panel, dan peningkatan lirik & unduhan.",
          url: "https://github.com/Kharisdestianmaulana-hub/Sonora/releases/tag/v1.1.0",
          tagUrl: "https://github.com/Kharisdestianmaulana-hub/Sonora/releases/tag/v1.1.0",
        },
        {
          version: "v1.0.0-beta",
          date: "2026-11-29",
          apk: "Beta Publik",
          summary:
            "Rilis publik pertama dengan streaming tanpa iklan, mode Sampul/Video, lirik sinkron & kartu lirik, unduhan luring, analitik, dan backup lokal .sonora.",
          url: "https://github.com/Kharisdestianmaulana-hub/Sonora/releases/tag/v1.0.0-beta",
          tagUrl: "https://github.com/Kharisdestianmaulana-hub/Sonora/releases/tag/v1.0.0-beta",
        },
      ],
    },
    footer: {
      tagline: "Pemutar musik Material You ringan untuk Android.",
      links: {
        releases: "Rilis",
        changelog: "Changelog",
        issues: "Lapor Bug",
        source: "Kode Sumber",
      },
      license: "Open Source GPLv3 • Khusus Android 8.0+",
      disclaimer:
        "Sonora adalah proyek open-source independen dan tidak berafiliasi dengan Google LLC, YouTube Music, maupun Spotify AB.",
    },
  },
} as const;
