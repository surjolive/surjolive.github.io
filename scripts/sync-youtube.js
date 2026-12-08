import fs from 'node:fs'
import path from 'node:path'

const key = process.env.YOUTUBE_API_KEY
if (!key) { console.error('YOUTUBE_API_KEY is required'); process.exit(1) }

const channelHandle = 'issurjolive'
const channelUrl = `https://www.googleapis.com/youtube/v3/channels?part=contentDetails&forHandle=${encodeURIComponent(channelHandle)}&key=${encodeURIComponent(key)}`
const channelResponse = await fetch(channelUrl)
if (!channelResponse.ok) throw new Error(`YouTube channels API returned ${channelResponse.status}`)
const channelPayload = await channelResponse.json()
const uploadsId = channelPayload.items?.[0]?.contentDetails?.relatedPlaylists?.uploads
if (!uploadsId) throw new Error('Official channel uploads playlist was not found')

const playlistUrl = `https://www.googleapis.com/youtube/v3/playlistItems?part=snippet&playlistId=${encodeURIComponent(uploadsId)}&maxResults=50&key=${encodeURIComponent(key)}`
const playlistResponse = await fetch(playlistUrl)
if (!playlistResponse.ok) throw new Error(`YouTube playlist API returned ${playlistResponse.status}`)
const payload = await playlistResponse.json()
if (!Array.isArray(payload.items)) throw new Error('Unexpected YouTube API response')

const target = path.join(process.cwd(), 'public', 'data', 'videos.json')
const existing = JSON.parse(fs.readFileSync(target, 'utf8'))
const synced = payload.items.map((item) => {
  const videoId = item.snippet?.resourceId?.videoId
  return {
    id: videoId,
    title: item.snippet?.title,
    description: item.snippet?.description || '',
    thumbnail: item.snippet?.thumbnails?.high?.url || '/logo.png',
    category: 'Gaming',
    tags: ['SURJO LIVE'],
    provider: 'youtube',
    embedUrl: `https://www.youtube.com/embed/${videoId}`,
    externalUrl: `https://www.youtube.com/watch?v=${videoId}`,
    available: true,
    publishedAt: item.snippet?.publishedAt?.slice(0, 10) || '1970-01-01',
    creator: 'SURJO LIVE'
  }
}).filter((item) => item.id)

const preserved = existing.filter((item) => !synced.some((entry) => entry.id === item.id))
fs.writeFileSync(target, `${JSON.stringify([...synced, ...preserved], null, 2)}\n`)
console.log(`Synced ${synced.length} YouTube videos; preserved ${preserved.length} existing entries`)
