import { Download, Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import type { ContentBundle, Locale } from '../data/content'
import type { ReleaseInfo } from '../hooks/useLatestRelease'

interface FloatingNavProps {
  t: ContentBundle['nav']
  locale: Locale
  setLocale: (loc: Locale) => void
  release: ReleaseInfo
}

const SECTION_IDS = ['features', 'posters', 'workbench', 'themes', 'download', 'faq'] as const

export function FloatingNav({ t, locale, setLocale, release }: FloatingNavProps) {
  const [scrolled, setScrolled] = useState(false)
  const [progress, setProgress] = useState(0)
  const [activeId, setActiveId] = useState<string>('')
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 24)
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      setProgress(docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => Boolean(el),
    )
    if (!elements.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id)
        }
      },
      { rootMargin: '-22% 0px -55% 0px', threshold: [0.1, 0.3, 0.5] },
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const links = [
    { id: 'features', label: t.features },
    { id: 'posters', label: t.posters },
    { id: 'workbench', label: t.workbench },
    { id: 'themes', label: t.themes },
    { id: 'download', label: t.download },
    { id: 'faq', label: t.faq },
  ]

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-stage/88 shadow-[0_10px_32px_-12px_rgba(22,17,26,0.12)] backdrop-blur-xl'
          : 'bg-transparent'
      }`}
    >
      <div className="relative flex w-full items-center justify-between px-5 py-4 sm:px-10 sm:py-5 lg:px-16">
        {/* Clean Typographic Brand (No Icon) */}
        <a href="#top" className="flex items-baseline gap-2.5 transition hover:opacity-80">
          <span className="font-display text-xl font-bold tracking-[-0.03em] text-ivory">
            Kleio
          </span>
          <span className="hidden font-mono text-xs text-mist sm:inline">{release.version}</span>
        </a>

        {/* Desktop Nav Links — generously spaced across center */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-5 lg:flex xl:gap-8"
        >
          {links.map((item) => {
            const active = activeId === item.id
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
                  active
                    ? 'bg-deck text-ivory font-semibold'
                    : 'text-mist hover:bg-deck/70 hover:text-ivory'
                }`}
              >
                {item.label}
              </a>
            )
          })}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2.5">
          <div
            className="inline-flex items-center rounded-xl bg-deck p-1 text-xs font-medium"
            role="group"
            aria-label="Language switcher"
          >
            <button
              type="button"
              onClick={() => setLocale('id')}
              aria-pressed={locale === 'id'}
              className={`rounded-lg px-2.5 py-1 transition cursor-pointer ${
                locale === 'id' ? 'bg-ivory text-white font-semibold' : 'text-mist hover:text-ivory'
              }`}
            >
              ID
            </button>
            <button
              type="button"
              onClick={() => setLocale('en')}
              aria-pressed={locale === 'en'}
              className={`rounded-lg px-2.5 py-1 transition cursor-pointer ${
                locale === 'en' ? 'bg-ivory text-white font-semibold' : 'text-mist hover:text-ivory'
              }`}
            >
              EN
            </button>
          </div>

          <a
            href={release.downloadUrl}
            className="hidden items-center gap-2 rounded-xl bg-ivory px-4 py-2 text-sm font-semibold text-white transition hover:bg-berry sm:inline-flex"
          >
            <Download className="h-4 w-4" />
            {t.downloadCta}
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-deck text-ivory transition hover:bg-pill lg:hidden cursor-pointer"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>

        {/* Hairline scroll progress trace */}
        {scrolled && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left bg-gradient-to-r from-berry via-berry-bright to-gold opacity-85"
            style={{ transform: `scaleX(${progress})` }}
          />
        )}
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-black/[0.06] bg-stage/98 px-5 py-4 shadow-lg backdrop-blur-xl lg:hidden">
          <div className="flex flex-col gap-1.5">
            {links.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setMobileOpen(false)}
                className={`rounded-xl px-4 py-2.5 text-sm font-medium transition ${
                  activeId === item.id
                    ? 'bg-deck text-ivory font-semibold'
                    : 'text-mist hover:bg-deck/70 hover:text-ivory'
                }`}
              >
                {item.label}
              </a>
            ))}
            <a
              href={release.downloadUrl}
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-ivory px-4 py-3 text-sm font-semibold text-white"
            >
              <Download className="h-4 w-4" />
              {t.downloadCta} ({release.version})
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
