---
version: 1
slug: "index-html"
primary_target: "index.html"
related_targets: []
---

## THESIS
Kleio's landing page unfolds as a borderless, scroll-choreographed dark audio showcase ("Cinematic Vinyl Horizon") anchored by a smart scroll-morphing floating dock navbar (`FloatingNav`) and a full-width 3D scroll-driven hero showcase—completely distinct from Riff, Auvalys, and Kleio's desktop sidebar chrome.

## OWN-WORLD
- Ground: deep midnight velvet `#09070B` with specular floating decks `#141018` and control pills `#1E1924` (zero wireframe borders).
- Ink: Warm Champagne Ivory `#FAF6F3` (headlines & primary CTA pills), Stage Pearl `#F5EFF3`, Velvet Mist `#ABA1B0`.
- Accents: Kleio Berry-Plum `#A33556`, Soft Rose `#F2A8BC`, Twilight Gold `#E6BC8A` ambient horizon backlight.
- Type voices: `Sora` (modern sculptural display) + `IBM Plex Sans` (bilingual prose) + `IBM Plex Mono` (version telemetry & specs).

## STORY
1. Floating Smart Dock Navbar (`FloatingNav`): translucent frosted pill bar that morphs compactly on scroll, highlights the active section (`features`, `workbench`, `themes`, `download`, `faq`) via `IntersectionObserver`, and traces live scroll progress along its bottom rim.
2. Cinematic Vinyl Horizon Hero: centered monumental 2-line statement (`Musik Windows, / sejernih ruang dengar.`), Warm Ivory Windows download pill + frosted Changelog pill, opening directly onto a full-width 3D perspective real Now Playing stage (`rotateX(6deg) -> 0deg` on scroll) flanked by orbiting floating Dynamic Island, Audio Engine Live, and Discord Rich Presence cards.
3. Original Interactive-Preview Showcase Bands (`<Reveal>` spring entrances): 6 Live Mini-UI Feature Previews (`FeaturePreviewsSection` — Dual-Deck Crossfade, `Ctrl+K` FTS5 + Spotify Import, Discord RPC + Streak Aura Picker, Lossless Local Vault + Sleep Timer, Windows 11 SMTC + Taskbar Thumbnail, Exportable Lyric Card PNG Studio) -> Full-Width 3-Tab Studio Workbench (`StudioWorkbenchSection` — Dynamic Island 6×6 Desktop Simulator, 2-Stage Karaoke & Slowed/Reverb + 5-Band EQ, Easy Lyrics JP/KR Romaji + Offset) -> Full-Window Interactive Theme Gallery (`ThemeGallerySection` — 6 palettes + Dark/Light switch) -> Dedicated Windows Download + Zero-Dependency + SmartScreen guide & Calm `4/8` FAQ (`DownloadFaqBand`) -> Original Vinyl Horizon Finale Banner + minimal footer.

## FIRST VIEWPORT
Floating glass dock navbar at top; centered sculptural display headline, primary Ivory Windows download pill, floating Dynamic Island, and the sunlit top span of Kleio's 3D-tilted Now Playing window all visible above the fold on 1440×900.

## FORM
- Mode: persuade (code-first, Cinematic Vinyl Horizon with scroll-linked 3D perspective + staggered `<Reveal>` motion).
- seed: none.
- Stack: Vite + React + TypeScript + Tailwind CSS v4, self-hosted `Sora`, `IBM Plex Sans`, and `IBM Plex Mono`, `lucide-react`.

## FINISH
- Zero wireframe lines, WCAG AA/AAA contrast, zero eyebrow kickers, zero gradient text, zero fabricated numbers/testimonials, zero GitHub Now Playing Widget.
- Full keyboard accessibility, `prefers-reduced-motion` safety on every scroll/3D animation, live GitHub Releases fetch with fallback.
