import { useEffect, useState } from 'react'

export interface ReleaseInfo {
  version: string
  downloadUrl: string
  changelogUrl: string
  fileSizeLabel: string
  assetName: string
  publishedDate: string | null
  isLive: boolean
}

const FALLBACK_RELEASE: ReleaseInfo = {
  version: 'v0.7.0',
  downloadUrl: 'https://github.com/Kleireez/Kleio/releases/latest',
  changelogUrl: 'https://github.com/Kleireez/Kleio/releases',
  fileSizeLabel: '~67 MB',
  assetName: 'Kleio_0.7.0_x64-setup.exe',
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
        const exeAsset = data.assets?.find(
          (asset) =>
            asset.name.toLowerCase().endsWith('.exe') &&
            asset.name.toLowerCase().includes('setup'),
        ) ?? data.assets?.find((asset) => asset.name.toLowerCase().endsWith('.exe'))

        const sizeMb = exeAsset
          ? `${(exeAsset.size / (1024 * 1024)).toFixed(1)} MB`
          : FALLBACK_RELEASE.fileSizeLabel

        setRelease({
          version: data.tag_name || FALLBACK_RELEASE.version,
          downloadUrl: exeAsset?.browser_download_url || data.html_url || FALLBACK_RELEASE.downloadUrl,
          changelogUrl: data.html_url || FALLBACK_RELEASE.changelogUrl,
          fileSizeLabel: sizeMb,
          assetName: exeAsset?.name || FALLBACK_RELEASE.assetName,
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
