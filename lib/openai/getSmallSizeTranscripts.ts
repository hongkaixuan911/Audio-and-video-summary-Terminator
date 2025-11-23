import { Transcript } from '../types'

export function getSmallSizeTranscripts(items: Transcript, limit = 8000) {
  let acc = ''
  for (const it of items) {
    if (acc.length > limit) break
    acc += `${Math.floor(it.start)} ${it.text}\n`
  }
  return acc
}

