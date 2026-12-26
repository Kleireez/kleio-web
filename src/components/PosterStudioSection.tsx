import {
  Check,
  ChevronLeft,
  ChevronRight,
  ImageDown,
  LayoutGrid,
  Quote,
} from 'lucide-react'
import { useState } from 'react'
import type { ContentBundle } from '../data/content'
import { Reveal } from './Reveal'

interface PosterStudioSectionProps {
  t: ContentBundle['posters']
}

export function PosterStudioSection({ t }: PosterStudioSectionProps) {
  const [category, setCategory] = useState<'recap' | 'lyric'>('recap')
  const [activeIndex, setActiveIndex] = useState(0)

  const items = category === 'recap' ? t.recapItems : t.lyricItems
  const highlights = category === 'recap' ? t.recapHighlights : t.lyricHighlights
  const safeIdx = activeIndex % items.length
  const current = items[safeIdx]
  const nextPreview = items[(safeIdx + 1) % items.length]

  const switchCategory = (next: 'recap' | 'lyric') => {
    setCategory(next)
    setActiveIndex(0)
  }

  const stepPrev = () => setActiveIndex((i) => (i - 1 + items.length) % items.length)
  const stepNext = () => setActiveIndex((i) => (i + 1) % items.length)

  return (
    <section id="posters" className="w-full py-24 md:py-32">
      <div className="w-full px-5 sm:px-10 lg:px-16">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <h2 className="font-display text-3xl font-bold tracking-[-0.03em] text-ivory sm:text-5xl">
                {t.heading}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-mist sm:text-lg">{t.lead}</p>
            </div>

            {/* Mode Switcher: Poster Recap (2) | Kartu Lirik (7) */}
            <div
              role="tablist"
              aria-label="Poster and Lyric Card modes"
              className="inline-flex self-start gap-1.5 rounded-2xl bg-deck p-1.5 lg:self-auto"
            >
              <button
                type="button"
                role="tab"
                aria-selected={category === 'recap'}
                onClick={() => switchCategory('recap')}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition cursor-pointer sm:text-sm ${
                  category === 'recap'
                    ? 'bg-ivory text-white shadow-xs'
                    : 'text-mist hover:bg-pill hover:text-ivory'
                }`}
              >
                <LayoutGrid className="h-4 w-4" />
                <span>{t.recapTab}</span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={category === 'lyric'}
                onClick={() => switchCategory('lyric')}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition cursor-pointer sm:text-sm ${
                  category === 'lyric'
                    ? 'bg-ivory text-white shadow-xs'
                    : 'text-mist hover:bg-pill hover:text-ivory'
                }`}
              >
                <Quote className="h-4 w-4" />
                <span>{t.lyricTab}</span>
              </button>
            </div>
          </div>
        </Reveal>

        {/* Interactive Tactile Poster Exhibition Deck */}
        <Reveal delay={80} className="mt-10">
          <div className="rounded-3xl bg-deck p-5 sm:p-8 lg:p-10">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
              {/* Left (5 cols): Featured Large Poster Stage with Subtle Stacked Backing Card */}
              <div className="flex min-w-0 flex-col items-center overflow-hidden lg:col-span-5">
                <div className="relative mx-auto w-full max-w-[390px] px-2 pt-2 pb-3 sm:px-0">
                  {/* Subtle rotated next-card silhouette behind main poster */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-4 top-5 bottom-1 rotate-[3.5deg] overflow-hidden rounded-[22px] opacity-40 shadow-lg transition-all duration-300"
                  >
                    <img
                      src={nextPreview.src}
                      alt=""
                      className="h-full w-full object-cover"
                    />
                  </div>

                  {/* Active Main Exported Poster */}
                  <div className="relative overflow-hidden rounded-[22px] bg-[#16111B] shadow-[0_28px_65px_-16px_rgba(27,19,30,0.42),0_0_0_1px_rgba(27,19,30,0.08)]">
                    <img
                      src={current.src}
                      alt={`Kleiyo ${current.name}`}
                      className="block aspect-[4/5] w-full object-cover transition-opacity duration-300"
                    />
                  </div>
                </div>

                {/* Prev / Next + Active Counter */}
                <div className="mt-4 flex w-full max-w-[390px] items-center justify-between gap-3 rounded-2xl bg-[#F8F4F7] px-4 py-2.5 shadow-xs">
                  <div className="min-w-0">
                    <p className="truncate font-display text-sm font-semibold text-ivory">
                      {current.name}
                    </p>
                    <p className="font-mono text-[11px] text-mist">
                      {safeIdx + 1} / {items.length} · {t.exportBadge}
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-1.5">
                    <button
                      type="button"
                      onClick={stepPrev}
                      aria-label="Previous poster style"
                      className="flex h-8 w-8 items-center justify-center rounded-lg bg-deck text-ivory transition hover:bg-pill cursor-pointer"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={stepNext}
                      aria-label="Next poster style"
                      className="flex h-8 w-8 items-center justify-center rounded-lg bg-ivory text-white transition hover:bg-berry cursor-pointer"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Right (7 cols): Interactive Real Thumbnail Picker + Style Description + Highlights */}
              <div className="flex min-w-0 flex-col justify-between space-y-6 lg:col-span-7">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#F8F4F7] px-3 py-1 font-mono text-xs font-medium text-berry">
                      <ImageDown className="h-3.5 w-3.5" />
                      {t.exportBadge}
                    </span>
                    <span className="font-mono text-xs text-mist">{t.pickStyleHint}</span>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-pearl sm:text-base">
                    <strong className="font-semibold text-ivory">{current.name}:</strong>{' '}
                    {current.desc}
                  </p>
                </div>

                {/* Clickable Real Poster Thumbnail Grid */}
                <div
                  className={`grid gap-3 ${
                    category === 'recap'
                      ? 'grid-cols-2 max-w-md'
                      : 'grid-cols-3 sm:grid-cols-4'
                  }`}
                >
                  {items.map((item, idx) => {
                    const active = idx === safeIdx
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        aria-pressed={active}
                        className={`group overflow-hidden rounded-2xl bg-[#F8F4F7] p-1.5 text-left transition cursor-pointer ${
                          active
                            ? 'ring-2 ring-berry shadow-[0_12px_26px_-8px_rgba(125,33,64,0.28)]'
                            : 'opacity-85 hover:opacity-100 hover:bg-white'
                        }`}
                      >
                        <div className="overflow-hidden rounded-xl bg-[#16111B]">
                          <img
                            src={item.src}
                            alt={item.name}
                            loading="lazy"
                            className="block aspect-[4/5] w-full object-cover transition duration-300 group-hover:scale-[1.03]"
                          />
                        </div>
                        <p
                          className={`mt-1.5 truncate px-1 text-center font-mono text-[10px] font-medium ${
                            active ? 'text-berry font-semibold' : 'text-mist'
                          }`}
                        >
                          {item.name}
                        </p>
                      </button>
                    )
                  })}
                </div>

                {/* Feature Highlights */}
                <ul className="space-y-2.5 border-t border-black/[0.06] pt-5 text-sm text-pearl">
                  {highlights.map((line) => (
                    <li key={line} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-berry" />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
