import { Transcript } from '../types'

export async function fetchBilibiliSubtitle(url: string): Promise<Transcript> {
  const headers = {
    'Accept': 'application/json, text/plain, */*',
    'Accept-Language': 'zh-CN,zh;q=0.9,en;q=0.8'
  }
  try {
    const r = await fetch(url, { headers, cache: 'no-store' })
    if (!r.ok) return []
    const j = await r.json()
    const body = j?.body || []
    return body.map((x: any) => ({ text: x.content || '', start: x.from || 0, end: x.to || (x.from || 0) }))
  } catch {
    return []
  }
}
