import {
  ArrowLeftRight,
  CheckCircle2,
  Disc3,
  Download,
  Flame,
  HardDrive,
  ImageDown,
  Pause,
  Play,
  Search,
  SkipBack,
  SkipForward,
  Sparkles,
  Timer,
  Volume2,
} from 'lucide-react'
import { useState } from 'react'
import type { ContentBundle } from '../data/content'
import { Reveal } from './Reveal'

interface FeaturePreviewsSectionProps {
  t: ContentBundle['featurePreviews']
}

const SEARCH_ITEMS = [
  {
    title: 'Feather',
    artist: 'Nujabes',
    source: 'YouTube Music',
    kind: 'spotify' as const,
    meta: 'Match 99% · 02:55',
  },
  {
    title: 'Instant Crush (24-bit Master)',
    artist: 'Daft Punk',
    source: 'FLAC 96kHz',
    kind: 'local' as const,
    meta: '58.4 MB · Lokal',
  },
  {
    title: 'Hatachi no Koi',
    artist: 'Lamp',
    source: 'Spotify Import',
    kind: 'spotify' as const,
    meta: 'Playlist · 10s Preview',
  },
  {
    title: 'Yoru ni Kakeru',
    artist: 'YOASOBI',
    source: 'FLAC 48kHz',
    kind: 'local' as const,
    meta: '31.2 MB · Offline',
  },
]

const LOCAL_TRACKS = [
  { title: 'Nujabes - Feather.flac', format: 'FLAC', spec: '24-bit · 96 kHz', size: '44.6 MB' },
  { title: 'Daft Punk - Instant Crush.wav', format: 'WAV', spec: '16-bit · 44.1 kHz', size: '52.1 MB' },
  { title: 'Lamp - Hatachi no Koi.opus', format: 'OPUS', spec: '192 kbps · Offline', size: '5.3 MB' },
]

const STREAK_TIERS = [
  { id: 'bronze', label: '7d Bronze', days: 'Streak 7 hari', ring: '#CD8C52', bg: 'rgba(205, 140, 82, 0.2)', text: '#F0C090' },
  { id: 'neon', label: '30d Neon', days: 'Streak 30 hari', ring: '#F2A8BC', bg: 'rgba(242, 168, 188, 0.2)', text: '#F7C6D4' },
  { id: 'gold', label: '90d Gold', days: 'Streak 90 hari', ring: '#E6BC8A', bg: 'rgba(230, 188, 138, 0.2)', text: '#F5D6AC' },
  { id: 'prism', label: '365d Prism', days: 'Streak 365 hari', ring: '#A992F6', bg: 'rgba(169, 146, 246, 0.2)', text: '#D4C7FF' },
] as const

const CARD_STYLES = [
  {
    id: 'plum',
    name: 'Velvet Plum',
    bg: 'linear-gradient(145deg, #521A2E 0%, #190D14 100%)',
    accent: '#F2A8BC',
    quoteColor: '#FAF6F3',
  },
  {
    id: 'glass',
    name: 'Midnight Glass',
    bg: 'linear-gradient(145deg, #1B273B 0%, #0C1018 100%)',
    accent: '#89CDF2',
    quoteColor: '#F5EFF3',
  },
  {
    id: 'amber',
    name: 'Warm Vinyl',
    bg: 'linear-gradient(145deg, #432B15 0%, #140F0A 100%)',
    accent: '#E6BC8A',
    quoteColor: '#FAF6F3',
  },
] as const

export function FeaturePreviewsSection({ t }: FeaturePreviewsSectionProps) {
  const [activeDeck, setActiveDeck] = useState<'A' | 'B'>('A')
  const [searchTab, setSearchTab] = useState<'all' | 'spotify' | 'local'>('all')
  const [selectedMatchIdx, setSelectedMatchIdx] = useState(0)
  const [streakTier, setStreakTier] = useState<(typeof STREAK_TIERS)[number]>(STREAK_TIERS[1])
  const [sleepTimer, setSleepTimer] = useState<'Off' | '15m' | '30m' | '60m'>('30m')
  const [volNorm, setVolNorm] = useState(true)
  const [smtcPlaying, setSmtcPlaying] = useState(true)
  const [cardStyleIdx, setCardStyleIdx] = useState(0)

  const filteredSearch =
    searchTab === 'all' ? SEARCH_ITEMS : SEARCH_ITEMS.filter((item) => item.kind === searchTab)
  const currentCardStyle = CARD_STYLES[cardStyleIdx]

  return (
    <section id="features" className="w-full py-24 md:py-32">
      <div className="w-full px-5 sm:px-10 lg:px-16">
        <Reveal>
          <div className="max-w-3xl">
            <h2 className="font-display text-3xl font-bold tracking-[-0.03em] text-ivory sm:text-5xl">
              {t.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-mist sm:text-lg">{t.lead}</p>
          </div>
        </Reveal>

        {/* Alternating 7/5, 5/7, 7/5 Light Cards Housing Crisp Dark App Mini-Previews */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* 1. Dual-Deck Gapless Streaming Preview (7 cols) */}
          <Reveal delay={40} className="min-w-0 lg:col-span-7">
            <div className="flex h-full min-w-0 flex-col justify-between rounded-3xl bg-deck p-5 sm:p-8">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h3 className="font-display text-xl font-semibold tracking-[-0.02em] text-ivory sm:text-2xl">
                    {t.dualDeck.title}
                  </h3>
                  <button
                    type="button"
                    onClick={() => setActiveDeck((d) => (d === 'A' ? 'B' : 'A'))}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#F8F4F7] px-3.5 py-1.5 text-xs font-semibold text-berry shadow-xs transition hover:bg-berry hover:text-white cursor-pointer"
                  >
                    <ArrowLeftRight className="h-3.5 w-3.5" />
                    {t.dualDeck.crossfadeBtn}
                  </button>
                </div>
                <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-mist">
                  {t.dualDeck.body}
                </p>
              </div>

              {/* Dark Mini App Preview Canvas */}
              <div className="mt-6 rounded-2xl bg-[#131018] p-3.5 text-[#FAF6F3] shadow-[0_14px_34px_-12px_rgba(22,17,26,0.22)] sm:p-5">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {/* Deck A */}
                  <div
                    className={`rounded-2xl p-4 transition-all duration-300 ${
                      activeDeck === 'A'
                        ? 'bg-[#281622] shadow-[inset_0_1px_0_rgba(242,168,188,0.28)]'
                        : 'bg-[#1D1924] opacity-65'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[11px] font-semibold text-[#F2A8BC]">
                        {t.dualDeck.deckALabel}
                      </span>
                      <span
                        className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] ${
                          activeDeck === 'A' ? 'bg-[#A33556] text-white' : 'bg-white/[0.08] text-[#ABA1B0]'
                        }`}
                      >
                        {activeDeck === 'A' ? t.dualDeck.playingBadge : t.dualDeck.queuedBadge}
                      </span>
                    </div>
                    <div className="mt-3 flex items-center gap-3">
                      <img
                        src="/assets/kleio-icon.png"
                        alt=""
                        className="h-10 w-10 rounded-xl bg-[#2B1622] object-cover"
                      />
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-[#FAF6F3]">Feather</p>
                        <p className="truncate font-mono text-[11px] text-[#ABA1B0]">
                          Nujabes · YouTube Music
                        </p>
                      </div>
                    </div>
                    <div className="mt-4">
                      <div className="h-1.5 overflow-hidden rounded-full bg-white/[0.1]">
                        <div
                          className="h-full rounded-full bg-[#F2A8BC] transition-all duration-500"
                          style={{ width: activeDeck === 'A' ? '78%' : '14%' }}
                        />
                      </div>
                      <div className="mt-1.5 flex justify-between font-mono text-[10px] text-[#ABA1B0]">
                        <span>{activeDeck === 'A' ? '02:16' : '00:00'}</span>
                        <span>02:55</span>
                      </div>
                    </div>
                  </div>

                  {/* Deck B */}
                  <div
                    className={`rounded-2xl p-4 transition-all duration-300 ${
                      activeDeck === 'B'
                        ? 'bg-[#211E2D] shadow-[inset_0_1px_0_rgba(230,188,138,0.3)]'
                        : 'bg-[#1D1924] opacity-65'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[11px] font-semibold text-[#E6BC8A]">
                        {t.dualDeck.deckBLabel}
                      </span>
                      <span
                        className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] ${
                          activeDeck === 'B' ? 'bg-[#E6BC8A] text-[#131018] font-semibold' : 'bg-white/[0.08] text-[#ABA1B0]'
                        }`}
                      >
                        {activeDeck === 'B' ? t.dualDeck.playingBadge : t.dualDeck.queuedBadge}
                      </span>
                    </div>
                    <div className="mt-3 flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E6BC8A]/15 text-[#E6BC8A]">
                        <Disc3 className={`h-5 w-5 ${activeDeck === 'B' ? 'vinyl-spin' : ''}`} />
                      </div>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-[#FAF6F3]">Instant Crush</p>
                        <p className="truncate font-mono text-[11px] text-[#ABA1B0]">
                          Daft Punk · Deezer Catalog
                        </p>
                      </div>
                    </div>
                    <div className="mt-4">
                      <div className="h-1.5 overflow-hidden rounded-full bg-white/[0.1]">
                        <div
                          className="h-full rounded-full bg-[#E6BC8A] transition-all duration-500"
                          style={{ width: activeDeck === 'B' ? '44%' : '6%' }}
                        />
                      </div>
                      <div className="mt-1.5 flex justify-between font-mono text-[10px] text-[#ABA1B0]">
                        <span>{activeDeck === 'B' ? '02:24' : 'Cue 00:00'}</span>
                        <span>05:37</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-white/[0.05] px-3.5 py-2 font-mono text-[11px] text-[#ABA1B0]">
                  <span className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#F2A8BC]" />
                    {t.dualDeck.crossfadeNote}
                  </span>
                  <span className="text-[#FAF6F3]/85">
                    {activeDeck === 'A' ? 'A 100% -> B Cue' : 'A Fade -> B 100%'}
                  </span>
                </div>
              </div>
            </div>
          </Reveal>

          {/* 2. Ctrl+K Command Palette & Spotify Import Preview (5 cols) */}
          <Reveal delay={90} className="min-w-0 lg:col-span-5">
            <div className="flex h-full min-w-0 flex-col justify-between rounded-3xl bg-deck p-5 sm:p-8">
              <div>
                <h3 className="font-display text-xl font-semibold tracking-[-0.02em] text-ivory sm:text-2xl">
                  {t.searchImport.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-mist">{t.searchImport.body}</p>
              </div>

              {/* Interactive Ctrl+K Mini Palette */}
              <div className="mt-6 min-w-0 rounded-2xl bg-[#131018] p-3.5 text-[#FAF6F3] shadow-[0_14px_34px_-12px_rgba(22,17,26,0.22)]">
                <div className="flex min-w-0 items-center justify-between gap-2 rounded-xl bg-[#1E1926] px-3 py-2">
                  <div className="flex min-w-0 flex-1 items-center gap-2 text-xs text-[#ABA1B0]">
                    <Search className="h-3.5 w-3.5 shrink-0 text-[#F2A8BC]" />
                    <span className="truncate">{t.searchImport.placeholder}</span>
                  </div>
                  <span className="shrink-0 rounded-md bg-[#131018] px-2 py-0.5 font-mono text-[10px] text-[#FAF6F3]">
                    Ctrl+K
                  </span>
                </div>

                <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-1">
                    {t.searchImport.tabs.map((tab) => (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => {
                          setSearchTab(tab.id)
                          setSelectedMatchIdx(0)
                        }}
                        className={`rounded-lg px-2.5 py-1 text-[11px] font-medium transition cursor-pointer ${
                          searchTab === tab.id
                            ? 'bg-[#FAF6F3] text-[#131018] font-semibold'
                            : 'bg-[#1E1926] text-[#ABA1B0] hover:text-white'
                        }`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>
                  <span className="font-mono text-[10px] text-[#E6BC8A]">{t.searchImport.speedBadge}</span>
                </div>

                <div className="mt-3 space-y-1.5">
                  {filteredSearch.slice(0, 3).map((item, idx) => {
                    const active = idx === selectedMatchIdx
                    return (
                      <button
                        key={item.title}
                        type="button"
                        onClick={() => setSelectedMatchIdx(idx)}
                        className={`flex w-full items-center justify-between gap-2 rounded-xl px-3 py-2 text-left transition cursor-pointer ${
                          active ? 'bg-[#8E2747]/40 text-white' : 'bg-white/[0.04] text-[#F5EFF3] hover:bg-white/[0.08]'
                        }`}
                      >
                        <div className="min-w-0">
                          <p className="truncate text-xs font-medium">{item.title}</p>
                          <p className="truncate font-mono text-[10px] text-[#ABA1B0]">
                            {item.artist} · {item.source}
                          </p>
                        </div>
                        <span className="shrink-0 rounded-md bg-[#131018]/80 px-2 py-0.5 font-mono text-[10px] text-[#F2A8BC]">
                          {item.meta}
                        </span>
                      </button>
                    )
                  })}
                </div>
              </div>
            </div>
          </Reveal>

          {/* 3. Discord Rich Presence & Listening Streak Preview (5 cols) */}
          <Reveal delay={50} className="min-w-0 lg:col-span-5">
            <div className="flex h-full min-w-0 flex-col justify-between rounded-3xl bg-deck p-5 sm:p-8">
              <div>
                <h3 className="font-display text-xl font-semibold tracking-[-0.02em] text-ivory sm:text-2xl">
                  {t.discordRpc.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-mist">{t.discordRpc.body}</p>
              </div>

              {/* Realistic Discord Activity Card */}
              <div className="mt-6 rounded-2xl bg-[#111218] p-4 text-[#FAF6F3] shadow-[0_14px_34px_-12px_rgba(22,17,26,0.25)]">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] font-semibold tracking-[0.06em] text-[#ABA1B0]">
                    {t.discordRpc.statusHeader}
                  </span>
                  <span
                    className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold transition-all"
                    style={{
                      backgroundColor: streakTier.bg,
                      color: streakTier.text,
                    }}
                  >
                    <Flame className="h-3 w-3" />
                    {streakTier.days}
                  </span>
                </div>

                <div className="mt-3.5 flex items-center gap-3.5">
                  <div
                    className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl p-0.5 transition-all"
                    style={{ backgroundColor: streakTier.ring }}
                  >
                    <img
                      src="/assets/kleio-icon.png"
                      alt="Kleiyo Discord RPC artwork"
                      className="h-full w-full rounded-[10px] object-cover"
                    />
                    <span className="absolute -right-0.5 -bottom-0.5 h-3.5 w-3.5 rounded-full bg-emerald-400 ring-2 ring-[#111218]" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-[#FAF6F3]">Feather</p>
                    <p className="truncate text-xs text-[#ABA1B0]">
                      {t.discordRpc.activityPrefix} Nujabes
                    </p>
                    <div className="mt-2 flex items-center gap-2">
                      <span className="font-mono text-[10px] text-[#ABA1B0]">01:18</span>
                      <div className="h-1 flex-1 overflow-hidden rounded-full bg-white/10">
                        <div
                          className="h-full w-[45%] rounded-full transition-colors"
                          style={{ backgroundColor: streakTier.ring }}
                        />
                      </div>
                      <span className="font-mono text-[10px] text-[#ABA1B0]">02:55</span>
                    </div>
                  </div>
                </div>

                <div className="mt-4 border-t border-white/[0.08] pt-3">
                  <p className="font-mono text-[10px] text-[#ABA1B0]">{t.discordRpc.streakPickLabel}</p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {STREAK_TIERS.map((tier) => (
                      <button
                        key={tier.id}
                        type="button"
                        onClick={() => setStreakTier(tier)}
                        className={`rounded-lg px-2.5 py-1 font-mono text-[10px] font-medium transition cursor-pointer ${
                          streakTier.id === tier.id
                            ? 'bg-[#FAF6F3] text-[#111218] font-semibold'
                            : 'bg-white/[0.08] text-[#ABA1B0] hover:text-white'
                        }`}
                      >
                        {tier.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* 4. Lossless Local Files & Offline Vault Preview (7 cols) */}
          <Reveal delay={100} className="min-w-0 lg:col-span-7">
            <div className="flex h-full min-w-0 flex-col justify-between rounded-3xl bg-deck p-5 sm:p-8">
              <div>
                <h3 className="font-display text-xl font-semibold tracking-[-0.02em] text-ivory sm:text-2xl">
                  {t.localVault.title}
                </h3>
                <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-mist">
                  {t.localVault.body}
                </p>
              </div>

              <div className="mt-6 rounded-2xl bg-[#131018] p-4 text-[#FAF6F3] shadow-[0_14px_34px_-12px_rgba(22,17,26,0.22)] sm:p-5">
                <div className="space-y-2">
                  {LOCAL_TRACKS.map((track) => (
                    <div
                      key={track.title}
                      className="flex items-center justify-between gap-3 rounded-xl bg-[#1E1926] px-3.5 py-2.5"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#A33556]/30 font-mono text-[10px] font-bold text-[#F2A8BC]">
                          {track.format}
                        </span>
                        <div className="min-w-0">
                          <p className="truncate text-xs font-medium text-[#FAF6F3]">{track.title}</p>
                          <p className="truncate font-mono text-[10px] text-[#ABA1B0]">{track.spec}</p>
                        </div>
                      </div>
                      <div className="flex shrink-0 items-center gap-2">
                        <span className="hidden font-mono text-[10px] text-[#ABA1B0] sm:inline">
                          {track.size}
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] text-emerald-300">
                          <Download className="h-2.5 w-2.5" />
                          {t.localVault.offlineReady}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-white/[0.04] px-3.5 py-2.5">
                  <div className="flex items-center gap-2">
                    <Timer className="h-3.5 w-3.5 text-[#F2A8BC]" />
                    <span className="font-mono text-[11px] text-[#ABA1B0]">{t.localVault.sleepLabel}:</span>
                    <div className="flex gap-1">
                      {(['Off', '15m', '30m', '60m'] as const).map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setSleepTimer(opt)}
                          className={`rounded-md px-2 py-0.5 font-mono text-[10px] transition cursor-pointer ${
                            sleepTimer === opt
                              ? 'bg-[#F2A8BC] text-[#131018] font-semibold'
                              : 'bg-[#1E1926] text-[#ABA1B0] hover:text-white'
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setVolNorm((v) => !v)}
                    aria-pressed={volNorm}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1 font-mono text-[11px] transition cursor-pointer ${
                      volNorm ? 'bg-[#FAF6F3] text-[#131018] font-semibold' : 'bg-[#1E1926] text-[#ABA1B0]'
                    }`}
                  >
                    <Volume2 className="h-3 w-3" />
                    {t.localVault.normLabel}: {volNorm ? 'ON' : 'OFF'}
                  </button>
                </div>
              </div>
            </div>
          </Reveal>

          {/* 5. Native Windows 11 SMTC & Taskbar Preview (7 cols) */}
          <Reveal delay={60} className="min-w-0 lg:col-span-7">
            <div className="flex h-full min-w-0 flex-col justify-between rounded-3xl bg-deck p-5 sm:p-8">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0 max-w-lg">
                  <h3 className="font-display text-xl font-semibold tracking-[-0.02em] text-ivory sm:text-2xl">
                    {t.win11.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-mist">{t.win11.body}</p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-xl bg-[#F8F4F7] px-3.5 py-1.5 font-mono text-xs font-medium text-gold shadow-xs">
                  <HardDrive className="h-3.5 w-3.5" />
                  {t.win11.footprintNote}
                </span>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {/* SMTC Quick Settings Flyout */}
                <div className="rounded-2xl bg-[#16151D] p-4 text-[#FAF6F3] shadow-[0_14px_30px_-12px_rgba(22,17,26,0.22)]">
                  <p className="font-mono text-[10px] text-[#ABA1B0]">{t.win11.quickSettingsLabel}</p>
                  <div className="mt-3 flex items-center gap-3">
                    <img
                      src="/assets/kleio-icon.png"
                      alt=""
                      className="h-11 w-11 rounded-lg bg-[#2B1622] object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-xs font-semibold text-[#FAF6F3]">Feather</p>
                      <p className="truncate text-[11px] text-[#ABA1B0]">Nujabes · Kleiyo</p>
                    </div>
                  </div>
                  <div className="mt-3.5 flex items-center justify-center gap-3 rounded-xl bg-white/[0.06] py-2">
                    <span className="text-[#ABA1B0]" aria-hidden="true">
                      <SkipBack className="h-3.5 w-3.5" />
                    </span>
                    <button
                      type="button"
                      onClick={() => setSmtcPlaying((p) => !p)}
                      aria-label={smtcPlaying ? 'Pause SMTC preview' : 'Play SMTC preview'}
                      className="flex h-7 w-7 items-center justify-center rounded-full bg-[#FAF6F3] text-[#16151D] transition hover:bg-white cursor-pointer"
                    >
                      {smtcPlaying ? (
                        <Pause className="h-3.5 w-3.5" />
                      ) : (
                        <Play className="h-3.5 w-3.5 translate-x-[0.5px]" />
                      )}
                    </button>
                    <span className="text-[#ABA1B0]" aria-hidden="true">
                      <SkipForward className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>

                {/* Taskbar Hover Thumbnail & Progress Bar */}
                <div className="flex flex-col justify-between rounded-2xl bg-[#16151D] p-4 text-[#FAF6F3] shadow-[0_14px_30px_-12px_rgba(22,17,26,0.22)]">
                  <div>
                    <p className="font-mono text-[10px] text-[#ABA1B0]">{t.win11.taskbarLabel}</p>
                    <div className="mt-2.5 rounded-xl bg-[#0D0B12] p-3">
                      <div className="flex items-center gap-2.5">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#A33556]/30 text-[#F2A8BC]">
                          <Disc3 className={`h-4 w-4 ${smtcPlaying ? 'vinyl-spin' : ''}`} />
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-[11px] font-medium text-[#FAF6F3]">Kleiyo Desktop</p>
                          <p className="truncate font-mono text-[10px] text-[#ABA1B0]">
                            Feather · FLAC 24-bit
                          </p>
                        </div>
                      </div>
                      <div className="mt-2.5 h-1 w-full overflow-hidden rounded-full bg-white/10">
                        <div className="h-full w-[68%] rounded-full bg-[#F2A8BC]" />
                      </div>
                    </div>
                  </div>
                  <div className="mt-3 flex items-center justify-between rounded-xl bg-black/50 px-3 py-2">
                    <div className="flex items-center gap-2">
                      <div className="relative overflow-hidden rounded-lg bg-white/[0.1] p-1">
                        <img src="/assets/kleio-icon.png" alt="" className="h-5 w-5 rounded" />
                        <span
                          className={`absolute inset-x-0 bottom-0 h-[2.5px] transition-all ${
                            smtcPlaying ? 'w-[68%] bg-[#F2A8BC]' : 'w-[68%] bg-[#E6BC8A]'
                          }`}
                        />
                      </div>
                      <span className="font-mono text-[10px] text-[#F5EFF3]">
                        {smtcPlaying ? 'Playing · 68%' : 'Paused · 68%'}
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1 font-mono text-[10px] text-emerald-300">
                      <CheckCircle2 className="h-3 w-3" />
                      Tray
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* 6. Synced Lyrics & Exportable Lyric Card Preview (5 cols) */}
          <Reveal delay={110} className="min-w-0 lg:col-span-5">
            <div className="flex h-full min-w-0 flex-col justify-between rounded-3xl bg-deck p-5 sm:p-8">
              <div>
                <h3 className="font-display text-xl font-semibold tracking-[-0.02em] text-ivory sm:text-2xl">
                  {t.lyricCard.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-mist">{t.lyricCard.body}</p>
              </div>

              <div className="mt-6">
                <div
                  className="rounded-2xl p-5 text-[#FAF6F3] shadow-[0_18px_40px_-14px_rgba(22,17,26,0.28)] transition-all duration-300"
                  style={{ background: currentCardStyle.bg }}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <img
                        src="/assets/kleio-icon.png"
                        alt=""
                        className="h-8 w-8 rounded-lg shadow-md"
                      />
                      <div>
                        <p className="text-xs font-semibold text-[#FAF6F3]">Feather</p>
                        <p className="font-mono text-[10px] text-white/65">Nujabes · Modal Soul</p>
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-full bg-black/30 px-2.5 py-0.5 font-mono text-[10px] text-white/90">
                      <ImageDown className="h-3 w-3" />
                      {t.lyricCard.exportBadge}
                    </span>
                  </div>

                  <div className="mt-5 space-y-1.5">
                    <p
                      className="font-display text-base font-semibold leading-snug sm:text-lg"
                      style={{ color: currentCardStyle.quoteColor }}
                    >
                      “Light as a feather when I’m floating through.”
                    </p>
                    <p className="text-xs text-white/75">
                      Reading through the daily news, measuring the rhythm.
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-white/15 pt-3">
                    <span className="font-mono text-[10px]" style={{ color: currentCardStyle.accent }}>
                      Kleiyo Lyric Card · {currentCardStyle.name}
                    </span>
                    <button
                      type="button"
                      onClick={() => setCardStyleIdx((i) => (i + 1) % CARD_STYLES.length)}
                      className="inline-flex items-center gap-1 rounded-lg bg-white/15 px-3 py-1 text-[11px] font-medium text-white transition hover:bg-white/25 cursor-pointer"
                    >
                      <Sparkles className="h-3 w-3" />
                      {t.lyricCard.switchStyleBtn}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
