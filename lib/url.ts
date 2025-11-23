import { VideoService } from './types'

export function parseSource(url: string) {
  const u = new URL(url)
  if (u.hostname.includes('bilibili.com')) {
    const m = u.pathname.match(/BV[0-9A-Za-z]+/)
    return { service: VideoService.Bilibili, id: m ? m[0] : '' }
  }
  if (u.hostname.includes('youtube.com') || u.hostname.includes('youtu.be')) {
    const id = u.searchParams.get('v') || u.pathname.split('/').pop() || ''
    return { service: VideoService.YouTube, id }
  }
  return { service: null, id: '' }
}

