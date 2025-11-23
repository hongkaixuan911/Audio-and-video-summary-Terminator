import React, { Suspense } from 'react'
import SummarizeClient from './SummarizeClient'

export default function Page({ searchParams }: { searchParams: { url?: string; verbosity?: string; ts?: string } }) {
  const initialUrl = searchParams?.url || ''
  const initialVerbosity = (searchParams?.verbosity as 'concise'|'standard'|'detailed') || 'standard'
  const initialIncludeTs = searchParams?.ts === 'true'
  return (
    <Suspense fallback={<div className="flex h-screen w-full bg-[#050505] text-gray-400 items-center justify-center">加载中...</div>}>
      <SummarizeClient initialUrl={initialUrl} initialVerbosity={initialVerbosity} initialIncludeTs={initialIncludeTs} />
    </Suspense>
  )
}

