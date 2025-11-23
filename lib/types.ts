export enum VideoService {
  Bilibili = 'bilibili',
  YouTube = 'youtube',
  LocalVideo = 'local_video',
  LocalAudio = 'local_audio',
  Podcast = 'podcast',
  Meeting = 'meeting'
}

export type TranscriptItem = { text: string; start: number; end: number }
export type Transcript = TranscriptItem[]

export type SummaryVerbosity = 'concise' | 'standard' | 'detailed'

export type SummaryPoint = { text: string; timestamp?: string }
export type SummarySection = { title: string; points: SummaryPoint[] }
export type SummaryResult = { sections: SummarySection[]; qa: string[] }

