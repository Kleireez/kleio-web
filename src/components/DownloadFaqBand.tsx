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

export const INSTALL_SH_CMD =
  'curl -fsSL https://raw.githubusercontent.com/Kleireez/Kleio/main/install.sh | bash'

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

function LinuxMark() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 3c-2.5 0-4 2-4 5 0 1.4-.5 2.7-1.5 4.2C5.4 13.8 5 15.4 5 17c0 1.8 1.2 3 3 3h8c1.8 0 3-1.2 3-3 0-1.6-.4-3.2-1.5-4.8C16.5 10.7 16 9.4 16 8c0-3-1.5-5-4-5Z" />
      <circle cx="10.2" cy="7.5" r="0.7" fill="currentColor" stroke="none" />
      <circle cx="13.8" cy="7.5" r="0.7" fill="currentColor" stroke="none" />
      <path d="M10.5 10.2c.9.5 2.1.5 3 0" />
    </svg>
  )
}

export function DownloadFaqBand({ download, faq, release }: DownloadFaqBandProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0)
  const [copiedId, setCopiedId] = useState<'win' | 'linux' | null>(null)

  const handleCopy = async (id: 'win' | 'linux', cmd: string) => {
    try {
      await navigator.clipboard.writeText(cmd)
      setCopiedId(id)
      window.setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 2000)
    } catch {
      // Clipboard fallback ignored safely
    }
  }

  return (
    <>
      <section id="download" className="w-full bg-deck/75 py-24 md:py-28">
        <div className="w-full px-5 sm:px-10 lg:px-16">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div className="max-w-2xl">
                <h2 className="font-display text-3xl font-bold tracking-[-0.03em] text-ivory sm:text-5xl">
                  {download.heading}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-mist">{download.lead}</p>
              </div>
              <a
                href={release.changelogUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex self-start items-center gap-1.5 rounded-xl bg-[#F8F4F7] px-4 py-2.5 font-mono text-xs font-medium text-pearl shadow-xs transition hover:bg-pill sm:self-auto"
              >
                <span>{download.releaseNotes}</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-mist" />
              </a>
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Card 1: Windows 10 & 11 (4 cols) */}
            <Reveal delay={60} className="min-w-0 lg:col-span-4">
              <div className="flex h-full min-w-0 flex-col justify-between rounded-3xl bg-[#F8F4F7] p-6 shadow-[0_14px_40px_-14px_rgba(27,19,30,0.09)] sm:p-8">
                <div>
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-deck text-ivory">
                    <WindowsMark />
                  </span>
                  <h3 className="mt-5 font-display text-2xl font-semibold text-ivory">
                    {download.winTitle}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-mist">{download.winSub}</p>

                  {/* PowerShell 1-Liner Box */}
                  <div className="mt-5 rounded-2xl bg-[#16111B] p-3.5 text-[#FAF6F3] shadow-[0_12px_26px_-10px_rgba(27,19,30,0.28)]">
                    <div className="flex items-center justify-between gap-2 border-b border-white/[0.08] pb-2">
                      <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-[#ABA1B0]">
                        <Terminal className="h-3 w-3 text-[#F2A8BC]" />
                        {download.winTerminalLabel}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleCopy('win', INSTALL_PS1_CMD)}
                        className="inline-flex items-center gap-1 rounded-md bg-white/10 px-2.5 py-1 font-mono text-[10px] font-medium text-[#FAF6F3] transition hover:bg-white/20 cursor-pointer"
                      >
                        {copiedId === 'win' ? (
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

                <div className="mt-6 space-y-2.5">
                  <a
                    href={release.downloadUrl}
                    className="flex w-full items-center justify-center gap-2.5 rounded-xl bg-ivory px-5 py-3.5 text-sm font-semibold text-white shadow-[0_12px_28px_-10px_rgba(27,19,30,0.3)] transition hover:bg-berry"
                  >
                    <ArrowDownToLine className="h-4 w-4 shrink-0" />
                    <span>
                      {download.winDownloadBtn} ({release.version} · {release.fileSizeLabel})
                    </span>
                  </a>
                </div>
              </div>
            </Reveal>

            {/* Card 2: Linux x86_64 (4 cols) */}
            <Reveal delay={100} className="min-w-0 lg:col-span-4">
              <div className="flex h-full min-w-0 flex-col justify-between rounded-3xl bg-[#F8F4F7] p-6 shadow-[0_14px_40px_-14px_rgba(27,19,30,0.09)] sm:p-8">
                <div>
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-deck text-berry">
                    <LinuxMark />
                  </span>
                  <h3 className="mt-5 font-display text-2xl font-semibold text-ivory">
                    {download.linuxTitle}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-mist">{download.linuxSub}</p>

                  {/* Bash / Terminal 1-Liner Box */}
                  <div className="mt-5 rounded-2xl bg-[#16111B] p-3.5 text-[#FAF6F3] shadow-[0_12px_26px_-10px_rgba(27,19,30,0.28)]">
                    <div className="flex items-center justify-between gap-2 border-b border-white/[0.08] pb-2">
                      <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-[#ABA1B0]">
                        <Terminal className="h-3 w-3 text-[#E6BC8A]" />
                        {download.linuxTerminalLabel}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleCopy('linux', INSTALL_SH_CMD)}
                        className="inline-flex items-center gap-1 rounded-md bg-white/10 px-2.5 py-1 font-mono text-[10px] font-medium text-[#FAF6F3] transition hover:bg-white/20 cursor-pointer"
                      >
                        {copiedId === 'linux' ? (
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
                    <code className="mt-2.5 block break-all font-mono text-[11px] leading-relaxed text-[#E6BC8A]">
                      {INSTALL_SH_CMD}
                    </code>
                  </div>

                  <p className="mt-3 font-mono text-[10px] leading-relaxed text-mist">
                    {download.linuxFlagsNote}
                  </p>
                </div>

                <div className="mt-6 space-y-2.5">
                  <a
                    href={release.linuxAppImageUrl}
                    className="flex w-full items-center justify-center gap-2.5 rounded-xl bg-ivory px-5 py-3.5 text-sm font-semibold text-white shadow-[0_12px_28px_-10px_rgba(27,19,30,0.3)] transition hover:bg-berry"
                  >
                    <ArrowDownToLine className="h-4 w-4 shrink-0" />
                    <span>
                      {download.linuxAppImageBtn}
                      {release.linuxAppImageSizeLabel ? ` (${release.linuxAppImageSizeLabel})` : ''}
                    </span>
                  </a>
                  <a
                    href={release.linuxDebUrl}
                    className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-deck py-2.5 font-mono text-xs text-pearl transition hover:bg-pill"
                  >
                    <span>
                      {download.linuxDebBtn}
                      {release.linuxDebSizeLabel ? ` · ${release.linuxDebSizeLabel}` : ''}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </Reveal>

            {/* Card 3: Security & Windows SmartScreen Guide (4 cols) */}
            <Reveal delay={140} className="min-w-0 lg:col-span-4">
              <div className="flex h-full min-w-0 flex-col justify-between rounded-3xl bg-[#F8F4F7] p-6 shadow-[0_14px_40px_-14px_rgba(27,19,30,0.08)] sm:p-8">
                <div>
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

                <div className="mt-6 rounded-2xl bg-deck p-4">
                  <p className="flex items-start gap-2 text-xs leading-relaxed text-pearl">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-berry" />
                    <span>{download.shaNote}</span>
                  </p>
                </div>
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
