import { useState } from 'react'
import {
  ArrowDownToLine,
  ArrowUpRight,
  Check,
  Copy,
  Minus,
  Plus,
  ShieldCheck,
  Terminal,
} from 'lucide-react'
import type { ContentBundle } from '../data/content'
import type { ReleaseInfo } from '../hooks/useLatestRelease'
import { Reveal } from './Reveal'

export const INSTALL_PS1_CMD =
  'irm https://raw.githubusercontent.com/Kleireez/Kleio/main/install.ps1 | iex'

interface DownloadFaqBandProps {
  download: ContentBundle['downloadBand']
  faq: ContentBundle['faq']
  release: ReleaseInfo
}

function WindowsMark() {
  return (
    <svg width="20" height="20" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
      <rect x="1" y="1" width="6.2" height="6.2" rx="0.8" />
      <rect x="8.8" y="1" width="6.2" height="6.2" rx="0.8" />
      <rect x="1" y="8.8" width="6.2" height="6.2" rx="0.8" />
      <rect x="8.8" y="8.8" width="6.2" height="6.2" rx="0.8" />
    </svg>
  )
}

export function DownloadFaqBand({ download, faq, release }: DownloadFaqBandProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0)
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(INSTALL_PS1_CMD)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      // Clipboard fallback ignored safely
    }
  }

  return (
    <>
      <section id="download" className="w-full bg-deck/75 py-24 md:py-28">
        <div className="w-full px-5 sm:px-10 lg:px-16">
          <Reveal>
            <div className="max-w-2xl">
              <h2 className="font-display text-3xl font-bold tracking-[-0.03em] text-ivory sm:text-5xl">
                {download.heading}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-mist">{download.lead}</p>
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Primary Windows Download Card (4 cols) */}
            <Reveal delay={60} className="min-w-0 lg:col-span-4">
              <div className="flex h-full flex-col justify-between rounded-3xl bg-[#F8F4F7] p-7 shadow-[0_14px_40px_-14px_rgba(27,19,30,0.09)] sm:p-8">
                <div>
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-deck text-ivory">
                    <WindowsMark />
                  </span>
                  <h3 className="mt-5 font-display text-2xl font-semibold text-ivory">
                    {download.winTitle}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-mist">{download.winSub}</p>
                </div>

                <div className="mt-8 space-y-3">
                  <a
                    href={release.downloadUrl}
                    className="flex w-full items-center justify-center gap-2.5 rounded-xl bg-ivory px-5 py-4 text-sm font-semibold text-white shadow-[0_12px_28px_-10px_rgba(27,19,30,0.3)] transition hover:bg-berry"
                  >
                    <ArrowDownToLine className="h-4 w-4 shrink-0" />
                    <span>
                      {download.downloadBtn} ({release.version} · {release.fileSizeLabel})
                    </span>
                  </a>
                  <a
                    href={release.changelogUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-deck py-3 font-mono text-xs text-pearl transition hover:bg-pill"
                  >
                    <span>{download.releaseNotes}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </Reveal>

            {/* PowerShell 1-Line Terminal Installer Card (4 cols) */}
            <Reveal delay={100} className="min-w-0 lg:col-span-4">
              <div className="flex h-full flex-col justify-between rounded-3xl bg-[#F8F4F7] p-7 shadow-[0_14px_40px_-14px_rgba(27,19,30,0.08)] sm:p-8">
                <div>
                  <div className="flex items-center gap-2 text-berry">
                    <Terminal className="h-4 w-4" />
                    <h3 className="font-mono text-xs font-semibold uppercase tracking-wider">
                      {download.terminalTitle}
                    </h3>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-mist">{download.terminalLead}</p>

                  {/* Copyable PowerShell Command Block */}
                  <div className="mt-4 rounded-2xl bg-[#16111B] p-3.5 text-[#FAF6F3] shadow-[0_12px_26px_-10px_rgba(27,19,30,0.3)]">
                    <div className="flex items-center justify-between gap-2 border-b border-white/[0.08] pb-2">
                      <span className="font-mono text-[10px] text-[#ABA1B0]">PowerShell</span>
                      <button
                        type="button"
                        onClick={handleCopy}
                        className="inline-flex items-center gap-1 rounded-md bg-white/10 px-2.5 py-1 font-mono text-[10px] font-medium text-[#FAF6F3] transition hover:bg-white/20 cursor-pointer"
                      >
                        {copied ? (
                          <>
                            <Check className="h-3 w-3 text-emerald-300" />
                            <span>{download.copiedBtn}</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3 w-3" />
                            <span>{download.copyBtn}</span>
                          </>
                        )}
                      </button>
                    </div>
                    <code className="mt-2.5 block break-all font-mono text-[11px] leading-relaxed text-[#F2A8BC]">
                      {INSTALL_PS1_CMD}
                    </code>
                  </div>
                </div>

                <ul className="mt-5 space-y-2.5">
                  {download.terminalPoints.map((pt) => (
                    <li key={pt} className="flex items-start gap-2 text-xs leading-relaxed text-pearl">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-berry" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            {/* Windows SmartScreen Guide (4 cols) */}
            <Reveal delay={140} className="min-w-0 lg:col-span-4">
              <div className="h-full rounded-3xl bg-[#F8F4F7] p-7 shadow-[0_14px_40px_-14px_rgba(27,19,30,0.08)] sm:p-8">
                <div className="flex items-center gap-2 text-berry">
                  <ShieldCheck className="h-4 w-4" />
                  <h3 className="font-mono text-xs font-semibold uppercase tracking-wider">
                    {download.smartScreenTitle}
                  </h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-mist">
                  {download.smartScreenBody}
                </p>
                <ol className="mt-5 space-y-3">
                  {download.smartScreenSteps.map((step, i) => (
                    <li key={step} className="flex items-start gap-2.5 text-sm text-pearl">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-deck font-mono text-[10px] font-semibold text-berry">
                        {i + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Calm Full-Width FAQ */}
      <section id="faq" className="w-full py-24 md:py-28">
        <div className="w-full px-5 sm:px-10 lg:px-16">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <Reveal className="min-w-0 lg:col-span-4">
              <h2 className="font-display text-3xl font-bold tracking-[-0.03em] text-ivory sm:text-4xl">
                {faq.heading}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-mist">{faq.lead}</p>
            </Reveal>

            <div className="min-w-0 space-y-3 lg:col-span-8">
              {faq.items.map((item, idx) => {
                const isOpen = openIndex === idx
                return (
                  <Reveal key={item.q} delay={idx * 40}>
                    <div className="rounded-2xl bg-deck transition hover:bg-pill/75">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenIndex(isOpen ? null : idx)}
                        className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left text-base font-medium text-ivory transition hover:text-berry cursor-pointer"
                      >
                        <span>{item.q}</span>
                        {isOpen ? (
                          <Minus className="h-4 w-4 shrink-0 text-berry" />
                        ) : (
                          <Plus className="h-4 w-4 shrink-0 text-mist" />
                        )}
                      </button>
                      {isOpen && (
                        <p className="px-6 pb-5 pr-12 text-sm leading-relaxed text-mist">
                          {item.a}
                        </p>
                      )}
                    </div>
                  </Reveal>
                )
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
