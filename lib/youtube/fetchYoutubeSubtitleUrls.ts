export async function fetchYoutubeSubtitleUrls(videoId: string) {
  const langs = ['zh-Hans', 'zh-Hant', 'zh', 'en']
  const urls = langs.map(l => `https://www.youtube.com/api/timedtext?v=${videoId}&lang=${l}&fmt=json3`)
  return urls
}

