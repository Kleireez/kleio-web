import { Pause, Play, SkipBack, SkipForward } from 'lucide-react'
import { useId } from 'react'

export type IslandStyleId =
  | 'pill'
  | 'top-notch'
  | 'mac-notch'
  | 'glass-card'
  | 'vinyl-bar'
  | 'neon-aura'

export type WaveformId = 'bars' | 'mirrored' | 'wave' | 'dots' | 'ribbon' | 'silk'

export const ISLAND_STYLES: { id: IslandStyleId; label: string }[] = [
  { id: 'pill', label: 'Pill' },
  { id: 'top-notch', label: 'Top Notch' },
  { id: 'mac-notch', label: 'Mac Notch' },
  { id: 'glass-card', label: 'Glass Card' },
  { id: 'vinyl-bar', label: 'Vinyl Bar' },
  { id: 'neon-aura', label: 'Neon Aura' },
]

export const WAVEFORMS: { id: WaveformId; label: string }[] = [
  { id: 'bars', label: 'Bars' },
  { id: 'mirrored', label: 'Mirrored' },
  { id: 'wave', label: 'Wave' },
  { id: 'dots', label: 'Dots' },
  { id: 'ribbon', label: 'Ribbon' },
  { id: 'silk', label: 'Silk' },
]

interface IslandWidgetProps {
  styleId: IslandStyleId
  waveformId: WaveformId
  playing: boolean
  onTogglePlay?: () => void
  compact?: boolean
  title?: string
  subtitle?: string
  theme?: 'dark' | 'light'
}

// Mirrors Kleio's PREVIEW_BINS & COMPACT_INDICES (12 center-weighted bars)
const LEVELS = [0.28, 0.48, 0.72, 0.56, 0.92, 0.8, 1.0, 0.82, 0.64, 0.88, 0.52, 0.34]

function buildSmoothPath(points: Array<[number, number]>): string {
  if (points.length === 0) return ''
  if (points.length === 1) return `M ${points[0][0]} ${points[0][1]}`
  let d = `M ${points[0][0].toFixed(1)} ${points[0][1].toFixed(1)}`
  for (let i = 0; i < points.length - 1; i += 1) {
    const [x0, y0] = points[i]
    const [x1, y1] = points[i + 1]
    const mx = ((x0 + x1) / 2).toFixed(1)
    const my = ((y0 + y1) / 2).toFixed(1)
    d += ` Q ${x0.toFixed(1)} ${y0.toFixed(1)} ${mx} ${my}`
  }
  const last = points[points.length - 1]
  d += ` L ${last[0].toFixed(1)} ${last[1].toFixed(1)}`
  return d
}

function WaveformGraphic({
  waveformId,
  playing,
  accent,
  primary,
}: {
  waveformId: WaveformId
  playing: boolean
  accent: string
  primary: string
}) {
  const uid = useId().replace(/:/g, '')

  // 1. SILK — 3-layer multicolored harmonic curves (exact match to Kleio AudioWaveform.tsx)
  if (waveformId === 'silk') {
    const w = 92
    const h = 22
    const midY = h / 2
    const count = LEVELS.length
    const stepX = w / (count - 1)
    const buildLayer = (phaseShift: number, ampScale: number, invert: number) => {
      const pts: Array<[number, number]> = LEVELS.map((lvl, i) => {
        const u = i / (count - 1)
        const env = Math.pow(Math.sin(u * Math.PI), 1.85)
        const harmonic = Math.sin(u * Math.PI * (2.6 + phaseShift) + phaseShift * 1.9)
        const amp = (0.28 + lvl * 0.72) * (h * ampScale) * env * harmonic * invert
        return [i * stepX, midY + amp]
      })
      const stroke = buildSmoothPath(pts)
      const fill = `${stroke} L ${w} ${midY} L 0 ${midY} Z`
      return { stroke, fill }
    }
    const l1 = buildLayer(0, 0.44, 1)
    const l2 = buildLayer(0.95, 0.34, -1)
    const l3 = buildLayer(1.8, 0.25, 1)
    const g1 = `kleio-silk-1-${uid}`
    const g2 = `kleio-silk-2-${uid}`
    const g3 = `kleio-silk-3-${uid}`

    return (
      <div className="flex h-5 w-[92px] shrink-0 items-center justify-center" aria-hidden="true">
        <svg viewBox={`0 0 ${w} ${h}`} className="h-full w-full overflow-visible">
          <defs>
            <linearGradient id={g1} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#38BDF8" stopOpacity="0" />
              <stop offset="28%" stopColor="#38BDF8" stopOpacity="0.95" />
              <stop offset="72%" stopColor="#818CF8" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#818CF8" stopOpacity="0" />
            </linearGradient>
            <linearGradient id={g2} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#C084FC" stopOpacity="0" />
              <stop offset="30%" stopColor="#C084FC" stopOpacity="0.85" />
              <stop offset="70%" stopColor="#F472B6" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#F472B6" stopOpacity="0" />
            </linearGradient>
            <linearGradient id={g3} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#34D399" stopOpacity="0" />
              <stop offset="32%" stopColor="#34D399" stopOpacity="0.75" />
              <stop offset="68%" stopColor={accent} stopOpacity="0.85" />
              <stop offset="100%" stopColor={accent} stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d={l3.fill} fill={`url(#${g3})`} fillOpacity={playing ? 0.2 : 0.08} />
          <path d={l2.fill} fill={`url(#${g2})`} fillOpacity={playing ? 0.22 : 0.08} />
          <path d={l1.fill} fill={`url(#${g1})`} fillOpacity={playing ? 0.26 : 0.1} />
          <path
            d={l3.stroke}
            fill="none"
            stroke={`url(#${g3})`}
            strokeOpacity={playing ? 0.85 : 0.4}
            strokeWidth="1.3"
            strokeLinecap="round"
            className={playing ? 'animate-pulse' : ''}
          />
          <path
            d={l2.stroke}
            fill="none"
            stroke={`url(#${g2})`}
            strokeOpacity={playing ? 0.9 : 0.45}
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d={l1.stroke}
            fill="none"
            stroke={`url(#${g1})`}
            strokeOpacity={playing ? 0.98 : 0.55}
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      </div>
    )
  }

  // 2. WAVE & RIBBON — exact dual quadratic Bezier paths from Kleio AudioWaveform.tsx
  if (waveformId === 'wave' || waveformId === 'ribbon') {
    const w = 92
    const h = 22
    const midY = h / 2
    const stepX = w / (LEVELS.length - 1)
    const upperPoints: Array<[number, number]> = LEVELS.map((lvl, i) => {
      const sign = i % 2 === 0 ? -1 : 1
      const amp = lvl * (h * 0.44) * (waveformId === 'wave' ? sign : -1)
      return [i * stepX, midY + amp]
    })
    const lowerPoints: Array<[number, number]> = LEVELS.map((lvl, i) => [
      i * stepX,
      midY + lvl * (h * 0.4),
    ])

    const primaryPath = buildSmoothPath(upperPoints)
    const secondaryPath =
      waveformId === 'ribbon'
        ? buildSmoothPath(lowerPoints)
        : buildSmoothPath(
            LEVELS.map((lvl, i) => {
              const sign = i % 2 === 0 ? 1 : -1
              return [i * stepX, midY + lvl * (h * 0.28) * sign]
            }),
          )

    const areaPath =
      waveformId === 'ribbon'
        ? `${primaryPath} L ${w} ${midY} ${lowerPoints
            .slice()
            .reverse()
            .map(([x, y]) => `L ${x.toFixed(1)} ${y.toFixed(1)}`)
            .join(' ')} Z`
        : ''

    return (
      <div className="flex h-5 w-[92px] shrink-0 items-center justify-center" aria-hidden="true">
        <svg viewBox={`0 0 ${w} ${h}`} className="h-full w-full overflow-visible">
          {waveformId === 'ribbon' && (
            <path d={areaPath} fill={accent} fillOpacity={playing ? 0.24 : 0.12} />
          )}
          <path
            d={secondaryPath}
            fill="none"
            stroke={primary}
            strokeOpacity={waveformId === 'ribbon' ? 0.72 : 0.45}
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d={primaryPath}
            fill="none"
            stroke={accent}
            strokeOpacity={playing ? 0.96 : 0.45}
            strokeWidth="2"
            strokeLinecap="round"
            className={playing ? 'animate-pulse' : ''}
          />
        </svg>
      </div>
    )
  }

  // 3. DOTS — 12 floating dynamic-size dots with vertical lift (exact match to AudioWaveform.tsx)
  if (waveformId === 'dots') {
    return (
      <div className="flex h-5 w-[92px] shrink-0 items-center justify-center gap-1" aria-hidden="true">
        {LEVELS.map((lvl, i) => {
          const sizePx = Math.round(2.8 + lvl * 3.8)
          const liftY = Math.round((lvl - 0.35) * -5)
          return (
            <span
              key={i}
              className={playing ? 'waveform-bar-mirror rounded-full' : 'rounded-full'}
              style={{
                width: `${sizePx}px`,
                height: `${sizePx}px`,
                transform: `translateY(${liftY}px)`,
                backgroundColor: i % 3 === 0 ? primary : accent,
                opacity: playing ? 0.58 + 0.42 * lvl : 0.38,
                animationDelay: `${i * 75}ms`,
              }}
            />
          )
        })}
      </div>
    )
  }

  // 4. MIRRORED — 12 dual upper/lower split capsules (exact match to Kleio AudioWaveform.tsx "mirror")
  if (waveformId === 'mirrored') {
    return (
      <div
        className="flex h-5 w-[92px] shrink-0 items-center justify-center gap-[3px]"
        aria-hidden="true"
      >
        {LEVELS.map((lvl, i) => {
          const halfPct = Math.round(lvl * 48)
          return (
            <span
              key={i}
              className="flex h-full w-[2.5px] flex-col items-center justify-center gap-[2px]"
            >
              <span
                className={playing ? 'waveform-bar w-full rounded-full' : 'w-full rounded-full'}
                style={{
                  height: `${halfPct}%`,
                  backgroundColor: accent,
                  opacity: playing ? 0.55 + 0.45 * lvl : 0.35,
                  animationDelay: `${i * 65}ms`,
                }}
              />
              <span
                className={playing ? 'waveform-bar-mirror w-full rounded-full' : 'w-full rounded-full'}
                style={{
                  height: `${Math.max(14, Math.round(halfPct * 0.78))}%`,
                  backgroundColor: primary,
                  opacity: playing ? 0.38 + 0.45 * lvl : 0.24,
                  animationDelay: `${i * 65}ms`,
                }}
              />
            </span>
          )
        })}
      </div>
    )
  }

  // 5. BARS (Default) — 12 center-weighted, vertically centered rounded bars (exact match to Kleio AudioWaveform.tsx!)
  return (
    <div
      className="flex h-5 w-[92px] shrink-0 items-center justify-center gap-[3px]"
      aria-hidden="true"
    >
      {LEVELS.map((lvl, i) => (
        <span
          key={i}
          className={
            playing ? 'waveform-bar-mirror w-[2.5px] rounded-full' : 'w-[2.5px] rounded-full'
          }
          style={{
            height: `${Math.round(lvl * 100)}%`,
            backgroundColor: i % 4 === 0 ? primary : accent,
            opacity: playing ? 0.55 + 0.45 * lvl : 0.38,
            animationDelay: `${i * 68}ms`,
          }}
        />
      ))}
    </div>
  )
}

export function IslandWidget({
  styleId,
  waveformId,
  playing,
  onTogglePlay,
  compact = false,
  title = 'Feather',
  subtitle = 'Nujabes · 01:18 / 02:55',
  theme = 'dark',
}: IslandWidgetProps) {
  const isMacNotch = styleId === 'mac-notch'
  const isTopNotch = styleId === 'top-notch'
  const isNotch = isMacNotch || isTopNotch
  const isGlass = styleId === 'glass-card'
  const isVinyl = styleId === 'vinyl-bar'
  const isNeon = styleId === 'neon-aura'

  // All 6 Dynamic Island styles use dark obsidian / pitch-black housing (matching Kleio's iconic black Island on light desktop)
  const isDarkHousing = theme === 'dark' || isMacNotch
  const macNotchFill = '#0B0B0D'

  const housingStyle: React.CSSProperties = (() => {
    if (isMacNotch) {
      return {
        backgroundColor: macNotchFill,
        backgroundImage:
          'radial-gradient(ellipse 85% 76% at 50% 100%, rgba(163, 53, 86, 0.36), transparent 72%)',
        boxShadow:
          '0 14px 32px -4px rgba(142, 39, 71, 0.34), 0 4px 16px -2px rgba(22, 17, 26, 0.28)',
      }
    }
    if (isNeon) {
      return {
        backgroundColor: '#0E0A14',
        backgroundImage:
          'radial-gradient(ellipse 95% 90% at 50% 0%, rgba(242, 168, 188, 0.24), transparent 72%), radial-gradient(ellipse 75% 60% at 50% 100%, rgba(163, 53, 86, 0.22), transparent 75%)',
        boxShadow:
          '0 0 0 1.5px rgba(242, 168, 188, 0.6), 0 0 28px -2px rgba(163, 53, 86, 0.6), 0 12px 26px -6px rgba(22, 17, 26, 0.3)',
      }
    }
    if (isGlass) {
      return {
        backgroundColor: 'rgba(18, 14, 24, 0.84)',
        backgroundImage:
          'linear-gradient(180deg, rgba(255, 255, 255, 0.08) 0%, rgba(255, 255, 255, 0) 60%)',
        boxShadow:
          '0 16px 36px -8px rgba(22, 17, 26, 0.32), inset 0 1px 0 rgba(255, 255, 255, 0.22)',
      }
    }
    if (isTopNotch) {
      return {
        backgroundColor: '#110E16',
        backgroundImage:
          'radial-gradient(ellipse 80% 78% at 50% 0%, rgba(163, 53, 86, 0.24), transparent 72%)',
        boxShadow: '0 12px 28px -6px rgba(22, 17, 26, 0.28)',
      }
    }
    if (isVinyl) {
      return {
        backgroundColor: '#120F17',
        backgroundImage:
          'radial-gradient(ellipse 75% 85% at 15% 50%, rgba(230, 188, 138, 0.16), transparent 65%)',
        boxShadow: '0 14px 32px -6px rgba(22, 17, 26, 0.3)',
      }
    }
    return {
      backgroundColor: '#0B0B0D',
      backgroundImage:
        'radial-gradient(ellipse 80% 78% at 50% 0%, rgba(163, 53, 86, 0.2), transparent 72%)',
      boxShadow:
        '0 14px 34px -6px rgba(22, 17, 26, 0.3), 0 4px 14px rgba(142, 39, 71, 0.16)',
    }
  })()

  const shapeClass = (() => {
    if (isMacNotch) return 'rounded-t-none rounded-b-[22px] overflow-visible'
    if (isTopNotch)
      return `rounded-t-none rounded-b-[16px] border-x border-b overflow-hidden ${
        isDarkHousing ? 'border-white/10' : 'border-berry/20'
      }`
    if (isGlass)
      return `rounded-xl border backdrop-blur-xl overflow-hidden ${
        isDarkHousing ? 'border-white/15' : 'border-berry/25'
      }`
    if (isVinyl)
      return `rounded-full border overflow-hidden ${
        isDarkHousing ? 'border-white/10' : 'border-black/10'
      }`
    return `rounded-full border overflow-hidden ${
      isDarkHousing ? 'border-white/10' : 'border-berry/20'
    }`
  })()

  const textPrimary = isDarkHousing ? '#FAF6F3' : '#16111A'
  const textSecondary = isDarkHousing ? '#ABA1B0' : '#645A6B'
  const waveAccent = isDarkHousing ? '#F2A8BC' : '#8E2747'
  const wavePrimary = isDarkHousing ? '#C86D8A' : '#B94A6C'

  return (
    <div
      style={housingStyle}
      className={`relative inline-flex min-w-0 items-center justify-between gap-2.5 transition-all duration-200 sm:gap-3.5 ${shapeClass} ${
        compact ? 'w-full max-w-[400px] px-3 py-2 sm:px-3.5' : 'w-full max-w-[440px] px-3 py-2.5 sm:px-4'
      } ${isNotch ? 'pt-2 pb-2.5' : ''}`}
    >
      {/* Iconic MacBook Pro Concave Outer Corner Ears — ONLY for Mac Notch (exact SVG from Kleio DynamicIsland.tsx!) */}
      {isMacNotch && (
        <>
          <svg
            width="14"
            height="14"
            viewBox="0 0 14 14"
            aria-hidden="true"
            className="pointer-events-none absolute top-0 -left-[13.5px]"
          >
            <path d="M 14 0 L 0 0 A 14 14 0 0 1 14 14 Z" fill={macNotchFill} />
          </svg>
          <svg
            width="14"
            height="14"
            viewBox="0 0 14 14"
            aria-hidden="true"
            className="pointer-events-none absolute top-0 -right-[13.5px]"
          >
            <path d="M 0 0 L 14 0 A 14 14 0 0 0 0 14 Z" fill={macNotchFill} />
          </svg>
        </>
      )}

      <div className="flex min-w-0 flex-1 items-center gap-2.5 sm:gap-3">
        <div
          className={`relative flex shrink-0 items-center justify-center overflow-hidden ${
            isVinyl
              ? 'h-9 w-9 rounded-full border-2 border-[#5D293B]'
              : isGlass
                ? 'h-8 w-8 rounded-[6px]'
                : 'h-8 w-8 rounded-full'
          } bg-[#281622]`}
        >
          <img
            src="/assets/kleio-icon.png"
            alt="Kleiyo track artwork"
            className={`h-full w-full object-cover ${isVinyl && playing ? 'vinyl-spin' : ''}`}
          />
          {isVinyl && (
            <span
              className="absolute h-2 w-2 rounded-full border border-[#5D293B]"
              style={{ backgroundColor: isDarkHousing ? '#15121B' : '#FFFFFF' }}
            />
          )}
        </div>
        <div className="min-w-0">
          <p className="truncate text-xs font-semibold" style={{ color: textPrimary }}>
            {title}
          </p>
          <p className="truncate font-mono text-[10px]" style={{ color: textSecondary }}>
            {subtitle}
          </p>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-2.5">
        <WaveformGraphic
          waveformId={waveformId}
          playing={playing}
          accent={waveAccent}
          primary={wavePrimary}
        />
        <div className="hidden items-center gap-1 sm:flex">
          <span className="p-1" style={{ color: textSecondary }} aria-hidden="true">
            <SkipBack className="h-3 w-3" />
          </span>
          <button
            type="button"
            onClick={onTogglePlay}
            aria-label={playing ? 'Pause preview' : 'Play preview'}
            className={`flex h-6 w-6 items-center justify-center rounded-full transition cursor-pointer ${
              isDarkHousing
                ? 'bg-[#FAF6F3] text-[#15121B] hover:bg-white'
                : 'bg-[#16111A] text-white hover:bg-[#8E2747]'
            }`}
          >
            {playing ? (
              <Pause className="h-3 w-3" />
            ) : (
              <Play className="h-3 w-3 translate-x-[0.5px]" />
            )}
          </button>
          <span className="p-1" style={{ color: textSecondary }} aria-hidden="true">
            <SkipForward className="h-3 w-3" />
          </span>
        </div>
      </div>
    </div>
  )
}
