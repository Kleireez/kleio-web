import {
  Check,
  Languages,
  Mic2,
  Minus,
  Pause,
  Play,
  Plus,
  RotateCcw,
  Sliders,
  Sparkles,
} from 'lucide-react'
import { useState } from 'react'
import type { ContentBundle } from '../data/content'
import { ISLAND_STYLES, IslandWidget, WAVEFORMS, type IslandStyleId, type WaveformId } from './IslandWidget'
import { Reveal } from './Reveal'

interface StudioWorkbenchSectionProps {
  t: ContentBundle['workbench']
}

const DEFAULT_EQ = [2.5, 1.0, -0.5, 2.0, 3.0]
const EQ_LABELS = ['60Hz', '230Hz', '910Hz', '3.6kHz', '14kHz']

export function StudioWorkbenchSection({ t }: StudioWorkbenchSectionProps) {
  const [activeTab, setActiveTab] = useState<'island' | 'dsp' | 'lyrics'>('island')

  const [styleId, setStyleId] = useState<IslandStyleId>('pill')
  const [waveformId, setWaveformId] = useState<WaveformId>('bars')
  const [islandPlaying, setIslandPlaying] = useState(true)

  const [karaokeStage, setKaraokeStage] = useState<1 | 2>(1)
  const [speed, setSpeed] = useState(0.85)
  const [pitchLock, setPitchLock] = useState(false)
  const [reverb, setReverb] = useState(38)
  const [eqBands, setEqBands] = useState<number[]>(DEFAULT_EQ)

  const [lyricTrackIdx, setLyricTrackIdx] = useState(0)
  const [showRomaji, setShowRomaji] = useState(true)
  const [offsetMs, setOffsetMs] = useState(0)

  const currentTrack = t.lyrics.tracks[lyricTrackIdx]

  const updateEq = (index: number, value: number) => {
    setEqBands((prev) => prev.map((v, i) => (i === index ? value : v)))
  }

  return (
    <section id="workbench" className="w-full py-24 md:py-32">
      <div className="w-full px-5 sm:px-10 lg:px-16">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <h2 className="font-display text-3xl font-bold tracking-[-0.03em] text-ivory sm:text-5xl">
                {t.heading}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-mist sm:text-lg">{t.lead}</p>
            </div>

            {/* Light-Mode Segmented Console Tabs */}
            <div
              role="tablist"
              aria-label="Kleiyo interactive studio"
              className="inline-flex flex-wrap gap-1.5 rounded-2xl bg-deck p-1.5"
            >
              {(
                [
                  { id: 'island', label: t.tabs.island, icon: Sparkles },
                  { id: 'dsp', label: t.tabs.dsp, icon: Sliders },
                  { id: 'lyrics', label: t.tabs.lyrics, icon: Languages },
                ] as const
              ).map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  role="tab"
                  type="button"
                  aria-selected={activeTab === id}
                  onClick={() => setActiveTab(id)}
                  className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition cursor-pointer sm:text-sm ${
                    activeTab === id
                      ? 'bg-ivory text-white shadow-xs'
                      : 'text-mist hover:bg-pill hover:text-ivory'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {label}
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Full-Width Interactive Console Stage */}
        <Reveal delay={80} className="mt-10">
          <div className="rounded-3xl bg-deck p-4 sm:p-8 lg:p-10">
            {/* TAB 1: DYNAMIC ISLAND 6x6 LIGHT DESKTOP SIMULATOR */}
            {activeTab === 'island' && (
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
                {/* Light Simulated Windows 11 Desktop Stage (7 cols) */}
                <div className="min-w-0 lg:col-span-7">
                  <div
                    className={`relative flex min-h-[290px] flex-col items-center justify-between overflow-hidden rounded-2xl border border-black/[0.08] bg-white pb-5 shadow-[0_18px_48px_-16px_rgba(22,17,26,0.12)] sm:min-h-[330px] ${
                      styleId === 'top-notch' || styleId === 'mac-notch' ? 'pt-0' : 'pt-6'
                    }`}
                    style={{
                      backgroundImage:
                        'radial-gradient(ellipse 70% 55% at 22% 18%, rgba(125, 33, 64, 0.08) 0%, transparent 65%), radial-gradient(ellipse 65% 55% at 85% 85%, rgba(138, 83, 22, 0.1) 0%, transparent 70%), linear-gradient(180deg, #F7F1F6 0%, #EAE0EC 100%)',
                    }}
                  >
                    {/* Top Group: Bezel + Island + Lyric Pill (always flush to top edge for Top Notch & Mac Notch) */}
                    <div className="flex w-full flex-col items-center">
                      {styleId === 'mac-notch' && (
                        <div aria-hidden="true" className="h-1.5 w-full bg-[#0B0B0D]" />
                      )}

                      <div className="flex w-full flex-col items-center px-4">
                        <IslandWidget
                          styleId={styleId}
                          waveformId={waveformId}
                          playing={islandPlaying}
                          onTogglePlay={() => setIslandPlaying((p) => !p)}
                          theme="dark"
                        />
                        <div className="mt-5 rounded-full border border-black/[0.07] bg-white/85 px-4 py-1.5 shadow-xs backdrop-blur-md">
                          <p className="text-center text-xs font-medium text-ivory">
                            “Light as a feather when I’m floating through”
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="mt-8 w-full px-3 sm:px-5">
                      <div className="flex w-full flex-wrap items-center justify-between gap-2.5 rounded-xl border border-black/[0.06] bg-white/85 px-3.5 py-2.5 shadow-xs backdrop-blur-md sm:px-4">
                        <span className="min-w-0 flex-1 font-mono text-[11px] text-mist">
                          {t.island.desktopCaption}
                        </span>
                        <button
                          type="button"
                          onClick={() => setIslandPlaying((p) => !p)}
                          className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-ivory px-3 py-1 text-xs font-semibold text-white transition hover:bg-berry cursor-pointer"
                        >
                          {islandPlaying ? (
                            <>
                              <Pause className="h-3 w-3" />
                              {t.island.togglePause}
                            </>
                          ) : (
                            <>
                              <Play className="h-3 w-3" />
                              {t.island.togglePlay}
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Light-Mode Controls & Specs (5 cols) */}
                <div className="min-w-0 space-y-6 lg:col-span-5">
                  <div>
                    <p className="font-mono text-xs text-mist">{t.island.styleLabel}</p>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {ISLAND_STYLES.map((st) => (
                        <button
                          key={st.id}
                          type="button"
                          onClick={() => setStyleId(st.id)}
                          aria-pressed={styleId === st.id}
                          className={`rounded-xl px-3.5 py-1.5 text-xs font-medium transition cursor-pointer ${
                            styleId === st.id
                              ? 'bg-berry text-white font-semibold'
                              : 'bg-white text-pearl hover:bg-pill'
                          }`}
                        >
                          {st.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className="font-mono text-xs text-mist">{t.island.waveLabel}</p>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {WAVEFORMS.map((wf) => (
                        <button
                          key={wf.id}
                          type="button"
                          onClick={() => setWaveformId(wf.id)}
                          aria-pressed={waveformId === wf.id}
                          className={`rounded-xl px-3.5 py-1.5 text-xs font-medium transition cursor-pointer ${
                            waveformId === wf.id
                              ? 'bg-ivory text-white font-semibold'
                              : 'bg-white text-pearl hover:bg-pill'
                          }`}
                        >
                          {wf.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <ul className="space-y-2 border-t border-black/[0.06] pt-4 text-sm text-pearl">
                    {t.island.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-berry" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {/* TAB 2: 2-STAGE KARAOKE + SLOWED & REVERB + 5-BAND EQ */}
            {activeTab === 'dsp' && (
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                <div className="min-w-0 space-y-6 lg:col-span-6">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-berry">
                        <Mic2 className="h-3.5 w-3.5" />
                        {t.dsp.karaokeLabel}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setKaraokeStage(1)
                          setSpeed(1.0)
                          setPitchLock(true)
                          setReverb(0)
                          setEqBands([0, 0, 0, 0, 0])
                        }}
                        className="inline-flex items-center gap-1 rounded-lg bg-white px-3 py-1 font-mono text-[11px] text-mist transition hover:text-ivory cursor-pointer"
                      >
                        <RotateCcw className="h-3 w-3" />
                        {t.dsp.resetBtn}
                      </button>
                    </div>

                    <div className="mt-3 grid gap-3 sm:grid-cols-2">
                      {(
                        [
                          { id: 1 as const, label: t.dsp.stage1Label, desc: t.dsp.stage1Desc },
                          { id: 2 as const, label: t.dsp.stage2Label, desc: t.dsp.stage2Desc },
                        ] as const
                      ).map((stage) => (
                        <button
                          key={stage.id}
                          type="button"
                          onClick={() => setKaraokeStage(stage.id)}
                          aria-pressed={karaokeStage === stage.id}
                          className={`rounded-2xl p-4 text-left transition cursor-pointer ${
                            karaokeStage === stage.id
                              ? 'bg-ivory text-white shadow-sm'
                              : 'bg-white text-pearl hover:bg-pill'
                          }`}
                        >
                          <p className="text-xs font-semibold">{stage.label}</p>
                          <p
                            className={`mt-1.5 text-xs leading-relaxed ${
                              karaokeStage === stage.id ? 'text-white/80' : 'text-mist'
                            }`}
                          >
                            {stage.desc}
                          </p>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Speed + Pitch Lock + Reverb */}
                  <div className="space-y-4 rounded-2xl bg-white p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <label htmlFor="kleio-speed-slider" className="text-xs font-semibold text-ivory">
                        {t.dsp.speedLabel}: <span className="font-mono text-berry">{speed.toFixed(2)}x</span>
                      </label>
                      <button
                        type="button"
                        onClick={() => setPitchLock((p) => !p)}
                        aria-pressed={pitchLock}
                        className={`rounded-lg px-3 py-1 font-mono text-[11px] transition cursor-pointer ${
                          pitchLock ? 'bg-ivory text-white font-semibold' : 'bg-deck text-mist'
                        }`}
                      >
                        {t.dsp.pitchLock}: {pitchLock ? 'ON' : 'OFF'}
                      </button>
                    </div>
                    <input
                      id="kleio-speed-slider"
                      type="range"
                      min={0.5}
                      max={2.0}
                      step={0.05}
                      value={speed}
                      onChange={(e) => setSpeed(Number(e.target.value))}
                      className="w-full accent-[#8E2747]"
                    />
                    <div className="flex justify-between font-mono text-[10px] text-mist">
                      <span>0.50x Slowed</span>
                      <span>1.00x Normal</span>
                      <span>2.00x Nightcore</span>
                    </div>

                    <div className="pt-2">
                      <div className="flex items-center justify-between text-xs">
                        <label htmlFor="kleio-reverb-slider" className="font-semibold text-ivory">
                          {t.dsp.reverbLabel}
                        </label>
                        <span className="font-mono text-gold">{reverb}%</span>
                      </div>
                      <input
                        id="kleio-reverb-slider"
                        type="range"
                        min={0}
                        max={100}
                        step={2}
                        value={reverb}
                        onChange={(e) => setReverb(Number(e.target.value))}
                        className="mt-2 w-full accent-[#9A601E]"
                      />
                    </div>
                  </div>
                </div>

                {/* Right: Interactive 5-Band Equalizer (Dark Studio Rack) */}
                <div className="flex min-w-0 flex-col justify-between rounded-2xl bg-[#131018] p-4 text-[#FAF6F3] shadow-[0_18px_45px_-16px_rgba(22,17,26,0.25)] sm:p-6 lg:col-span-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs text-[#FAF6F3]">{t.dsp.eqLabel}</span>
                    <span className="rounded-lg bg-white/[0.08] px-3 py-1 font-mono text-[11px] text-[#F2A8BC]">
                      WebAudio · 32-bit Float
                    </span>
                  </div>

                  <div className="mt-6 grid grid-cols-5 gap-2 sm:gap-5">
                    {eqBands.map((db, i) => {
                      const heightPct = ((db + 12) / 24) * 100
                      return (
                        <div key={EQ_LABELS[i]} className="flex min-w-0 flex-col items-center">
                          <span className="font-mono text-[11px] text-[#FAF6F3]">
                            {db > 0 ? `+${db.toFixed(1)}` : db.toFixed(1)}
                          </span>
                          <div className="relative my-3 flex h-36 w-full max-w-[36px] flex-col justify-end overflow-hidden rounded-full bg-[#241E2E] p-1">
                            <div
                              className="w-full rounded-full bg-gradient-to-t from-[#8E2747] via-[#F2A8BC] to-[#E6BC8A] transition-all duration-150"
                              style={{ height: `${heightPct}%` }}
                            />
                          </div>
                          <input
                            type="range"
                            min={-12}
                            max={12}
                            step={0.5}
                            value={db}
                            aria-label={`${EQ_LABELS[i]} band`}
                            onChange={(e) => updateEq(i, Number(e.target.value))}
                            className="w-full accent-[#F2A8BC]"
                          />
                          <span className="mt-2 font-mono text-[10px] text-[#ABA1B0]">{EQ_LABELS[i]}</span>
                        </div>
                      )
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* TAB 3: EASY LYRICS & SYNC STUDIO */}
            {activeTab === 'lyrics' && (
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
                <div className="min-w-0 space-y-5 lg:col-span-5">
                  <div className="flex flex-wrap gap-2">
                    {t.lyrics.tracks.map((track, idx) => (
                      <button
                        key={track.id}
                        type="button"
                        onClick={() => setLyricTrackIdx(idx)}
                        className={`rounded-xl px-4 py-2 text-xs font-semibold transition cursor-pointer ${
                          lyricTrackIdx === idx
                            ? 'bg-ivory text-white'
                            : 'bg-white text-pearl hover:bg-pill'
                        }`}
                      >
                        {track.langTag} · {track.title}
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => setShowRomaji((v) => !v)}
                    aria-pressed={showRomaji}
                    className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition cursor-pointer ${
                      showRomaji
                        ? 'bg-berry text-white'
                        : 'bg-white text-pearl hover:bg-pill'
                    }`}
                  >
                    <Languages className="h-4 w-4" />
                    {showRomaji ? t.lyrics.romajiToggleOn : t.lyrics.romajiToggleOff}
                  </button>

                  <div className="rounded-2xl bg-white p-4">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs text-mist">{t.lyrics.offsetLabel}</span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setOffsetMs((v) => v - 100)}
                          aria-label="Decrease offset"
                          className="flex h-7 w-7 items-center justify-center rounded-lg bg-deck text-ivory hover:bg-pill cursor-pointer"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="min-w-[68px] text-center font-mono text-xs font-semibold text-berry">
                          {offsetMs >= 0 ? `+${(offsetMs / 1000).toFixed(2)}s` : `${(offsetMs / 1000).toFixed(2)}s`}
                        </span>
                        <button
                          type="button"
                          onClick={() => setOffsetMs((v) => v + 100)}
                          aria-label="Increase offset"
                          className="flex h-7 w-7 items-center justify-center rounded-lg bg-deck text-ivory hover:bg-pill cursor-pointer"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                    <p className="mt-2.5 font-mono text-[11px] text-mist">{t.lyrics.importNote}</p>
                  </div>
                </div>

                {/* Live Synced Lyrics Dark Stage (7 cols) */}
                <div className="min-w-0 rounded-2xl bg-[#131018] p-5 text-[#FAF6F3] shadow-[0_18px_45px_-16px_rgba(22,17,26,0.25)] sm:p-8 lg:col-span-7">
                  <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
                    <div>
                      <p className="font-display text-base font-semibold text-[#FAF6F3]">
                        {currentTrack.title}
                      </p>
                      <p className="font-mono text-xs text-[#ABA1B0]">{currentTrack.artist}</p>
                    </div>
                    <span className="rounded-lg bg-white/[0.08] px-3 py-1 font-mono text-[11px] text-[#F2A8BC]">
                      {currentTrack.langTag}
                    </span>
                  </div>

                  <div className="mt-5 space-y-4">
                    {currentTrack.lines.map((line) => (
                      <div
                        key={line.orig}
                        className={`rounded-2xl px-4 py-3 transition-all ${
                          line.active
                            ? 'bg-[#8E2747]/35 shadow-[inset_0_1px_0_rgba(242,168,188,0.25)]'
                            : 'opacity-55'
                        }`}
                      >
                        <p
                          className={`font-display font-semibold ${
                            line.active ? 'text-lg text-[#FAF6F3] sm:text-xl' : 'text-sm text-[#F5EFF3]/80'
                          }`}
                        >
                          {line.orig}
                        </p>
                        {showRomaji && (
                          <p
                            className={`mt-1 font-mono ${
                              line.active ? 'text-xs text-[#F2A8BC] sm:text-sm' : 'text-[11px] text-[#ABA1B0]'
                            }`}
                          >
                            {line.romaji}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
