"use client"
import React, { useEffect, useMemo, useState } from 'react'
import { Check, Edit3, BarChart3, Clock, Download, Copy } from 'lucide-react'
import { toMarkdown } from '../../lib/markdown'
import type { SummaryResult } from '../../lib/types'

type Props = {
  initialUrl: string
  initialVerbosity: 'concise'|'standard'|'detailed'
  initialIncludeTs: boolean
}

function formatTs(s: string|undefined) { return s ? s : '' }

export default function SummarizeClient({ initialUrl, initialVerbosity, initialIncludeTs }: Props) {
  const [url, setUrl] = useState(initialUrl)
  const [verbosity, setVerbosity] = useState<'concise'|'standard'|'detailed'>(initialVerbosity)
  const [includeTs, setIncludeTs] = useState(initialIncludeTs)
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState<SummaryResult | null>(null)
  const [error, setError] = useState<string>('')

  useEffect(() => { setUrl(initialUrl) }, [initialUrl])
  useEffect(() => { setVerbosity(initialVerbosity) }, [initialVerbosity])
  useEffect(() => { setIncludeTs(initialIncludeTs) }, [initialIncludeTs])

  useEffect(() => {
    if (!url) return
    setLoading(true)
    setError('')
    setData(null)
    fetch('/api/summarize', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ url, includeTimestamps: includeTs, verbosity }) })
      .then(async r => { if(!r.ok) { const t = await r.text(); throw new Error(t) } return r.json() })
      .then(j => { setData(j) })
      .catch(e => { setError(String(e)) })
      .finally(()=> setLoading(false))
  }, [url, verbosity, includeTs])

  const md = useMemo(() => data ? toMarkdown(data, includeTs) : '', [data, includeTs])

  function handleCopy() { if (!md) return; navigator.clipboard.writeText(md) }
  function handleDownload() {
    if (!md) return
    const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = 'summary.md'
    a.click()
  }

  return (
    <div className="flex h-screen w-full bg-[#050505] text-gray-200 overflow-hidden">
      <div className="w-[45%] min-w-[400px] flex flex-col border-l border-white/5 bg-[#0a0a0a]/80 backdrop-blur-xl relative">
        <div className="h-auto border-b border-white/5 p-4 space-y-3 z-20">
          <div className="flex flex-wrap gap-2">
            {['concise','standard','detailed'].map(v => (
              <button key={v} onClick={()=>setVerbosity(v as any)} className={`${verbosity===v?'bg-white text-black':'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white'} px-3 py-1.5 rounded-lg text-xs font-medium`}>{v}</button>
            ))}
            <button onClick={()=>setIncludeTs(v=>!v)} className={`${includeTs?'bg-white text-black':'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white'} px-3 py-1.5 rounded-lg text-xs font-medium`}>时间戳</button>
          </div>
          <div className="flex items-center justify-end gap-2 text-xs text-gray-500">
            <span className="flex items-center gap-1 px-2 py-1 rounded bg-white/5">{url}</span>
          </div>
        </div>
        <div className="px-6 py-3 flex items-center justify-between text-xs text-gray-400 border-b border-white/5 bg-white/[0.02]">
          <div className="flex items-center gap-2 text-green-400"><Check size={12}/> {loading? '总结中' : data? '总结完成' : '等待链接'}</div>
          <div className="flex items-center gap-4">
            <button className="flex items-center gap-1 hover:text-white"><Edit3 size={12}/> 编辑</button>
            <button className="flex items-center gap-1 hover:text-white"><BarChart3 size={12}/> 思维导图</button>
            <button className="flex items-center gap-1 hover:text-white"><Clock size={12}/> 重新总结</button>
            <button onClick={handleCopy} className="flex items-center gap-1 hover:text-white"><Copy size={12}/> Copy Markdown</button>
            <button onClick={handleDownload} className="flex items-center gap-1 hover:text-white"><Download size={12}/> Download .md</button>
          </div>
        </div>
        <div className="flex-1 overflow-y-auto custom-scrollbar p-6 md:p-8 space-y-8">
          {error && (<div className="text-red-400 text-sm">{error}</div>)}
          {!loading && data && data.sections.map((s,i)=> (
            <section key={i} className="animate-slide-in">
              <h3 className="text-lg font-bold text-white mb-4">{s.title}</h3>
              <ul className="space-y-4">
                {s.points.map((p,j)=> (
                  <li key={j} className="flex items-start gap-3 text-sm text-gray-300 leading-relaxed">
                    <span>{p.text}</span>
                    {includeTs && p.timestamp && (<span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-mono font-medium bg-blue-500/10 text-blue-400 ml-2">{formatTs(p.timestamp)}</span>)}
                  </li>
                ))}
              </ul>
            </section>
          ))}
          {!loading && data && (
            <section className="animate-slide-in">
              <h3 className="text-lg font-bold text-white mb-4">相关提问</h3>
              <ul className="space-y-3">
                {data.qa.map((q,i)=> (<li key={i} className="text-sm text-gray-400">{q}</li>))}
              </ul>
            </section>
          )}
        </div>
      </div>
    </div>
  )
}

