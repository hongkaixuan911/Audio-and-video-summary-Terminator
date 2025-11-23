type ChatMessage = { role: 'system' | 'user' | 'assistant'; content: string }

export async function doubaoChat(messages: ChatMessage[], stream: boolean) {
  const apiBase = process.env.ARK_API_BASE || 'https://ark.cn-beijing.volces.com/api/v3/chat/completions'
  const apiKey = process.env.ARK_API_KEY || ''
  const model = process.env.ARK_MODEL_ID || ''
  const body = { model, messages, stream }
  if (!apiKey || !model) {
    const mock = {
      choices: [
        {
          message: {
            content: JSON.stringify({
              sections: [
                { title: '示例章节', points: [ { text: '示例要点', timestamp: '00:00' } ] }
              ],
              qa: [ '示例问题一', '示例问题二' ]
            })
          }
        }
      ]
    }
    return new Response(JSON.stringify(mock), { status: 200, headers: { 'Content-Type': 'application/json' } })
  }
  const r = await fetch(apiBase, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`
    },
    body: JSON.stringify(body)
  })
  return r
}
