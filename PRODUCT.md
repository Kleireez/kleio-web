# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Vite + React + Tailwind CSS (static SPA targeting Vercel, Netlify, or Cloudflare Pages).

## Users

- Primary users: Windows 10 and Windows 11 desktop listeners who want an all-in-one music player that plays YouTube/YouTube Music, Spotify/CSV imports, and local lossless files without ads, subscriptions, or manual CLI setup.
- Secondary users: Gamers, students, and developers who spend hours at their Windows desktop and care about Discord Rich Presence, a floating mini-player (Dynamic Island), synchronized lyrics/karaoke, and low RAM overhead.

## Product Purpose

The landing page introduces **Kleio**, explains why a native Tauri v2 + Rust Windows music player beats heavy browser tabs or setup-heavy CLI players, lets visitors interactively preview key capabilities (Dynamic Island, Discord Rich Presence, app themes, audio/lyric tools), and converts them to download the latest Windows x64 `.exe` installer directly from GitHub Releases.

## Positioning

- **Zero-dependency desktop install:** Unlike open-source players that require manual Homebrew, `yt-dlp`, `ffmpeg`, or `deno` installation and quarantine overrides, Kleio bundles `yt-dlp` and `deno` inside a single Windows NSIS `.exe` installer.
- **Native Windows 11 & desktop integration:** Built with Tauri v2 + Rust (not Electron), offering a multi-monitor floating Dynamic Island (6 styles, 6 waveforms, live lyrics, fullscreen auto-hide), Windows 11 SMTC Quick Settings, Taskbar thumbnail controls with progress bar, Global Media Keys, System Tray, audio output switcher, and Discord Rich Presence with Streak Badge.
- **Deep listening toolkit in one free app:** Dual-deck gapless playback, 5-band EQ, Slowed & Reverb (`0.5x-2.0x` + pitch toggle), 2-stage Karaoke (instant L-R vocal cut + auto YouTube instrumental), Synced & Easy Lyrics (Korean/Japanese romanization + `.lrc` import + PNG Lyric Card export), Listening Streak with monthly lives & visual milestone rewards, and local + cloud library (`MP3/FLAC/M4A/OGG/WAV/OPUS`, YouTube/YT Music, public Spotify & Exportify CSV import, Deezer/iTunes catalog, offline download, SQLite FTS5 `Ctrl+K` search).

## Operating Context

- Visitors arrive from GitHub (`Kleireez/Kleio`), Discord communities, or word-of-mouth on desktop or mobile browsers, evaluating whether Kleio is trustworthy, lightweight, and worth installing on Windows 10/11 64-bit.
- Downloads fetch the latest release metadata live from `https://api.github.com/repos/Kleireez/Kleio/releases/latest` (with graceful fallback to `https://github.com/Kleireez/Kleio/releases/latest` and a changelog link).
- Because Kleio is an indie unsigned Windows installer, the page must transparently explain the Windows SmartScreen prompt (*More info -> Run anyway*) and highlight SHA-256 verified auto-updates and local-first privacy.
- Terminal installer commands (`install.ps1` / WinGet) are intentionally deferred and must not be fabricated.

## Capabilities and Constraints

- **Language:** Bilingual Indonesian (`ID`) and English (`EN`) with an accessible language switcher.
- **Omitted features:** The GitHub Now Playing Widget is personal-only and must NOT be included on the landing page.
- **System requirements:** Windows 10 or Windows 11 (64-bit).
- **Separate repository/folder:** Lives in `D:\Projek gabut\kleio-web`, independent from the Kleio desktop app repo (`D:\Projek gabut\kleio`).
- **Undecided facts:** Custom domain and analytics tooling are undecided; do not invent domain names, user counts, download counts, testimonials, or fake press quotes.

## Brand Commitments

- **Product name:** Kleio (repository `Kleireez/Kleio`).
- **Binding visual separation & Riff-paced Vinyl Horizon architecture:** The landing page follows Riff's clean full-page alternating storytelling cadence (`Hero -> Right-Bleed Theme Split -> Left-Bleed Audio & Island Studio Split -> Asymmetric 8/4 + 8/4 + 4/8 Bento Feature Mosaic -> Dedicated Windows Download & SmartScreen -> Calm 4/8 FAQ -> Press Play Live Waveform Closing Band`), expressed in an original full-width, borderless **Cinematic Vinyl Horizon** visual identity (`#09070B` midnight velvet stage, `#141018` specular floating decks, Warm Champagne Ivory `#FAF6F3` primary CTAs, Kleio Berry-Plum + Soft Rose + Twilight Gold horizon backlight) anchored by a smart scroll-morphing floating dock navbar (`FloatingNav` with active-section highlight and live scroll progress trace), a scroll-choreographed 3D tilt-to-flat hero showcase, and smooth staggered `<Reveal>` scroll animations across every band. Previewing the app's 6 built-in themes (`Plum`, `Graphite`, `Ocean`, `Forest`, `Amber`, `Obsidian`) inside the interactive right-bleed showcase is included.
- **Approved real assets:** Reuse Kleio's real app logo/icon (`D:\Projek gabut\kleio\public\favicon.png` / `src-tauri\icons\icon.png`) and the real Now Playing desktop screenshot supplied by the author.

## Evidence on Hand

- Real Kleio app icon/favicon: `D:\Projek gabut\kleio\public\favicon.png`, `D:\Projek gabut\kleio\src-tauri\icons\128x128@2x.png`.
- Real Now Playing screenshot (showing synced lyrics, Karaoke/FX/Save Offline/Fix Match controls, and player dock): `C:\Users\acer\.gemini\antigravity\brain\6ec76f6b-47c8-4e19-81b2-698d80ee7e3b\.user_uploaded\media_1796585939392_065a82b6.jpg`.
- Live GitHub Releases API endpoint: `https://api.github.com/repos/Kleireez/Kleio/releases/latest` (current release series `v0.6.x`, NSIS `x64-setup.exe`, ~67 MiB).
- Absences not to fabricate: No user testimonials, no star/download count claims unless fetched live from GitHub API, no macOS/Linux builds, no terminal one-liner installer yet.

## Product Principles

1. **Show, don't just claim:** Let visitors inspect real capabilities (Dynamic Island styles/waveforms, Discord Rich Presence, app theme previews, real screenshot) directly on the page instead of repeating generic marketing adjectives.
2. **Earn trust through transparency:** State Windows 10/11 x64 requirements, SmartScreen expectations, zero-dependency bundling, and SHA-256 update verification plainly.
3. **Keep the download path frictionless:** One primary path to the latest Windows `.exe` installer from GitHub Releases with clear version/changelog visibility and resilient fallback if the API is rate-limited.
4. **Speak naturally in both ID and EN:** Write idiomatic Indonesian and English copy rather than stiff word-for-word translation.
5. **Give the web its own voice:** Respect Kleio's identity while keeping the landing page visually independent from the desktop app's chrome.

## Accessibility & Inclusion

- WCAG AA contrast (at least 4.5:1 for body text, 3:1 for large display/UI), full keyboard operability for interactive previews (Dynamic Island switcher, language toggle, FAQ), and `prefers-reduced-motion` support for waveform/marquee animations.
