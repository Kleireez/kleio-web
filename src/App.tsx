import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  Code2,
  Copy,
  Disc3,
  Download,
  Terminal,
} from 'lucide-react'
import { useEffect, useState } from 'react'
import { DownloadFaqBand, INSTALL_PS1_CMD } from './components/DownloadFaqBand'
import { FeaturePreviewsSection } from './components/FeaturePreviewsSection'
import { FloatingNav } from './components/FloatingNav'
import { HeroAppPreview } from './components/HeroAppPreview'
import { PosterStudioSection } from './components/PosterStudioSection'
import { Reveal } from './components/Reveal'
import { StudioWorkbenchSection } from './components/StudioWorkbenchSection'
import { ThemeGallerySection } from './components/ThemeGallerySection'
import { CONTENT, type Locale } from './data/content'
import { useLatestRelease } from './hooks/useLatestRelease'

function WindowsMark({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M0 2.2 6.6 1.3v6.3H0V2.2zm7.4-1L16 0v7.6H7.4V1.2zM0 8.4h6.6v6.3L0 13.8V8.4zm7.4 0H16V16l-8.6-1.2V8.4z" />
    </svg>
  )
}

export default function App() {
  const [locale, setLocale] = useState<Locale>('id')
  const [scrollShift, setScrollShift] = useState(0)
  const [heroCopied, setHeroCopied] = useState(false)

  const release = useLatestRelease()
  const t = CONTENT[locale]

  useEffect(() => {
    document.documentElement.lang = locale
  }, [locale])

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let raf = 0
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        setScrollShift(Math.min(1, Math.max(0, window.scrollY / 420)))
      })
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  const handleHeroCopy = async () => {
    try {
      await navigator.clipboard.writeText(INSTALL_PS1_CMD)
      setHeroCopied(true)
      window.setTimeout(() => setHeroCopied(false), 2000)
    } catch {
      // Ignore if clipboard API unavailable
    }
  }

  return (
    <div id="top" className="min-h-screen w-full overflow-x-clip bg-stage text-pearl">
      {/* Rosewood Mist Daylight Architectural Navbar */}
      <FloatingNav t={t.nav} locale={locale} setLocale={setLocale} release={release} />

      <main className="w-full">
        {/* BAND 1 — ROSEWOOD MIST DAYLIGHT HERO: DUAL PREVIEW LEFT (7 COLS) + FOCAL KLEIO RIGHT (5 COLS) */}
        <section className="relative w-full pt-28 pb-16 sm:pt-32 lg:flex lg:min-h-[86vh] lg:items-center lg:py-24">
          <div className="w-full px-4 sm:px-10 lg:px-16">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
              {/* Right on Desktop (order-1 on mobile so h1 + CTA stay above the fold) */}
              <div className="order-1 min-w-0 lg:order-2 lg:col-span-5">
                <h1 className="font-display text-[4.25rem] leading-[0.95] font-extrabold tracking-[-0.05em] text-ivory sm:text-[5.25rem] xl:text-[6.25rem]">
                  {t.hero.brandTitle}
                </h1>

                <p className="mt-4 text-xl font-medium tracking-[-0.015em] text-pearl sm:text-2xl">
                  {t.hero.tagline}
                </p>

                {/* Simple, Confident Action Cluster */}
                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <a
                    href={release.downloadUrl}
                    data-primary-cta
                    className="inline-flex items-center gap-3 rounded-xl bg-ivory px-6 py-4 text-sm font-semibold text-white shadow-[0_14px_30px_-10px_rgba(27,19,30,0.35)] transition hover:-translate-y-0.5 hover:bg-berry"
                  >
                    <WindowsMark className="h-4 w-4" />
                    <span>{t.hero.downloadCta}</span>
                    <span className="rounded-md bg-white/15 px-2 py-0.5 font-mono text-[11px] font-medium text-white/90">
                      {release.fileSizeLabel}
                    </span>
                  </a>

                  <a
                    href={release.changelogUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-deck px-5 py-4 text-sm font-medium text-ivory transition hover:bg-pill"
                  >
                    <span>{t.hero.changelogCta}</span>
                    <ArrowUpRight className="h-4 w-4 text-mist" />
                  </a>
                </div>

                <div className="mt-3">
                  <a
                    href="https://github.com/Kleireez/Kleio"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-deck/80 px-4 py-2 text-xs font-medium text-pearl transition hover:bg-pill"
                  >
                    <Code2 className="h-3.5 w-3.5 text-mist" />
                    <span>{t.hero.sourceCta}</span>
                  </a>
                </div>

                {/* PowerShell 1-Line Terminal Installer Box */}
                <div className="mt-5 w-full max-w-lg min-w-0">
                  <p className="font-mono text-[11px] text-mist">{t.hero.terminalLabel}</p>
                  <div className="mt-1.5 flex w-full min-w-0 items-center justify-between gap-2 overflow-hidden rounded-xl bg-[#16111B] px-3.5 py-2.5 text-[#FAF6F3] shadow-[0_12px_28px_-12px_rgba(27,19,30,0.3)]">
                    <div className="flex min-w-0 flex-1 items-center gap-2 overflow-hidden">
                      <Terminal className="h-3.5 w-3.5 shrink-0 text-[#F2A8BC]" />
                      <code className="block min-w-0 truncate font-mono text-[11px] text-[#FAF6F3]">
                        {INSTALL_PS1_CMD}
                      </code>
                    </div>
                    <button
                      type="button"
                      onClick={handleHeroCopy}
                      className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-white/12 px-2.5 py-1 font-mono text-[10px] font-semibold text-white transition hover:bg-white/22 cursor-pointer"
                    >
                      {heroCopied ? (
                        <>
                          <Check className="h-3 w-3 text-emerald-300" />
                          <span>{t.hero.copiedLabel}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          <span>{t.hero.copyLabel}</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Single Calm Version & Trust Line */}
                <p className="mt-5 max-w-md font-mono text-xs leading-relaxed text-mist">
                  {release.version} · {release.fileSizeLabel} · {t.hero.metaLine}
                </p>
              </div>

              {/* Left on Desktop (order-2 on mobile): Interactive Dual-Screenshot Preview (Home + Ambient Mode) */}
              <div
                className="order-2 min-w-0 lg:order-1 lg:col-span-7 transition-transform duration-200 ease-out"
                style={{
                  transform: `translate3d(0, ${(scrollShift * -14).toFixed(1)}px, 0)`,
                }}
              >
                <HeroAppPreview locale={locale} />
              </div>
            </div>
          </div>
        </section>

        {/* BAND 2 — INTERACTIVE FEATURE PREVIEWS */}
        <FeaturePreviewsSection t={t.featurePreviews} />

        {/* BAND 3 — REAL POSTER RECAP & LYRIC CARD GALLERY */}
        <PosterStudioSection t={t.posters} />

        {/* BAND 4 — FULL-WIDTH STUDIO WORKBENCH */}
        <StudioWorkbenchSection t={t.workbench} />

        {/* BAND 4 — INTERACTIVE APP THEME GALLERY */}
        <ThemeGallerySection t={t.themes} />

        {/* BAND 5 — WINDOWS DOWNLOAD, POWERSHELL, SMARTSCREEN & FAQ */}
        <DownloadFaqBand download={t.downloadBand} faq={t.faq} release={release} />

        {/* BAND 6 — CLEAN ROSEWOOD MIST CLOSING BANNER */}
        <section className="w-full py-20 md:py-28">
          <div className="w-full px-5 sm:px-10 lg:px-16">
            <Reveal>
              <div className="relative overflow-hidden rounded-3xl bg-deck px-6 py-10 sm:px-12 sm:py-16">
                <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
                  <div className="min-w-0 lg:col-span-8">
                    <div className="inline-flex items-center gap-2.5 rounded-lg bg-[#F8F4F7] px-3 py-1.5 font-mono text-xs font-medium text-berry shadow-xs">
                      <Disc3 className="h-3.5 w-3.5 vinyl-spin" />
                      <span>
                        Kleio {release.version} · {release.fileSizeLabel} · Windows 10/11
                      </span>
                    </div>

                    <h2 className="mt-5 font-display text-3xl font-bold tracking-[-0.03em] text-ivory sm:text-5xl">
                      {t.finale.heading}
                    </h2>
                    <p className="mt-4 max-w-2xl text-base leading-relaxed text-mist">
                      {t.finale.subtitle}
                    </p>

                    <div className="mt-7 flex flex-wrap items-center gap-3">
                      <a
                        href={release.downloadUrl}
                        className="inline-flex items-center gap-2.5 rounded-xl bg-ivory px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-berry"
                      >
                        <Download className="h-4 w-4" />
                        <span>{t.finale.downloadBtn}</span>
                      </a>
                      <a
                        href={release.changelogUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-xl bg-[#F8F4F7] px-5 py-3.5 text-sm font-medium text-ivory shadow-xs transition hover:bg-pill"
                      >
                        <span>{t.finale.changelogBtn}</span>
                        <ArrowUpRight className="h-4 w-4 text-mist" />
                      </a>
                    </div>
                  </div>

                  {/* Right: Soft Pearl-Blush Trust Card */}
                  <div className="min-w-0 lg:col-span-4">
                    <div className="rounded-2xl bg-[#F8F4F7] p-5 shadow-[0_12px_32px_-12px_rgba(27,19,30,0.08)]">
                      <div className="flex items-center gap-3">
                        <img
                          src="/assets/kleio-icon.png"
                          alt="Kleio icon"
                          className="h-11 w-11 rounded-xl"
                        />
                        <div>
                          <p className="font-display text-base font-bold text-ivory">Kleio Desktop</p>
                          <p className="font-mono text-[11px] text-mist">
                            Tauri v2 + Rust · NSIS x64
                          </p>
                        </div>
                      </div>
                      <ul className="mt-4 space-y-2.5 border-t border-black/[0.06] pt-4 text-xs text-pearl">
                        {t.finale.badges.map((badge) => (
                          <li key={badge} className="flex items-center gap-2">
                            <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-berry" />
                            <span>{badge}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      {/* Quiet Minimal Footer */}
      <footer className="w-full border-t border-black/[0.06] py-12">
        <div className="flex w-full flex-col gap-6 px-5 sm:flex-row sm:items-end sm:justify-between sm:px-10 lg:px-16">
          <div>
            <div className="flex items-baseline gap-2.5">
              <span className="font-display text-base font-bold text-ivory">Kleio</span>
              <span className="font-mono text-xs text-mist">{release.version}</span>
            </div>
            <p className="mt-2 max-w-md text-xs leading-relaxed text-mist">{t.footer.tagline}</p>
            <p className="mt-1 font-mono text-[11px] text-mist/80">{t.footer.platform}</p>
          </div>

          <div className="flex flex-wrap gap-6 text-xs text-mist">
            <a
              href="https://github.com/Kleireez/Kleio"
              target="_blank"
              rel="noreferrer"
              className="transition hover:text-ivory"
            >
              {t.footer.github}
            </a>
            <a
              href={release.changelogUrl}
              target="_blank"
              rel="noreferrer"
              className="transition hover:text-ivory"
            >
              {t.footer.releases}
            </a>
            <a
              href="https://github.com/Kleireez/Kleio/issues"
              target="_blank"
              rel="noreferrer"
              className="transition hover:text-ivory"
            >
              {t.footer.issues}
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}
