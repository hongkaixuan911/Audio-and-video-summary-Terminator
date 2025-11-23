import { NextRequest } from 'next/server'
import { fetchSubtitle } from '../../../lib/fetchSubtitle'
import { getSmallSizeTranscripts } from '../../../lib/openai/getSmallSizeTranscripts'
import { doubaoChat } from '../../../lib/ark/doubao'

export const runtime = 'edge'

export async function POST(req: NextRequest) {
  try {
    const { url, includeTimestamps, verbosity } = await req.json()
    if (!url) return new Response(JSON.stringify({ error: 'missing_url' }), { status: 400 })
    const transcript = await fetchSubtitle(url)
    const content = transcript.length ? getSmallSizeTranscripts(transcript) : url
    const sys = `你是专业的音视频总结助手。根据提供的字幕生成结构化摘要，包含分章节标题与要点列表、以及3-5个相关提问。详略等级为${verbosity||'standard'}。时间戳${includeTimestamps?'开启':'关闭'}。输出JSON，字段为sections(title,points(text,timestamp))与qa数组。`
    const usr = content
    const r = await doubaoChat([{ role: 'system', content: sys }, { role: 'user', content: usr }], false)
    if (!r.ok) {
      const t = await r.text()
      return new Response(JSON.stringify({ error: 'model_error', detail: t }), { status: 500 })
    }
    const j = await r.json()
    const txt = j?.choices?.[0]?.message?.content || ''
    return new Response(txt, { status: 200, headers: { 'Content-Type': 'application/json' } })
  } catch (e: any) {
    return new Response(JSON.stringify({ error: 'server_error', detail: String(e?.message||e) }), { status: 500 })
  }
}
