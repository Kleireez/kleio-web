import { useEffect, useState } from 'react'

export type PlatformId = 'windows' | 'linux'

export interface ReleaseInfo {
  version: string
  downloadUrl: string
  changelogUrl: string
  fileSizeLabel: string
  assetName: string
  linuxAppImageUrl: string
  linuxAppImageSizeLabel: string | null
  linuxDebUrl: string
  linuxDebSizeLabel: string | null
  publishedDate: string | null
  isLive: boolean
}

const FALLBACK_RELEASE: ReleaseInfo = {
  version: 'v0.7.0',
  downloadUrl: 'https://github.com/Kleireez/Kleio/releases/latest',
  changelogUrl: 'https://github.com/Kleireez/Kleio/releases',
  fileSizeLabel: '~67 MB',
  assetName: 'Kleio_0.7.0_x64-setup.exe',
  linuxAppImageUrl: 'https://github.com/Kleireez/Kleio/releases/latest',
  linuxAppImageSizeLabel: null,
  linuxDebUrl: 'https://github.com/Kleireez/Kleio/releases/latest',
  linuxDebSizeLabel: null,
  publishedDate: null,
  isLive: false,
}

interface GitHubAsset {
  name: string
  size: number
  browser_download_url: string
}

interface GitHubReleaseResponse {
  tag_name?: string
  html_url?: string
  published_at?: string
  assets?: GitHubAsset[]
}

export function detectInitialPlatform(): PlatformId {
  if (typeof navigator === 'undefined') return 'windows'
  const ua = navigator.userAgent.toLowerCase()
  if (ua.includes('linux') && !ua.includes('android')) {
    return 'linux'
  }
  return 'windows'
}

export function useLatestRelease(): ReleaseInfo {
  const [release, setRelease] = useState<ReleaseInfo>(FALLBACK_RELEASE)

  useEffect(() => {
    const controller = new AbortController()

    async function fetchLatest() {
      try {
        const res = await fetch(
          'https://api.github.com/repos/Kleireez/Kleio/releases/latest',
          {
            headers: { Accept: 'application/vnd.github+json' },
            signal: controller.signal,
          },
        )
        if (!res.ok) return
        const data = (await res.json()) as GitHubReleaseResponse
        const assets = data.assets ?? []

        const exeAsset =
          assets.find(
            (asset) =>
              asset.name.toLowerCase().endsWith('.exe') &&
              asset.name.toLowerCase().includes('setup'),
          ) ?? assets.find((asset) => asset.name.toLowerCase().endsWith('.exe'))

        const appImageAsset = assets.find((asset) =>
          asset.name.toLowerCase().endsWith('.appimage'),
        )
        const debAsset = assets.find((asset) =>
          asset.name.toLowerCase().endsWith('.deb'),
        )

        const formatMb = (bytes: number) => `${(bytes / (1024 * 1024)).toFixed(1)} MB`
        const fallbackPage = data.html_url || FALLBACK_RELEASE.downloadUrl

        setRelease({
          version: data.tag_name || FALLBACK_RELEASE.version,
          downloadUrl: exeAsset?.browser_download_url || fallbackPage,
          changelogUrl: data.html_url || FALLBACK_RELEASE.changelogUrl,
          fileSizeLabel: exeAsset ? formatMb(exeAsset.size) : FALLBACK_RELEASE.fileSizeLabel,
          assetName: exeAsset?.name || FALLBACK_RELEASE.assetName,
          linuxAppImageUrl: appImageAsset?.browser_download_url || fallbackPage,
          linuxAppImageSizeLabel: appImageAsset ? formatMb(appImageAsset.size) : null,
          linuxDebUrl: debAsset?.browser_download_url || fallbackPage,
          linuxDebSizeLabel: debAsset ? formatMb(debAsset.size) : null,
          publishedDate: data.published_at
            ? new Date(data.published_at).toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric',
              })
            : null,
          isLive: true,
        })
      } catch {
        // Keep clean fallback when offline or rate-limited
      }
    }

    void fetchLatest()
    return () => controller.abort()
  }, [])

  return release
}
