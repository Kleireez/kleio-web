import {
  ArrowLeftRight,
  Info,
  Mic2,
  Monitor,
  Pause,
  Play,
  Search,
  Sparkles,
  X,
} from 'lucide-react'
import { useEffect, useState } from 'react'
import type { Locale } from '../data/content'
import { IslandWidget } from './IslandWidget'

interface HeroAppPreviewProps {
  locale: Locale
}

interface TrackItem {
  title: string
  artist: string
  durationSec: number
  source: string
}

const APP_TRACKS: TrackItem[] = [
  { title: 'Monokrom', artist: 'Tulus', durationSec: 214, source: 'Now in Rotation' },
  { title: 'Semenjana', artist: 'Soegi Bornean', durationSec: 245, source: 'Heavy Rotation #3' },
  { title: 'Asmalibrasi', artist: 'Soegi Bornean', durationSec: 254, source: 'Heavy Rotation #4' },
  { title: 'Kala', artist: 'Soegi Bornean', durationSec: 230, source: 'Heavy Rotation #5' },
  { title: 'Fall In Love Alone', artist: 'Stacey Ryan', durationSec: 205, source: 'Heavy Rotation #2' },
]

function formatTime(sec: number) {
  const m = Math.floor(sec / 60)
  const s = sec % 60
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}

export function HeroAppPreview({ locale }: HeroAppPreviewProps) {
  const isId = locale === 'id'
  const [viewMode, setViewMode] = useState<'home' | 'ambient'>('home')
  const [activeTrackIdx, setActiveTrackIdx] = useState(0)
  const [playing, setPlaying] = useState(true)
  const [elapsedSec, setElapsedSec] = useState(20)
  const [showIsland, setShowIsland] = useState(true)
  const [karaokeOn, setKaraokeOn] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [activeHotspot, setActiveHotspot] = useState<string | null>(null)

  const currentTrack = APP_TRACKS[activeTrackIdx]
  const isHome = viewMode === 'home'

  useEffect(() => {
    if (!playing) return
    const timer = window.setInterval(() => {
      setElapsedSec((prev) => (prev + 1 >= currentTrack.durationSec ? 0 : prev + 1))
    }, 1000)
    return () => window.clearInterval(timer)
  }, [playing, currentTrack.durationSec])

  const filteredTracks = APP_TRACKS.filter((item) => {
    const q = searchQuery.trim().toLowerCase()
    if (!q) return true
    return item.title.toLowerCase().includes(q) || item.artist.toLowerCase().includes(q)
  })

  const hotspots = isHome
    ? [
        {
          id: 'search',
          label: 'Ctrl+K FTS5',
          detail: isId
            ? 'Cari ribuan lagu lokal, YouTube, & playlist Spotify dalam hitungan milidetik.'
            : 'Search local FLAC, YouTube, and imported Spotify playlists in milliseconds.',
          top: '6.5%',
          left: '48%',
          onTrigger: () => setSearchOpen(true),
        },
        {
          id: 'streak',
          label: isId ? 'Streak 7 Hari' : '7-Day Streak',
          detail: isId
            ? 'Pantau kebiasaan dengar harian lengkap dengan nyawa bulanan & lencana Discord.'
            : 'Track daily listening habits with monthly streak lives & Discord milestone badges.',
          top: '6.5%',
          left: '74%',
          onTrigger: () => setActiveHotspot((prev) => (prev === 'streak' ? null : 'streak')),
        },
        {
          id: 'karaoke',
          label: '2-Stage Karaoke',
          detail: isId
            ? 'Potong vokal instan atau muat instrumental otomatis sambil lirik berjalan.'
            : 'Instant vocal cut or automatic instrumental switching with synced lyrics.',
          top: '28%',
          left: '36.5%',
          onTrigger: () => setKaraokeOn((v) => !v),
        },
      ]
    : [
        {
          id: 'ambient-wave',
          label: isId ? 'Ambient Mode' : 'Ambient Mode',
          detail: isId
            ? 'Tampilan layar penuh tenang dengan jam, sampul album, dan waveform live.'
            : 'Calm fullscreen listening stage with live clock, cover art, and real-time waveform.',
          top: '56%',
          left: '56%',
          onTrigger: () => setActiveHotspot((prev) => (prev === 'ambient-wave' ? null : 'ambient-wave')),
        },
        {
          id: 'exit-ambient',
          label: 'Exit Ambient (Esc)',
          detail: isId
            ? 'Klik untuk kembali ke tampilan Home & perpustakaan Kleiyo.'
            : 'Click to switch back to Kleiyo Home & Library view.',
          top: '6.5%',
          left: '93%',
          onTrigger: () => setViewMode('home'),
        },
      ]

  const currentHotspotInfo = hotspots.find((h) => h.id === activeHotspot)
  const mainSrc = isHome ? '/assets/kleio-home.jpg' : '/assets/kleio-ambient.jpg'
  const secondarySrc = isHome ? '/assets/kleio-ambient.jpg' : '/assets/kleio-home.jpg'

  return (
    <div className="relative w-full">
      {/* Live Black Dynamic Island Above the Dual-View Showcase */}
      <div className="mb-3 flex min-h-[48px] flex-wrap items-center justify-between gap-2.5">
        <div className="min-w-0 flex-1">
          {showIsland ? (
            <IslandWidget
              styleId="pill"
              waveformId={isHome ? 'bars' : 'mirrored'}
              playing={playing}
              onTogglePlay={() => setPlaying((p) => !p)}
              title={currentTrack.title}
              subtitle={`${currentTrack.artist} · ${formatTime(elapsedSec)} / ${formatTime(currentTrack.durationSec)}`}
              theme="dark"
              compact
            />
          ) : (
            <div className="inline-flex items-center gap-2 rounded-xl bg-deck px-3.5 py-2 font-mono text-[11px] text-mist">
              <Sparkles className="h-3.5 w-3.5 text-berry" />
              <span>
                {isId
                  ? 'Dynamic Island disembunyikan — klik tombol di bawah untuk tampilkan'
                  : 'Dynamic Island hidden — click below to reveal'}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Main Showcase Stage: Primary View + Overlapping Interactive Second View */}
      <div className="relative pb-6 sm:pb-8">
        <div className="relative overflow-hidden rounded-2xl bg-[#110D14] shadow-[0_28px_70px_-18px_rgba(27,19,30,0.32),0_0_0_1px_rgba(27,19,30,0.1)]">
          <img
            src={mainSrc}
            alt={
              isHome
                ? 'Kleiyo desktop Home view showing Monokrom Now in Rotation, Heavy Rotation, Collections, Dynamic Island, and synced lyrics'
                : 'Kleiyo Ambient Mode fullscreen view showing live clock, Monokrom album cover, mirrored waveform, and playback controls'
            }
            className="block w-full select-none object-cover transition-opacity duration-300"
          />

          {/* Direct Clickable Hit-Targets Aligned to Real Screenshot Controls */}
          {isHome ? (
            <>
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                aria-label="Open Ctrl+K Search preview"
                title="Ctrl+K Search"
                className="absolute top-[3.5%] left-[36.5%] h-[5.5%] w-[23%] rounded-full border border-transparent transition hover:border-[#F2A8BC]/70 hover:bg-[#F2A8BC]/12 cursor-pointer"
              />
              <button
                type="button"
                onClick={() => setShowIsland((v) => !v)}
                aria-label="Toggle Dynamic Island preview"
                title="Toggle Dynamic Island"
                className="absolute top-[3.5%] left-[76%] h-[5.5%] w-[9.5%] rounded-full border border-transparent transition hover:border-[#F2A8BC]/70 hover:bg-[#F2A8BC]/12 cursor-pointer"
              />
              <button
                type="button"
                onClick={() => setPlaying((p) => !p)}
                aria-label="Toggle playback on hero banner"
                title={playing ? 'Pause' : 'Play'}
                className="absolute top-[25%] left-[18.8%] h-[6%] w-[6.5%] rounded-full border border-transparent transition hover:border-[#F2A8BC]/80 hover:bg-[#F2A8BC]/15 cursor-pointer"
              />
              <button
                type="button"
                onClick={() => setKaraokeOn((v) => !v)}
                aria-label="Toggle Karaoke mode"
                title="Toggle Karaoke"
                className="absolute top-[25%] left-[32.5%] h-[6%] w-[6.8%] rounded-full border border-transparent transition hover:border-[#F2A8BC]/80 hover:bg-[#F2A8BC]/15 cursor-pointer"
              />
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={() => setViewMode('home')}
                aria-label="Exit Ambient Mode to Home View"
                title="Exit Ambient Mode"
                className="absolute top-[3%] right-[2%] h-[6%] w-[11%] rounded-full border border-transparent transition hover:border-[#F2A8BC]/80 hover:bg-[#F2A8BC]/15 cursor-pointer"
              />
              <button
                type="button"
                onClick={() => setPlaying((p) => !p)}
                aria-label="Toggle Ambient playback"
                title={playing ? 'Pause' : 'Play'}
                className="absolute bottom-[4%] left-[47.5%] h-[8%] w-[5%] rounded-full border border-transparent transition hover:border-[#F2A8BC]/80 hover:bg-[#F2A8BC]/15 cursor-pointer"
              />
            </>
          )}

          {/* Subtle Interactive Hotspot Pins */}
          {!searchOpen &&
            hotspots.map((spot) => {
              const isSelected = activeHotspot === spot.id
              return (
                <button
                  key={spot.id}
                  type="button"
                  onClick={() => {
                    setActiveHotspot(isSelected ? null : spot.id)
                    spot.onTrigger()
                  }}
                  aria-label={spot.label}
                  style={{ top: spot.top, left: spot.left }}
                  className="group absolute z-10 hidden -translate-x-1/2 -translate-y-1/2 items-center justify-center sm:flex cursor-pointer"
                >
                  <span className="absolute h-5 w-5 animate-ping rounded-full bg-[#F2A8BC]/55 opacity-70" />
                  <span
                    className={`relative h-2.5 w-2.5 rounded-full ring-2 ring-[#110D14] transition ${
                      isSelected ? 'scale-125 bg-white' : 'bg-[#F2A8BC] group-hover:scale-125'
                    }`}
                  />
                </button>
              )
            })}

          {/* Active Karaoke Live HUD Pill */}
          {karaokeOn && !searchOpen && (
            <div className="absolute bottom-14 left-3 z-20 flex items-center gap-2 rounded-xl bg-[#18111D]/95 px-3.5 py-2 shadow-[0_14px_34px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(242,168,188,0.3)] backdrop-blur-md">
              <Mic2 className="h-3.5 w-3.5 text-[#F2A8BC]" />
              <div>
                <p className="font-mono text-[10px] font-semibold text-[#FAF6F3]">
                  2-Stage Karaoke · {isId ? 'Vokal Dipotong' : 'Vocal Cut Active'}
                </p>
                <p className="font-mono text-[9px] text-[#ABA1B0]">
                  {currentTrack.title} · L-R DSP Live
                </p>
              </div>
              <button
                type="button"
                onClick={() => setKaraokeOn(false)}
                aria-label="Close Karaoke HUD"
                className="ml-1 text-[#ABA1B0] hover:text-white cursor-pointer"
              >
                <X className="h-3 w-3" />
              </button>
            </div>
          )}

          {/* Active Hotspot Info Callout */}
          {currentHotspotInfo && !searchOpen && (
            <div className="absolute top-12 left-3 z-20 max-w-xs rounded-xl bg-[#16121D]/95 p-3 shadow-[0_16px_40px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.1)] backdrop-blur-md">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[#F2A8BC]">
                  <Info className="h-3 w-3" />
                  {currentHotspotInfo.label}
                </span>
                <button
                  type="button"
                  onClick={() => setActiveHotspot(null)}
                  aria-label="Close tooltip"
                  className="text-[#ABA1B0] hover:text-white cursor-pointer"
                >
                  <X className="h-3 w-3" />
                </button>
              </div>
              <p className="mt-1 text-xs leading-relaxed text-[#F5EFF3]">{currentHotspotInfo.detail}</p>
            </div>
          )}

          {/* Interactive Ctrl+K Quick Search Overlay Inside Screenshot */}
          {searchOpen && (
            <div className="absolute inset-0 z-30 flex items-start justify-center bg-black/60 p-4 pt-8 backdrop-blur-sm sm:pt-12">
              <div className="w-full max-w-md overflow-hidden rounded-2xl bg-[#15111B] shadow-[0_28px_70px_rgba(0,0,0,0.9),inset_0_1px_0_rgba(255,255,255,0.12)]">
                <div className="flex items-center gap-2.5 border-b border-white/[0.08] px-4 py-3">
                  <Search className="h-4 w-4 text-[#F2A8BC]" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={
                      isId ? 'Ketik lagu (cth: Monokrom, Semenjana)...' : 'Type a track (e.g. Monokrom, Kala)...'
                    }
                    autoFocus
                    className="w-full bg-transparent text-xs text-[#FAF6F3] placeholder:text-[#ABA1B0] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setSearchOpen(false)}
                    aria-label="Close search"
                    className="rounded-md bg-white/[0.08] p-1 text-[#ABA1B0] hover:text-white cursor-pointer"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
                <div className="max-h-52 space-y-1 overflow-y-auto p-2">
                  {filteredTracks.map((track) => {
                    const realIdx = APP_TRACKS.findIndex((t) => t.title === track.title)
                    const selected = realIdx === activeTrackIdx
                    return (
                      <button
                        key={track.title}
                        type="button"
                        onClick={() => {
                          setActiveTrackIdx(realIdx)
                          setElapsedSec(0)
                          setPlaying(true)
                          setSearchOpen(false)
                        }}
                        className={`flex w-full items-center justify-between gap-2 rounded-xl px-3 py-2 text-left transition cursor-pointer ${
                          selected ? 'bg-[#7D2140]/45 text-white' : 'text-[#F5EFF3] hover:bg-white/[0.06]'
                        }`}
                      >
                        <div className="min-w-0">
                          <p className="truncate text-xs font-medium">{track.title}</p>
                          <p className="truncate font-mono text-[10px] text-[#ABA1B0]">
                            {track.artist} · {track.source}
                          </p>
                        </div>
                        <span className="shrink-0 font-mono text-[10px] text-[#F2A8BC]">
                          {formatTime(track.durationSec)}
                        </span>
                      </button>
                    )
                  })}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Interactive Floating Second Screenshot Card (Click to Swap Home <-> Ambient Mode!) */}
        <button
          type="button"
          onClick={() => {
            setViewMode((m) => (m === 'home' ? 'ambient' : 'home'))
            setActiveHotspot(null)
            setSearchOpen(false)
          }}
          aria-label={isHome ? 'Switch to Ambient Mode screenshot' : 'Switch to Home View screenshot'}
          className="group relative mt-3 block w-full overflow-hidden rounded-xl bg-[#110D14] text-left shadow-[0_18px_42px_-10px_rgba(27,19,30,0.45),0_0_0_2px_rgba(239,232,238,0.95)] transition hover:-translate-y-1 sm:absolute sm:right-3 sm:bottom-0 sm:mt-0 sm:w-[40%] cursor-pointer"
        >
          <img
            src={secondarySrc}
            alt={isHome ? 'Kleiyo Ambient Mode preview' : 'Kleiyo Home View preview'}
            className="block aspect-video w-full object-cover transition duration-300 group-hover:scale-[1.03]"
          />
          <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/85 via-black/45 to-transparent px-3 py-2">
            <span className="font-mono text-[10px] font-semibold text-white">
              {isHome ? 'Ambient Mode' : 'Home View'}
            </span>
            <span className="inline-flex items-center gap-1 rounded-md bg-white/15 px-2 py-0.5 font-mono text-[9px] text-white backdrop-blur-sm">
              <ArrowLeftRight className="h-2.5 w-2.5" />
              {isId ? 'Tukar' : 'Swap'}
            </span>
          </div>
        </button>
      </div>

      {/* Interactive Preview Control Strip Underneath Both Screenshots */}
      <div className="mt-1 flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-deck px-3.5 py-2.5">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            className="inline-flex items-center gap-1.5 rounded-lg bg-ivory px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-berry cursor-pointer"
          >
            {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            <span>{playing ? (isId ? 'Jeda' : 'Pause') : isId ? 'Putar' : 'Play'}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setViewMode((m) => (m === 'home' ? 'ambient' : 'home'))
              setActiveHotspot(null)
              setSearchOpen(false)
            }}
            className="inline-flex items-center gap-1.5 rounded-lg bg-berry/15 px-3 py-1.5 text-xs font-semibold text-berry transition hover:bg-berry/25 cursor-pointer"
          >
            <Monitor className="h-3.5 w-3.5" />
            <span>{isHome ? 'Home -> Ambient' : 'Ambient -> Home'}</span>
          </button>

          <button
            type="button"
            onClick={() => setShowIsland((v) => !v)}
            aria-pressed={showIsland}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition cursor-pointer ${
              showIsland ? 'bg-[#F8F4F7] text-ivory font-semibold' : 'bg-pill text-mist hover:text-ivory'
            }`}
          >
            <Sparkles className="h-3.5 w-3.5 text-berry" />
            <span>Island</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setViewMode('home')
              setSearchOpen((v) => !v)
            }}
            aria-pressed={searchOpen}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition cursor-pointer ${
              searchOpen ? 'bg-berry/15 text-berry font-semibold' : 'bg-pill text-mist hover:text-ivory'
            }`}
          >
            <Search className="h-3.5 w-3.5" />
            <span>Ctrl+K</span>
          </button>

          <button
            type="button"
            onClick={() => setKaraokeOn((v) => !v)}
            aria-pressed={karaokeOn}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition cursor-pointer ${
              karaokeOn ? 'bg-berry/15 text-berry font-semibold' : 'bg-pill text-mist hover:text-ivory'
            }`}
          >
            <Mic2 className="h-3.5 w-3.5" />
            <span>Karaoke</span>
          </button>
        </div>
      </div>
    </div>
  )
}
