import { parseSource } from './url'
import { Transcript, VideoService } from './types'
import { fetchBilibiliSubtitleUrls } from './bilibili/fetchBilibiliSubtitleUrls'
import { fetchBilibiliSubtitle } from './bilibili/fetchBilibiliSubtitle'
import { fetchYoutubeSubtitleUrls } from './youtube/fetchYoutubeSubtitleUrls'
import { fetchYoutubeSubtitle } from './youtube/fetchYoutubeSubtitle'

export async function fetchSubtitle(url: string): Promise<Transcript> {
  const src = parseSource(url)
  if (src.service === VideoService.Bilibili && src.id) {
    const urls = await fetchBilibiliSubtitleUrls(src.id)
    for (const u of urls) {
      try {
        const t = await fetchBilibiliSubtitle(u)
        if (t.length) return t
      } catch {}
    }
    return []
  }
  if (src.service === VideoService.YouTube && src.id) {
    const urls = await fetchYoutubeSubtitleUrls(src.id)
    for (const u of urls) {
      try {
        const t = await fetchYoutubeSubtitle(u)
        if (t.length) return t
      } catch {}
    }
    return []
  }
  return []
}

