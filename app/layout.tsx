import './globals.css'
import React from 'react'

export const metadata = {
  title: 'BibiGPT Summarizer',
  description: 'Audio/Video AI summarizer'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <body className="min-h-screen bg-[#0a0a0a] text-white">{children}</body>
    </html>
  )
}

