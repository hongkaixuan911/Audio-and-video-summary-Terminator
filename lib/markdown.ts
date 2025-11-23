import { SummaryResult } from './types'

export function toMarkdown(data: SummaryResult, includeTimestamps: boolean) {
  let md = ''
  md += `# 摘要\n\n`
  for (const s of data.sections) {
    md += `## ${s.title}\n`
    for (const p of s.points) {
      const ts = includeTimestamps && p.timestamp ? ` (${p.timestamp})` : ''
      md += `- ${p.text}${ts}\n`
    }
    md += `\n`
  }
  md += `## 相关提问\n`
  for (const q of data.qa) md += `- ${q}\n`
  return md
}

