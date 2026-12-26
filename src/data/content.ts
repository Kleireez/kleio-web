export type Locale = 'id' | 'en'

export interface FaqItem {
  q: string
  a: string
}

export interface ContentBundle {
  nav: {
    features: string
    posters: string
    workbench: string
    themes: string
    download: string
    faq: string
    downloadCta: string
  }
  hero: {
    brandTitle: string
    tagline: string
    winTab: string
    linuxTab: string
    downloadWinCta: string
    downloadLinuxCta: string
    changelogCta: string
    sourceCta: string
    terminalWinLabel: string
    terminalLinuxLabel: string
    copyLabel: string
    copiedLabel: string
    metaLineWin: string
    metaLineLinux: string
  }
  featurePreviews: {
    heading: string
    lead: string
    dualDeck: {
      title: string
      body: string
      deckALabel: string
      deckBLabel: string
      playingBadge: string
      queuedBadge: string
      crossfadeBtn: string
      crossfadeNote: string
    }
    searchImport: {
      title: string
      body: string
      placeholder: string
      speedBadge: string
      tabs: { id: 'all' | 'spotify' | 'local'; label: string }[]
      fixMatchBadge: string
    }
    localVault: {
      title: string
      body: string
      sleepLabel: string
      normLabel: string
      offlineReady: string
    }
    discordRpc: {
      title: string
      body: string
      statusHeader: string
      activityPrefix: string
      streakPickLabel: string
    }
    win11: {
      title: string
      body: string
      quickSettingsLabel: string
      taskbarLabel: string
      footprintNote: string
    }
    lyricCard: {
      title: string
      body: string
      switchStyleBtn: string
      exportBadge: string
    }
  }
  posters: {
    heading: string
    lead: string
    recapTab: string
    lyricTab: string
    exportBadge: string
    pickStyleHint: string
    recapHighlights: string[]
    lyricHighlights: string[]
    recapItems: { id: string; name: string; desc: string; src: string }[]
    lyricItems: { id: string; name: string; desc: string; src: string }[]
  }
  workbench: {
    heading: string
    lead: string
    tabs: {
      island: string
      dsp: string
      lyrics: string
    }
    island: {
      desktopCaption: string
      styleLabel: string
      waveLabel: string
      togglePlay: string
      togglePause: string
      highlights: string[]
    }
    dsp: {
      karaokeLabel: string
      stage1Label: string
      stage1Desc: string
      stage2Label: string
      stage2Desc: string
      speedLabel: string
      pitchLock: string
      reverbLabel: string
      eqLabel: string
      resetBtn: string
    }
    lyrics: {
      romajiToggleOn: string
      romajiToggleOff: string
      offsetLabel: string
      importNote: string
      tracks: {
        id: 'jp' | 'kr'
        langTag: string
        title: string
        artist: string
        lines: { orig: string; romaji: string; active?: boolean }[]
      }[]
    }
  }
  themes: {
    heading: string
    lead: string
    darkLabel: string
    lightLabel: string
    sidebarPlaying: string
    sidebarLibrary: string
    sidebarPlaylists: string
    sidebarSettings: string
    nowPlayingTag: string
    upNextLabel: string
    items: {
      id: string
      name: string
      note: string
      accent: string
      accentSoft: string
      darkBg: string
      darkSurface: string
      lightBg: string
      lightSurface: string
    }[]
  }
  downloadBand: {
    heading: string
    lead: string
    winTitle: string
    winSub: string
    winDownloadBtn: string
    winTerminalLabel: string
    linuxTitle: string
    linuxSub: string
    linuxAppImageBtn: string
    linuxDebBtn: string
    linuxTerminalLabel: string
    linuxFlagsNote: string
    releaseNotes: string
    copyBtn: string
    copiedBtn: string
    smartScreenTitle: string
    smartScreenBody: string
    smartScreenSteps: string[]
    shaNote: string
  }
  faq: {
    heading: string
    lead: string
    items: FaqItem[]
  }
  finale: {
    heading: string
    subtitle: string
    downloadBtn: string
    changelogBtn: string
    badges: string[]
  }
  footer: {
    tagline: string
    platform: string
    github: string
    releases: string
    issues: string
  }
}

export const CONTENT: Record<Locale, ContentBundle> = {
  id: {
    nav: {
      features: 'Fitur',
      posters: 'Poster & Lirik',
      workbench: 'Studio & Island',
      themes: 'Tema',
      download: 'Unduh',
      faq: 'FAQ',
      downloadCta: 'Unduh',
    },
    hero: {
      brandTitle: 'Kleiyo',
      tagline: 'Pemutar musik desktop untuk Windows & Linux.',
      winTab: 'Windows',
      linuxTab: 'Linux',
      downloadWinCta: 'Unduh untuk Windows',
      downloadLinuxCta: 'Unduh untuk Linux',
      changelogCta: 'Changelog',
      sourceCta: 'Kode Sumber',
      terminalWinLabel: 'Atau instal via PowerShell (Windows):',
      terminalLinuxLabel: 'Instal via Terminal (Linux x86_64):',
      copyLabel: 'Salin',
      copiedLabel: 'Tersalin',
      metaLineWin: 'Windows 10/11 (64-bit) · Gratis, tanpa iklan, yt-dlp & deno sudah terpasang.',
      metaLineLinux: 'Linux x86_64 (.AppImage & .deb) · Gratis, tanpa iklan, verifikasi SHA-256 otomatis.',
    },
    featurePreviews: {
      heading: 'Lihat langsung cara kerjanya.',
      lead: 'Bukan sekadar daftar fitur — klik langsung setiap preview mini di bawah untuk merasakan pengalaman pemutar desktop Kleiyo.',
      dualDeck: {
        title: 'Streaming & Dual-Deck Gapless',
        body: 'Putar YouTube, YouTube Music, serta Katalog HD (Deezer & iTunes) dengan perpindahan antar-lagu tanpa jeda, Crossfade 0–12 detik, dan Auto-Radio.',
        deckALabel: 'DECK A',
        deckBLabel: 'DECK B',
        playingBadge: 'Memutar',
        queuedBadge: 'Siap Crossfade',
        crossfadeBtn: 'Simulasi Crossfade',
        crossfadeNote: 'Crossfade 6 dtk · Auto-Radio Aktif',
      },
      searchImport: {
        title: 'Impor Playlist & Ctrl+K Instan',
        body: 'Bawa playlist Spotify publik atau CSV Exportify tanpa API key, rapikan hasil lewat Match Fixer (pratinjau 10 detik), dan cari perpustakaan dalam milidetik via SQLite FTS5.',
        placeholder: 'Cari lagu, artis, atau playlist Spotify...',
        speedBadge: 'FTS5 · 1.4 ms',
        tabs: [
          { id: 'all', label: 'Semua' },
          { id: 'spotify', label: 'Spotify Import' },
          { id: 'local', label: 'FLAC Lokal' },
        ],
        fixMatchBadge: 'Match Fixer 10 dtk',
      },
      localVault: {
        title: 'File Lokal Lossless & Offline Vault',
        body: 'Scan folder MP3, FLAC, M4A, OGG, WAV, dan OPUS milikmu atau simpan lagu streaming ke penyimpanan offline — lengkap dengan Sleep Timer & Volume Normalization.',
        sleepLabel: 'Sleep Timer',
        normLabel: 'Normalisasi Volume',
        offlineReady: 'Siap Offline',
      },
      discordRpc: {
        title: 'Discord Rich Presence & Streak',
        body: 'Tampilkan lagu yang sedang diputar lengkap dengan sampul album dan progres di profil Discord, plus Listening Streak harian dengan nyawa bulanan & lencana milestone.',
        statusHeader: 'SEDANG MENDENGARKAN KLEIYO',
        activityPrefix: 'oleh',
        streakPickLabel: 'Coba lencana streak:',
      },
      win11: {
        title: 'Native Windows 11 & Ringan 67 MB',
        body: 'Dibangun dengan Tauri v2 + Rust (bukan Electron). Terintegrasi penuh dengan SMTC Quick Settings, kontrol thumbnail & progress bar Taskbar, Global Media Keys, dan System Tray.',
        quickSettingsLabel: 'Windows 11 Quick Settings (SMTC)',
        taskbarLabel: 'Taskbar Preview',
        footprintNote: '67 MB Installer · Tauri v2 + Rust',
      },
      lyricCard: {
        title: 'Lirik Tersinkron & Ekspor Lyric Card',
        body: 'Lirik otomatis dari LRCLIB + dukungan file .lrc lokal, lengkap dengan pembuat poster Lyric Card resolusi tinggi siap ekspor ke PNG.',
        switchStyleBtn: 'Ganti Gaya Poster',
        exportBadge: 'Ekspor PNG HD',
      },
    },
    posters: {
      heading: 'Poster Recap & Kartu Lirik siap bagikan.',
      lead: 'Rangkum statistik dengar 30 hari terakhir jadi Poster Recap bergaya scrapbook atau editorial, dan ekspor potongan lirik favorit dalam 7 tema Kartu Lirik resolusi tinggi langsung dari Kleiyo.',
      recapTab: 'Poster Recap (2)',
      lyricTab: 'Kartu Lirik (7)',
      exportBadge: 'Ekspor PNG HD · Langsung dari Kleiyo',
      pickStyleHint: 'Klik gaya untuk melihat preview penuh',
      recapHighlights: [
        'Otomatis merangkum total menit dengar, jumlah putar, artis, Top 5 lagu, Top 3 artis, & lencana Streak',
        'Dua gaya siap pakai: Scrapbook kolase kertas & Editorial minimal yang bersih',
        'Tanpa aplikasi tambahan — klik ekspor dan langsung jadi PNG tajam untuk Story atau Discord',
      ],
      lyricHighlights: [
        'Pilih baris lirik mana saja dari lagu yang sedang diputar lalu ubah jadi kartu poster instan',
        '7 gaya visual: Aurora Dark, Aurora Light, Scrapbook Polaroid, Foto Latar, Ambient Gradient, Minimal Dark, & Minimal Light',
        'Mendukung latar foto kustom dan watermark Kleiyo rapi siap dibagikan',
      ],
      recapItems: [
        {
          id: 'recap-scrapbook',
          name: 'Scrapbook Kolase',
          desc: 'Kolase kertas robek, label peringkat 1–5, dan bar artis sapuan kuas.',
          src: '/assets/posters/recap-scrapbook.jpg',
        },
        {
          id: 'recap-minimal',
          name: 'Editorial Minimal',
          desc: 'Tata letak gelap bersih dengan daftar Top Tracks, jumlah putar, & Top Artists.',
          src: '/assets/posters/recap-minimal.jpg',
        },
      ],
      lyricItems: [
        {
          id: 'lyric-aurora-dark',
          name: 'Aurora Dark',
          desc: 'Gelombang aurora bercahaya dengan kartu kaca gelap & cover melingkar.',
          src: '/assets/posters/lyric-aurora-dark.jpg',
        },
        {
          id: 'lyric-aurora-light',
          name: 'Aurora Light',
          desc: 'Nuansa pastel aurora terang yang lembut dengan kartu frosted putih.',
          src: '/assets/posters/lyric-aurora-light.jpg',
        },
        {
          id: 'lyric-scrapbook',
          name: 'Scrapbook Polaroid',
          desc: 'Foto polaroid berplester, kertas sobek, stabilo lirik, & detail barcode.',
          src: '/assets/posters/lyric-scrapbook.jpg',
        },
        {
          id: 'lyric-photo',
          name: 'Foto Latar Kustom',
          desc: 'Gunakan foto latar bokeh/kustom dengan gradasi bawah agar lirik tetap tajam.',
          src: '/assets/posters/lyric-photo.jpg',
        },
        {
          id: 'lyric-gradient',
          name: 'Ambient Gradient',
          desc: 'Gradasi kabur lembut yang mengambil warna atmosfer sampul album.',
          src: '/assets/posters/lyric-gradient.jpg',
        },
        {
          id: 'lyric-dark',
          name: 'Minimal Dark',
          desc: 'Kartu gelap bersih dengan tipografi lirik tebal kontras tinggi.',
          src: '/assets/posters/lyric-dark.jpg',
        },
        {
          id: 'lyric-light',
          name: 'Minimal Light',
          desc: 'Kartu terang hangat bernuansa blush-ivory yang tenang dan rapi.',
          src: '/assets/posters/lyric-light.jpg',
        },
      ],
    },
    workbench: {
      heading: 'Kendalikan audio & Island langsung dari sini.',
      lead: 'Eksplorasi tiga ruang kerja utama Kleiyo — dari Dynamic Island melayang di desktop Windows sampai DSP Karaoke & romanisasi lirik otomatis.',
      tabs: {
        island: 'Dynamic Island 6×6',
        dsp: 'Karaoke & Audio DSP',
        lyrics: 'Easy Lyrics & Sync',
      },
      island: {
        desktopCaption: 'Simulasi Desktop Windows 11 · Multi-monitor & Auto-hide saat Fullscreen',
        styleLabel: 'Gaya Island (6)',
        waveLabel: 'Waveform (6)',
        togglePlay: 'Putar',
        togglePause: 'Jeda',
        highlights: [
          'Lirik tersinkron tampil langsung di bar melayang',
          'Scroll mouse di atas Island untuk atur volume cepat',
          'Bebas geser ke monitor mana saja & auto-hide saat main game',
        ],
      },
      dsp: {
        karaokeLabel: '2-Stage Karaoke Engine',
        stage1Label: 'Tahap 1 · Potong Vokal Instan',
        stage1Desc: 'Pemrosesan L-R real-time tanpa jeda langsung di saluran audio aktif.',
        stage2Label: 'Tahap 2 · Auto Instrumental YouTube',
        stage2Desc: 'Otomatis mencari & menyinkronkan versi instrumental resmi jika tersedia.',
        speedLabel: 'Kecepatan & Slowed Reverb',
        pitchLock: 'Pitch Lock',
        reverbLabel: 'Ruang Reverb',
        eqLabel: '5-Band Equalizer',
        resetBtn: 'Reset DSP',
      },
      lyrics: {
        romajiToggleOn: 'Easy Lyrics: Romaji Aktif',
        romajiToggleOff: 'Tampilkan Romaji (Easy Lyrics)',
        offsetLabel: 'Sinkronisasi Offset',
        importNote: 'Dukung LRCLIB otomatis & impor file .lrc manual',
        tracks: [
          {
            id: 'jp',
            langTag: 'JP -> Romaji',
            title: 'Yoru ni Kakeru',
            artist: 'YOASOBI',
            lines: [
              { orig: '沈むように溶けてゆくように', romaji: 'Shizumu you ni tokete yuku you ni' },
              { orig: '二人だけの空が広がる夜に', romaji: 'Futari dake no sora ga hirogaru yoru ni', active: true },
              { orig: '「さよなら」だけだった', romaji: '"Sayonara" dake datta' },
            ],
          },
          {
            id: 'kr',
            langTag: 'KR -> Romaji',
            title: 'Ditto',
            artist: 'NewJeans',
            lines: [
              { orig: '훌쩍 커버렸어 함께한 기억처럼', romaji: 'Huljjeok keobeoryeosseo hamkkehan gieokcheoreom' },
              { orig: '널 보는 내 마음은 어느새 여름 지나 가을', romaji: 'Neol boneun nae maeumeun eoneusae yeoreum jina gaeul', active: true },
              { orig: '기다렸지 all this time', romaji: 'Gidaryeotji all this time' },
            ],
          },
        ],
      },
    },
    themes: {
      heading: 'Enam palet bawaan, ruang dengar sesuai mood.',
      lead: 'Ubah mode Gelap atau Terang dan ganti karakter warna di seluruh antarmuka Kleiyo — dari sidebar perpustakaan sampai bar pemutar bawah.',
      darkLabel: 'Gelap',
      lightLabel: 'Terang',
      sidebarPlaying: 'Sedang Diputar',
      sidebarLibrary: 'Perpustakaan',
      sidebarPlaylists: 'Playlist',
      sidebarSettings: 'Pengaturan',
      nowPlayingTag: 'SEDANG DIPUTAR · LIRIK TERSINKRON',
      upNextLabel: 'Berikutnya di antrean',
      items: [
        {
          id: 'plum',
          name: 'Plum',
          note: 'Velvet plum hangat khas Kleiyo',
          accent: '#A33556',
          accentSoft: '#F2A8BC',
          darkBg: '#110B10',
          darkSurface: '#1B1219',
          lightBg: '#FAF4F6',
          lightSurface: '#FFFFFF',
        },
        {
          id: 'graphite',
          name: 'Graphite',
          note: 'Monokrom studio netral',
          accent: '#7A7A86',
          accentSoft: '#D1D1DC',
          darkBg: '#101014',
          darkSurface: '#191920',
          lightBg: '#F4F4F6',
          lightSurface: '#FFFFFF',
        },
        {
          id: 'ocean',
          name: 'Ocean',
          note: 'Biru laut tenang fokus kerja',
          accent: '#2A78A8',
          accentSoft: '#89CDF2',
          darkBg: '#0A1017',
          darkSurface: '#121B26',
          lightBg: '#F2F7FB',
          lightSurface: '#FFFFFF',
        },
        {
          id: 'forest',
          name: 'Forest',
          note: 'Hijau pinus lembut untuk sesi panjang',
          accent: '#2D8A66',
          accentSoft: '#8CDCB8',
          darkBg: '#0A130F',
          darkSurface: '#12201A',
          lightBg: '#F2FAF6',
          lightSurface: '#FFFFFF',
        },
        {
          id: 'amber',
          name: 'Amber',
          note: 'Nuansa analog vinyl senja',
          accent: '#B8762C',
          accentSoft: '#F2C78E',
          darkBg: '#14100B',
          darkSurface: '#201911',
          lightBg: '#FBF7F1',
          lightSurface: '#FFFFFF',
        },
        {
          id: 'obsidian',
          name: 'Obsidian',
          note: 'OLED kontras tinggi hemat layar',
          accent: '#854D8E',
          accentSoft: '#D7A8E0',
          darkBg: '#060608',
          darkSurface: '#101014',
          lightBg: '#F6F4F8',
          lightSurface: '#FFFFFF',
        },
      ],
    },
    downloadBand: {
      heading: 'Unduh Kleiyo untuk Windows & Linux.',
      lead: 'Tersedia installer langsung maupun skrip terminal 1 baris terverifikasi SHA-256 — semua dependensi audio sudah siap pakai.',
      winTitle: 'Windows 10 & 11 (64-bit)',
      winSub: 'Installer NSIS (.exe) · yt-dlp & deno bundled · Auto-update SHA-256',
      winDownloadBtn: 'Unduh Installer (.exe)',
      winTerminalLabel: 'PowerShell (Windows)',
      linuxTitle: 'Linux (x86_64)',
      linuxSub: 'AppImage & paket .deb · Verifikasi sha256sum · Mendukung --method appimage|deb',
      linuxAppImageBtn: 'Unduh .AppImage',
      linuxDebBtn: 'Paket .deb (Debian/Ubuntu)',
      linuxTerminalLabel: 'Bash / Terminal (Linux)',
      linuxFlagsNote: 'Opsional: tambahkan -s -- --method deb atau --dir "$HOME/.local/bin"',
      releaseNotes: 'Lihat semua rilis & changelog di GitHub',
      copyBtn: 'Salin',
      copiedBtn: 'Tersalin',
      smartScreenTitle: 'Keamanan & Windows SmartScreen',
      smartScreenBody:
        'Karena Kleiyo adalah proyek indie gratis tanpa sertifikat berbayar, Windows SmartScreen bisa tampil saat pemasangan pertama di Windows:',
      smartScreenSteps: [
        'Klik "More info" (Info selengkapnya) pada dialog SmartScreen.',
        'Pastikan file berasal dari GitHub Releases resmi Kleireez/Kleio.',
        'Klik "Run anyway" (Tetap jalankan) untuk menyelesaikan instalasi.',
      ],
      shaNote: 'Installer PowerShell & Bash otomatis memverifikasi checksum SHA-256 dari GitHub Releases.',
    },
    faq: {
      heading: 'Pertanyaan yang sering ditanyakan.',
      lead: 'Hal penting seputar instalasi Windows & Linux, terminal, SmartScreen, dan format audio.',
      items: [
        {
          q: 'Apakah Kleiyo benar-benar gratis dan tanpa iklan?',
          a: 'Ya. Kleiyo gratis digunakan tanpa langganan dan tanpa iklan. Semua rilis resmi tersedia langsung di GitHub Releases.',
        },
        {
          q: 'Bagaimana cara instal Kleiyo lewat terminal di Windows dan Linux?',
          a: 'Di Windows PowerShell jalankan: irm https://raw.githubusercontent.com/Kleireez/Kleio/main/install.ps1 | iex. Di Linux x86_64 jalankan: curl -fsSL https://raw.githubusercontent.com/Kleireez/Kleio/main/install.sh | bash (mendukung --method appimage atau deb). Keduanya otomatis memverifikasi SHA-256.',
        },
        {
          q: 'Apakah impor playlist Spotify butuh Spotify Premium atau API key?',
          a: 'Tidak. Tempel tautan playlist Spotify publik atau impor file CSV dari Exportify, lalu rapikan hasilnya lewat Match Fixer dengan pratinjau audio 10 detik.',
        },
        {
          q: 'Kenapa Windows SmartScreen muncul saat membuka installer?',
          a: 'Kleiyo belum menggunakan sertifikat code-signing berbayar. Selama diunduh dari GitHub Releases Kleireez/Kleio, pilih "More info" lalu "Run anyway". Auto-update di dalam aplikasi juga memverifikasi hash SHA-256.',
        },
        {
          q: 'Bisakah memutar file FLAC lokal dan mendengarkan offline?',
          a: 'Bisa. Kleiyo memindai folder lokal berformat MP3, FLAC, M4A, OGG, WAV, dan OPUS, serta menyediakan fitur Save Offline.',
        },
        {
          q: 'Apakah tersedia untuk Linux dan macOS?',
          a: 'Versi Linux (x86_64) sudah tersedia dalam format .AppImage, .deb, dan installer terminal Bash. Untuk macOS belum tersedia saat ini.',
        },
      ],
    },
    finale: {
      heading: 'Siap pindah ke pemutar yang lebih tenang?',
      subtitle: 'Pasang Kleiyo di Windows 10/11 atau Linux x86_64 — gratis selamanya, lokal-first, bisa lewat installer maupun terminal 1 baris.',
      downloadBtn: 'Unduh Kleiyo Sekarang',
      changelogBtn: 'Changelog di GitHub',
      badges: ['Windows 10/11 & Linux x64', 'Gratis & Tanpa Iklan', 'Verifikasi SHA-256', 'Lokal-First Privacy'],
    },
    footer: {
      tagline: 'Pemutar musik desktop native untuk Windows & Linux. Dibangun dengan Tauri v2 & Rust.',
      platform: 'Windows 10/11 & Linux (x86_64) · Gratis',
      github: 'GitHub',
      releases: 'Rilis & Changelog',
      issues: 'Laporkan Bug',
    },
  },
  en: {
    nav: {
      features: 'Features',
      posters: 'Posters & Cards',
      workbench: 'Studio & Island',
      themes: 'Themes',
      download: 'Download',
      faq: 'FAQ',
      downloadCta: 'Download',
    },
    hero: {
      brandTitle: 'Kleiyo',
      tagline: 'Native desktop music player for Windows & Linux.',
      winTab: 'Windows',
      linuxTab: 'Linux',
      downloadWinCta: 'Download for Windows',
      downloadLinuxCta: 'Download for Linux',
      changelogCta: 'Changelog',
      sourceCta: 'Source',
      terminalWinLabel: 'Or install via PowerShell (Windows):',
      terminalLinuxLabel: 'Install via Terminal (Linux x86_64):',
      copyLabel: 'Copy',
      copiedLabel: 'Copied',
      metaLineWin: 'Windows 10/11 (64-bit) · Free, ad-free, yt-dlp & deno bundled.',
      metaLineLinux: 'Linux x86_64 (.AppImage & .deb) · Free, ad-free, SHA-256 verified.',
    },
    featurePreviews: {
      heading: 'See every feature in motion.',
      lead: 'More than bullet points — click each live mini-preview below to try how Kleiyo actually feels on desktop.',
      dualDeck: {
        title: 'Streaming & Dual-Deck Gapless',
        body: 'Stream YouTube, YouTube Music, and HD Catalogs (Deezer & iTunes) with seamless gapless transitions, 0–12s Crossfade, and Auto-Radio.',
        deckALabel: 'DECK A',
        deckBLabel: 'DECK B',
        playingBadge: 'Playing',
        queuedBadge: 'Ready to Crossfade',
        crossfadeBtn: 'Simulate Crossfade',
        crossfadeNote: '6s Crossfade · Auto-Radio On',
      },
      searchImport: {
        title: 'Playlist Import & Instant Ctrl+K',
        body: 'Bring public Spotify playlists or Exportify CSV without API keys, verify tracks with the 10-second Match Fixer, and search your library in milliseconds via SQLite FTS5.',
        placeholder: 'Search tracks, artists, or Spotify playlists...',
        speedBadge: 'FTS5 · 1.4 ms',
        tabs: [
          { id: 'all', label: 'All' },
          { id: 'spotify', label: 'Spotify Import' },
          { id: 'local', label: 'Local FLAC' },
        ],
        fixMatchBadge: '10s Match Fixer',
      },
      localVault: {
        title: 'Lossless Local Files & Offline Vault',
        body: 'Scan local MP3, FLAC, M4A, OGG, WAV, and OPUS folders or save streams offline — complete with Sleep Timer & Volume Normalization.',
        sleepLabel: 'Sleep Timer',
        normLabel: 'Volume Normalization',
        offlineReady: 'Offline Ready',
      },
      discordRpc: {
        title: 'Discord Rich Presence & Streak',
        body: 'Show live tracks, album artwork, and progress on your Discord profile, paired with daily Listening Streaks, monthly lives, and milestone badges.',
        statusHeader: 'LISTENING TO KLEIYO',
        activityPrefix: 'by',
        streakPickLabel: 'Preview streak badge:',
      },
      win11: {
        title: 'Native Windows 11 & 67 MB Light',
        body: 'Built with Tauri v2 + Rust (not Electron). Deep integration with SMTC Quick Settings, Taskbar thumbnail controls & progress bar, Global Media Keys, and System Tray.',
        quickSettingsLabel: 'Windows 11 Quick Settings (SMTC)',
        taskbarLabel: 'Taskbar Preview',
        footprintNote: '67 MB Installer · Tauri v2 + Rust',
      },
      lyricCard: {
        title: 'Synced Lyrics & Lyric Card Export',
        body: 'Automatic LRCLIB synced lyrics plus local .lrc support, complete with a high-resolution PNG Lyric Card poster generator.',
        switchStyleBtn: 'Switch Poster Style',
        exportBadge: 'Export HD PNG',
      },
    },
    posters: {
      heading: 'Shareable Recap Posters & Lyric Cards.',
      lead: 'Turn your last 30 days of listening into a scrapbook or editorial Recap Poster, and export favorite lyric snippets across 7 high-resolution Lyric Card themes directly inside Kleiyo.',
      recapTab: 'Recap Posters (2)',
      lyricTab: 'Lyric Cards (7)',
      exportBadge: 'HD PNG Export · Built into Kleiyo',
      pickStyleHint: 'Click any style to inspect full preview',
      recapHighlights: [
        'Automatically compiles listening minutes, play counts, artists, Top 5 tracks, Top 3 artists, and Streak badge',
        'Two built-in layouts: Scrapbook paper collage and clean Minimal Editorial',
        'Zero external editors — export crisp PNGs ready for Stories, Discord, or chats',
      ],
      lyricHighlights: [
        'Pick any lines from your current track and render a share-ready Lyric Card in seconds',
        '7 visual themes: Aurora Dark, Aurora Light, Scrapbook Polaroid, Custom Photo, Ambient Gradient, Minimal Dark, & Minimal Light',
        'Supports custom background photos with crisp legibility and clean Kleiyo framing',
      ],
      recapItems: [
        {
          id: 'recap-scrapbook',
          name: 'Scrapbook Collage',
          desc: 'Torn notebook collage, numbered 1–5 cover tags, and brush-stroke artist bars.',
          src: '/assets/posters/recap-scrapbook.jpg',
        },
        {
          id: 'recap-minimal',
          name: 'Minimal Editorial',
          desc: 'Clean dark typographic sheet with Top Tracks, play counts, and Top Artists.',
          src: '/assets/posters/recap-minimal.jpg',
        },
      ],
      lyricItems: [
        {
          id: 'lyric-aurora-dark',
          name: 'Aurora Dark',
          desc: 'Luminous liquid aurora waves framing a dark frosted glass card & circular cover.',
          src: '/assets/posters/lyric-aurora-dark.jpg',
        },
        {
          id: 'lyric-aurora-light',
          name: 'Aurora Light',
          desc: 'Soft pastel daylight aurora ribbons paired with a bright frosted card.',
          src: '/assets/posters/lyric-aurora-light.jpg',
        },
        {
          id: 'lyric-scrapbook',
          name: 'Scrapbook Polaroid',
          desc: 'Taped polaroid cover, torn paper notes, highlighted lyric strips, & barcode.',
          src: '/assets/posters/lyric-scrapbook.jpg',
        },
        {
          id: 'lyric-photo',
          name: 'Custom Photo Backdrop',
          desc: 'Use a custom bokeh/photo backdrop with bottom scrim for crisp glowing lyrics.',
          src: '/assets/posters/lyric-photo.jpg',
        },
        {
          id: 'lyric-gradient',
          name: 'Ambient Gradient',
          desc: 'Soft atmospheric gradient pulled cleanly from the album palette.',
          src: '/assets/posters/lyric-gradient.jpg',
        },
        {
          id: 'lyric-dark',
          name: 'Minimal Dark',
          desc: 'Clean obsidian card focused purely on bold, high-contrast lyrics.',
          src: '/assets/posters/lyric-dark.jpg',
        },
        {
          id: 'lyric-light',
          name: 'Minimal Light',
          desc: 'Warm blush-ivory minimalist card with crisp dark typography.',
          src: '/assets/posters/lyric-light.jpg',
        },
      ],
    },
    workbench: {
      heading: 'Test the audio & Island studio right here.',
      lead: 'Explore Kleiyo’s three interactive workspaces — from the floating Windows Dynamic Island to Karaoke DSP and automatic lyric romanization.',
      tabs: {
        island: 'Dynamic Island 6×6',
        dsp: 'Karaoke & Audio DSP',
        lyrics: 'Easy Lyrics & Sync',
      },
      island: {
        desktopCaption: 'Windows 11 Desktop Simulation · Multi-monitor & Fullscreen Auto-hide',
        styleLabel: 'Island Style (6)',
        waveLabel: 'Waveform (6)',
        togglePlay: 'Play',
        togglePause: 'Pause',
        highlights: [
          'Real-time synced lyrics right inside the floating bar',
          'Scroll directly over the Island for quick volume control',
          'Drag across monitors & auto-hide during fullscreen games',
        ],
      },
      dsp: {
        karaokeLabel: '2-Stage Karaoke Engine',
        stage1Label: 'Stage 1 · Instant Vocal Cut',
        stage1Desc: 'Zero-latency L-R center cancellation directly on the live audio bus.',
        stage2Label: 'Stage 2 · Auto YouTube Instrumental',
        stage2Desc: 'Automatically locates & syncs official instrumental tracks when available.',
        speedLabel: 'Speed & Slowed Reverb',
        pitchLock: 'Pitch Lock',
        reverbLabel: 'Reverb Space',
        eqLabel: '5-Band Equalizer',
        resetBtn: 'Reset DSP',
      },
      lyrics: {
        romajiToggleOn: 'Easy Lyrics: Romaji Active',
        romajiToggleOff: 'Show Romaji (Easy Lyrics)',
        offsetLabel: 'Sync Offset',
        importNote: 'Supports automatic LRCLIB & manual .lrc import',
        tracks: [
          {
            id: 'jp',
            langTag: 'JP -> Romaji',
            title: 'Yoru ni Kakeru',
            artist: 'YOASOBI',
            lines: [
              { orig: '沈むように溶けてゆくように', romaji: 'Shizumu you ni tokete yuku you ni' },
              { orig: '二人だけの空が広がる夜に', romaji: 'Futari dake no sora ga hirogaru yoru ni', active: true },
              { orig: '「さよなら」だけだった', romaji: '"Sayonara" dake datta' },
            ],
          },
          {
            id: 'kr',
            langTag: 'KR -> Romaji',
            title: 'Ditto',
            artist: 'NewJeans',
            lines: [
              { orig: '훌쩍 커버렸어 함께한 기억처럼', romaji: 'Huljjeok keobeoryeosseo hamkkehan gieokcheoreom' },
              { orig: '널 보는 내 마음은 어느새 여름 지나 가을', romaji: 'Neol boneun nae maeumeun eoneusae yeoreum jina gaeul', active: true },
              { orig: '기다렸지 all this time', romaji: 'Gidaryeotji all this time' },
            ],
          },
        ],
      },
    },
    themes: {
      heading: 'Six built-in palettes, tuned to your mood.',
      lead: 'Switch between Dark and Light modes and transform the entire Kleiyo window — from library sidebar to synced lyrics and player dock.',
      darkLabel: 'Dark',
      lightLabel: 'Light',
      sidebarPlaying: 'Now Playing',
      sidebarLibrary: 'Library',
      sidebarPlaylists: 'Playlists',
      sidebarSettings: 'Settings',
      nowPlayingTag: 'NOW PLAYING · SYNCED LYRICS',
      upNextLabel: 'Up next in queue',
      items: [
        {
          id: 'plum',
          name: 'Plum',
          note: 'Kleiyo’s signature warm velvet plum',
          accent: '#A33556',
          accentSoft: '#F2A8BC',
          darkBg: '#110B10',
          darkSurface: '#1B1219',
          lightBg: '#FAF4F6',
          lightSurface: '#FFFFFF',
        },
        {
          id: 'graphite',
          name: 'Graphite',
          note: 'Neutral monochrome studio focus',
          accent: '#7A7A86',
          accentSoft: '#D1D1DC',
          darkBg: '#101014',
          darkSurface: '#191920',
          lightBg: '#F4F4F6',
          lightSurface: '#FFFFFF',
        },
        {
          id: 'ocean',
          name: 'Ocean',
          note: 'Calm deep-water focus palette',
          accent: '#2A78A8',
          accentSoft: '#89CDF2',
          darkBg: '#0A1017',
          darkSurface: '#121B26',
          lightBg: '#F2F7FB',
          lightSurface: '#FFFFFF',
        },
        {
          id: 'forest',
          name: 'Forest',
          note: 'Soft pine green for long sessions',
          accent: '#2D8A66',
          accentSoft: '#8CDCB8',
          darkBg: '#0A130F',
          darkSurface: '#12201A',
          lightBg: '#F2FAF6',
          lightSurface: '#FFFFFF',
        },
        {
          id: 'amber',
          name: 'Amber',
          note: 'Warm analog sunset vinyl glow',
          accent: '#B8762C',
          accentSoft: '#F2C78E',
          darkBg: '#14100B',
          darkSurface: '#201911',
          lightBg: '#FBF7F1',
          lightSurface: '#FFFFFF',
        },
        {
          id: 'obsidian',
          name: 'Obsidian',
          note: 'High-contrast OLED midnight black',
          accent: '#854D8E',
          accentSoft: '#D7A8E0',
          darkBg: '#060608',
          darkSurface: '#101014',
          lightBg: '#F6F4F8',
          lightSurface: '#FFFFFF',
        },
      ],
    },
    downloadBand: {
      heading: 'Download Kleiyo for Windows & Linux.',
      lead: 'Choose direct desktop installers or SHA-256 verified one-line terminal scripts — ready to play out of the box.',
      winTitle: 'Windows 10 & 11 (64-bit)',
      winSub: 'NSIS Installer (.exe) · yt-dlp & deno bundled · SHA-256 auto-updates',
      winDownloadBtn: 'Download Installer (.exe)',
      winTerminalLabel: 'PowerShell (Windows)',
      linuxTitle: 'Linux (x86_64)',
      linuxSub: 'AppImage & .deb package · sha256sum verified · Supports --method appimage|deb',
      linuxAppImageBtn: 'Download .AppImage',
      linuxDebBtn: '.deb Package (Debian/Ubuntu)',
      linuxTerminalLabel: 'Bash / Terminal (Linux)',
      linuxFlagsNote: 'Optional: pass -s -- --method deb or --dir "$HOME/.local/bin"',
      releaseNotes: 'View all releases & changelog on GitHub',
      copyBtn: 'Copy',
      copiedBtn: 'Copied',
      smartScreenTitle: 'Security & Windows SmartScreen',
      smartScreenBody:
        'Because Kleiyo is a free indie app without a paid signing certificate, Windows SmartScreen may appear on first install on Windows:',
      smartScreenSteps: [
        'Click "More info" on the SmartScreen prompt.',
        'Verify the file comes from the official Kleireez/Kleio GitHub Releases.',
        'Click "Run anyway" to complete setup.',
      ],
      shaNote: 'Both PowerShell and Bash terminal installers verify SHA-256 checksums from GitHub Releases.',
    },
    faq: {
      heading: 'Frequently asked questions.',
      lead: 'Key details on Windows & Linux installation, terminal scripts, SmartScreen, and audio formats.',
      items: [
        {
          q: 'Is Kleiyo genuinely free and ad-free?',
          a: 'Yes. Kleiyo is free to use with no subscriptions and no ads. All official builds are published directly on GitHub Releases.',
        },
        {
          q: 'How do I install Kleiyo via terminal on Windows or Linux?',
          a: 'On Windows PowerShell run: irm https://raw.githubusercontent.com/Kleireez/Kleio/main/install.ps1 | iex. On Linux x86_64 run: curl -fsSL https://raw.githubusercontent.com/Kleireez/Kleio/main/install.sh | bash (supports --method appimage or deb). Both verify SHA-256 automatically.',
        },
        {
          q: 'Does Spotify playlist import need Spotify Premium or an API key?',
          a: 'No. Paste any public Spotify playlist link or import an Exportify CSV file, then refine tracks using the 10-second Match Fixer preview.',
        },
        {
          q: 'Why does Windows SmartScreen appear on first install?',
          a: 'Kleiyo is an unsigned indie build without a paid code-signing certificate. When downloaded from Kleireez/Kleio GitHub Releases, click "More info" -> "Run anyway". In-app updates also verify SHA-256 hashes.',
        },
        {
          q: 'Can I play local FLAC files and listen offline?',
          a: 'Yes. Kleiyo scans local MP3, FLAC, M4A, OGG, WAV, and OPUS folders and includes Save Offline support.',
        },
        {
          q: 'Is Kleiyo available for Linux and macOS?',
          a: 'Linux (x86_64) is supported via .AppImage, .deb, and our one-line Bash terminal installer. macOS is not available yet.',
        },
      ],
    },
    finale: {
      heading: 'Ready for a calmer desktop music player?',
      subtitle: 'Install Kleiyo on Windows 10/11 or Linux x86_64 — free forever, local-first, via direct installer or one-line terminal script.',
      downloadBtn: 'Download Kleiyo Now',
      changelogBtn: 'Changelog on GitHub',
      badges: ['Windows 10/11 & Linux x64', 'Free & Ad-Free', 'SHA-256 Verified', 'Local-First Privacy'],
    },
    footer: {
      tagline: 'Native desktop music player for Windows & Linux. Built with Tauri v2 & Rust.',
      platform: 'Windows 10/11 & Linux (x86_64) · Free',
      github: 'GitHub',
      releases: 'Releases & Changelog',
      issues: 'Report an Issue',
    },
  },
}
