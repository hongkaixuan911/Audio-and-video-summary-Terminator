import { Transcript } from '../types'

export async function fetchYoutubeSubtitle(url: string): Promise<Transcript> {
  const r = await fetch(url)
  if (!r.ok) return []
  const j = await r.json()
  const events = j?.events || []
  const out: Transcript = []
  for (const e of events) {
    const start = e.tStartMs ? e.tStartMs / 1000 : 0
    const end = e.dDurationMs ? (e.tStartMs + e.dDurationMs) / 1000 : start
    const segs = e.segs || []
    const text = segs.map((s: any) => s.utf8).join('')
    if (text) out.push({ text, start, end })
  }
  return out
}

