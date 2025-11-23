"use client"
import React, { useState } from 'react'
import { Search, ArrowRight, Check, Menu, X } from 'lucide-react'
import { useRouter } from 'next/navigation'

export default function Home() {
  const [url, setUrl] = useState('')
  const [menu, setMenu] = useState(false)
  const router = useRouter()
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      <nav className="fixed top-0 w-full z-50 transition-all duration-300 bg-[#0a0a0a]/80 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2 font-bold text-2xl tracking-tight">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-pink-500 to-violet-600 flex items-center justify-center shadow-lg shadow-pink-500/20">
              <span className="text-white">B</span>
            </div>
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">BibiGPT</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-300">
            <a className="hover:text-white">探索</a>
            <a className="hover:text-white">价格</a>
            <a className="hover:text-white">博客</a>
            <a className="px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/5">注册 / 登录</a>
          </div>
          <button className="md:hidden text-white" onClick={() => setMenu(!menu)}>{menu ? <X/> : <Menu/>}</button>
        </div>
        {menu && (
          <div className="md:hidden bg-[#0a0a0a] border-b border-white/10 p-6 flex flex-col gap-4">
            <a className="text-gray-300 hover:text-white py-2">探索</a>
            <a className="text-gray-300 hover:text-white py-2">价格</a>
            <a className="text-gray-300 hover:text-white py-2">博客</a>
            <button className="w-full py-3 rounded-xl bg-pink-600 font-bold text-white">登录</button>
          </div>
        )}
      </nav>
      <main className="relative z-10 pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 lg:gap-20 items-center mb-32">
          <div className="space-y-8 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-pink-500/10 border border-pink-500/20 text-pink-400 text-xs font-bold uppercase tracking-wider">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-pink-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-pink-500"></span>
              </span>
              v1 预览
            </div>
            <h1 className="text-5xl lg:text-7xl font-extrabold tracking-tight leading-[1.1]">音视频内容<br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500">AI 一键总结</span></h1>
            <p className="text-xl text-gray-400 leading-relaxed max-w-xl mx-auto lg:mx-0">支持 Bilibili、YouTube 等平台，基于字幕快速生成结构化摘要。</p>
            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
              <div className="relative w-full sm:w-96 group">
                <div className="absolute -inset-1 bg-gradient-to-r from-pink-600 to-purple-600 rounded-xl blur opacity-25"></div>
                <div className="relative flex items-center bg-[#1a1a1a] rounded-xl border border-white/10 p-1.5">
                  <div className="pl-4 text-gray-500"><Search size={20}/></div>
                  <input value={url} onChange={e=>setUrl(e.target.value)} type="text" placeholder="粘贴 Bilibili 或 YouTube 链接..." className="w-full bg-transparent border-none text-white px-4 py-3 focus:ring-0 focus:outline-none placeholder-gray-600"/>
                  <button onClick={()=>{ if(!url) return; const q = new URLSearchParams({ url, verbosity: 'standard', ts: 'false' }); router.push(`/summarize?${q.toString()}`) }} className="bg-white text-black p-3 rounded-lg font-bold">
                    <ArrowRight size={20}/>
                  </button>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-center lg:justify-start gap-6 text-gray-500 text-sm">
              <span className="flex items-center gap-1"><Check size={14} className="text-green-500"/> 免费试用</span>
              <span className="flex items-center gap-1"><Check size={14} className="text-green-500"/> 无需信用卡</span>
              <span className="flex items-center gap-1"><Check size={14} className="text-green-500"/> 隐私安全</span>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

