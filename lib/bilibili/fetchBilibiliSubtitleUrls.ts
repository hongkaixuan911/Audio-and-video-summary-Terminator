export async function fetchBilibiliSubtitleUrls(bvid: string) {
  const headers = {
    'Accept': 'application/json, text/plain, */*',
    'Accept-Language': 'zh-CN,zh;q=0.9,en;q=0.8'
  }
  try {
    const viewRes = await fetch(`https://api.bilibili.com/x/web-interface/view?bvid=${bvid}`, { headers, cache: 'no-store' })
    if (!viewRes.ok) return []
    const view = await viewRes.json()
    const cid = view?.data?.cid || view?.data?.pages?.[0]?.cid || 0
    if (!cid) return []
    const v2Url = `https://api.bilibili.com/x/player/v2?bvid=${bvid}&cid=${cid}&platform=html5&fnval=16`
    const v2Res = await fetch(v2Url, { headers, cache: 'no-store' })
    if (!v2Res.ok) return []
    const v2 = await v2Res.json()
    if (v2?.code && v2.code !== 0) return []
    const list = v2?.data?.subtitle?.subtitles || v2?.data?.subtitle?.list || []
    return list.map((x: any) => x.subtitle_url?.startsWith('http') ? x.subtitle_url : `https:${x.subtitle_url}`)
  } catch {
    return []
  }
}
