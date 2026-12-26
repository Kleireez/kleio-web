import {
  Disc3,
  Heart,
  Library,
  ListMusic,
  Moon,
  Pause,
  Play,
  Settings,
  SkipBack,
  SkipForward,
  Sun,
} from 'lucide-react'
import { useState } from 'react'
import type { ContentBundle } from '../data/content'
import { Reveal } from './Reveal'

interface ThemeGallerySectionProps {
  t: ContentBundle['themes']
}

const UP_NEXT = [
  { title: 'Instant Crush', artist: 'Daft Punk', dur: '05:37' },
  { title: 'Hatachi no Koi', artist: 'Lamp', dur: '03:49' },
  { title: 'Yoru ni Kakeru', artist: 'YOASOBI', dur: '04:21' },
]

export function ThemeGallerySection({ t }: ThemeGallerySectionProps) {
  const [selectedId, setSelectedId] = useState(t.items[0].id)
  const [mode, setMode] = useState<'dark' | 'light'>('dark')
  const [previewPlaying, setPreviewPlaying] = useState(true)

  const activeTheme = t.items.find((item) => item.id === selectedId) ?? t.items[0]
  const isDark = mode === 'dark'

  const windowBg = isDark ? activeTheme.darkBg : activeTheme.lightBg
  const surfaceBg = isDark ? activeTheme.darkSurface : activeTheme.lightSurface
  const inkPrimary = isDark ? '#FAF6F3' : '#19141C'
  const inkMuted = isDark ? '#A59BA9' : '#655A6B'
  const subtleFill = isDark ? 'rgba(255,255,255,0.05)' : 'rgba(20,16,24,0.05)'

  return (
    <section id="themes" className="w-full py-24 md:py-32">
      <div className="w-full px-5 sm:px-10 lg:px-16">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <h2 className="font-display text-3xl font-bold tracking-[-0.03em] text-ivory sm:text-5xl">
                {t.heading}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-mist sm:text-lg">{t.lead}</p>
            </div>

            {/* Dark / Light Mode Switch */}
            <div
              role="group"
              aria-label="Theme mode"
              className="inline-flex self-start rounded-xl bg-deck p-1 lg:self-auto"
            >
              <button
                type="button"
                onClick={() => setMode('dark')}
                aria-pressed={isDark}
                className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition cursor-pointer ${
                  isDark ? 'bg-ivory text-white' : 'text-mist hover:text-ivory'
                }`}
              >
                <Moon className="h-3.5 w-3.5" />
                {t.darkLabel}
              </button>
              <button
                type="button"
                onClick={() => setMode('light')}
                aria-pressed={!isDark}
                className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition cursor-pointer ${
                  !isDark ? 'bg-ivory text-white' : 'text-mist hover:text-ivory'
                }`}
              >
                <Sun className="h-3.5 w-3.5" />
                {t.lightLabel}
              </button>
            </div>
          </div>
        </Reveal>

        {/* Full-Width Interactive Kleio Desktop Window Preview */}
        <Reveal delay={70} className="mt-10">
          <div
            className="overflow-hidden rounded-3xl p-4 shadow-[0_28px_70px_-22px_rgba(22,17,26,0.22),0_0_0_1px_rgba(22,17,26,0.08)] transition-colors duration-300 sm:p-6"
            style={{
              backgroundColor: windowBg,
              color: inkPrimary,
              backgroundImage: isDark
                ? `radial-gradient(ellipse 60% 50% at 80% 0%, ${activeTheme.accent}33 0%, transparent 65%)`
                : `radial-gradient(ellipse 60% 50% at 80% 0%, ${activeTheme.accent}1f 0%, transparent 65%)`,
            }}
          >
            {/* Window Top Bar */}
            <div className="flex items-center justify-between pb-4">
              <div className="flex items-center gap-2.5">
                <img src="/assets/kleio-icon.png" alt="" className="h-6 w-6 rounded-md" />
                <span className="font-display text-sm font-bold" style={{ color: inkPrimary }}>
                  Kleiyo
                </span>
                <span
                  className="rounded-full px-2.5 py-0.5 font-mono text-[10px] font-medium"
                  style={{
                    backgroundColor: `${activeTheme.accent}24`,
                    color: isDark ? activeTheme.accentSoft : activeTheme.accent,
                  }}
                >
                  {activeTheme.name} · {isDark ? t.darkLabel : t.lightLabel}
                </span>
              </div>
              <span className="hidden font-mono text-[11px] sm:inline" style={{ color: inkMuted }}>
                {activeTheme.note}
              </span>
            </div>

            {/* 3-Column App Interior: Sidebar | Now Playing & Lyrics | Up Next */}
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
              {/* Mini Sidebar (3 cols) */}
              <div
                className="flex min-w-0 flex-row gap-1.5 overflow-x-auto rounded-2xl p-3 lg:col-span-3 lg:flex-col"
                style={{ backgroundColor: surfaceBg }}
              >
                {[
                  { icon: Disc3, label: t.sidebarPlaying, active: true },
                  { icon: Library, label: t.sidebarLibrary, active: false },
                  { icon: ListMusic, label: t.sidebarPlaylists, active: false },
                  { icon: Settings, label: t.sidebarSettings, active: false },
                ].map(({ icon: Icon, label, active }) => (
                  <div
                    key={label}
                    className="flex shrink-0 items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-medium transition-colors"
                    style={{
                      backgroundColor: active ? `${activeTheme.accent}26` : 'transparent',
                      color: active ? (isDark ? activeTheme.accentSoft : activeTheme.accent) : inkMuted,
                    }}
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    <span>{label}</span>
                  </div>
                ))}
              </div>

              {/* Center Now Playing + Synced Lyric Panel (6 cols) */}
              <div
                className="flex min-w-0 flex-col justify-between rounded-2xl p-4 sm:p-5 lg:col-span-6"
                style={{ backgroundColor: surfaceBg }}
              >
                <div>
                  <span
                    className="font-mono text-[10px] font-semibold tracking-[0.06em]"
                    style={{ color: isDark ? activeTheme.accentSoft : activeTheme.accent }}
                  >
                    {t.nowPlayingTag}
                  </span>

                  <div className="mt-4 flex items-center gap-4">
                    <img
                      src="/assets/kleio-icon.png"
                      alt=""
                      className="h-14 w-14 shrink-0 rounded-2xl shadow-md"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-display text-lg font-bold" style={{ color: inkPrimary }}>
                        Feather
                      </p>
                      <p className="truncate text-xs" style={{ color: inkMuted }}>
                        Nujabes · Modal Soul · FLAC 24-bit
                      </p>
                    </div>
                    <Heart
                      className="h-4 w-4 shrink-0"
                      style={{ color: activeTheme.accent, fill: activeTheme.accent }}
                    />
                  </div>

                  {/* Highlighted Lyrics Snippet */}
                  <div
                    className="mt-5 rounded-2xl p-4"
                    style={{ backgroundColor: subtleFill }}
                  >
                    <p className="text-xs" style={{ color: inkMuted }}>
                      Drifting away like a feather in air
                    </p>
                    <p
                      className="mt-1 font-display text-base font-semibold sm:text-lg"
                      style={{ color: inkPrimary }}
                    >
                      Light as a feather when I’m floating through
                    </p>
                    <p className="mt-1 text-xs" style={{ color: inkMuted }}>
                      Letting my words take me away from the hurt and despair
                    </p>
                  </div>
                </div>

                {/* Mini Player Scrubber Bar */}
                <div className="mt-5">
                  <div
                    className="h-1.5 overflow-hidden rounded-full"
                    style={{ backgroundColor: subtleFill }}
                  >
                    <div
                      className="h-full w-[58%] rounded-full transition-colors duration-300"
                      style={{ backgroundColor: activeTheme.accent }}
                    />
                  </div>
                  <div className="mt-3 flex items-center justify-between">
                    <span className="font-mono text-[10px]" style={{ color: inkMuted }}>
                      02:18
                    </span>
                    <div className="flex items-center gap-3">
                      <SkipBack className="h-4 w-4" style={{ color: inkMuted }} />
                      <button
                        type="button"
                        onClick={() => setPreviewPlaying((p) => !p)}
                        aria-label={previewPlaying ? 'Pause theme preview' : 'Play theme preview'}
                        className="flex h-8 w-8 items-center justify-center rounded-full text-white shadow-md transition hover:scale-105 cursor-pointer"
                        style={{ backgroundColor: activeTheme.accent }}
                      >
                        {previewPlaying ? (
                          <Pause className="h-3.5 w-3.5" />
                        ) : (
                          <Play className="h-3.5 w-3.5 translate-x-[0.5px]" />
                        )}
                      </button>
                      <SkipForward className="h-4 w-4" style={{ color: inkMuted }} />
                    </div>
                    <span className="font-mono text-[10px]" style={{ color: inkMuted }}>
                      03:58
                    </span>
                  </div>
                </div>
              </div>

              {/* Right Up Next Queue (3 cols) */}
              <div
                className="min-w-0 rounded-2xl p-4 lg:col-span-3"
                style={{ backgroundColor: surfaceBg }}
              >
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.06em]" style={{ color: inkMuted }}>
                  {t.upNextLabel}
                </p>
                <div className="mt-3 space-y-2">
                  {UP_NEXT.map((track, idx) => (
                    <div
                      key={track.title}
                      className="flex items-center justify-between gap-2 rounded-xl px-3 py-2"
                      style={{ backgroundColor: idx === 0 ? `${activeTheme.accent}1a` : subtleFill }}
                    >
                      <div className="min-w-0">
                        <p className="truncate text-xs font-medium" style={{ color: inkPrimary }}>
                          {track.title}
                        </p>
                        <p className="truncate text-[10px]" style={{ color: inkMuted }}>
                          {track.artist}
                        </p>
                      </div>
                      <span className="font-mono text-[10px]" style={{ color: inkMuted }}>
                        {track.dur}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Floating 6-Palette Selector Dock Underneath */}
          <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
            {t.items.map((item) => {
              const active = item.id === activeTheme.id
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  aria-pressed={active}
                  className={`flex items-center gap-3 rounded-2xl px-4 py-3 text-left transition cursor-pointer ${
                    active
                      ? 'bg-[#F8F4F7] text-ivory shadow-[0_8px_24px_-8px_rgba(27,19,30,0.16),0_0_0_1.5px_rgba(125,33,64,0.35)]'
                      : 'bg-deck text-mist hover:bg-pill hover:text-ivory'
                  }`}
                >
                  <span
                    className="h-5 w-5 shrink-0 rounded-full ring-2 ring-black/10"
                    style={{
                      background: `linear-gradient(135deg, ${item.accent} 0%, ${item.accentSoft} 100%)`,
                    }}
                  />
                  <div className="min-w-0">
                    <p className="truncate text-xs font-semibold text-ivory">{item.name}</p>
                    <p className="truncate font-mono text-[10px] text-mist">{item.accent}</p>
                  </div>
                </button>
              )
            })}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
