import fs from 'node:fs'
import path from 'node:path'

const key = process.env.YOUTUBE_API_KEY
if (!key) { console.error('YOUTUBE_API_KEY is required'); process.exit(1) }

const channelHandle = 'issurjolive'
async function youtubeRequest(endpoint, params) {
  const query = new URLSearchParams({ ...params, key })
  const response = await fetch(`https://www.googleapis.com/youtube/v3/${endpoint}?${query}`)
  if (!response.ok) throw new Error(`YouTube ${endpoint} API returned ${response.status}`)
  return response.json()
}

const channelPayload = await youtubeRequest('channels', { part: 'contentDetails', forHandle: channelHandle })
const uploadsId = channelPayload.items?.[0]?.contentDetails?.relatedPlaylists?.uploads
if (!uploadsId) throw new Error('Official channel uploads playlist was not found')

const playlistItems = []
let pageToken = ''
let pagesFetched = 0
do {
  const page = await youtubeRequest('playlistItems', {
    part: 'snippet',
    playlistId: uploadsId,
    maxResults: '50',
    ...(pageToken ? { pageToken } : {}),
  })
  if (!Array.isArray(page.items)) throw new Error('Unexpected YouTube playlist response')
  playlistItems.push(...page.items)
  pageToken = page.nextPageToken || ''
  pagesFetched += 1
} while (pageToken && pagesFetched < 20)
if (pageToken) console.warn('YouTube upload sync stopped after 1,000 entries')

const videoIds = [...new Set(playlistItems.map((item) => item.snippet?.resourceId?.videoId).filter(Boolean))]
const publicVideos = []
for (let offset = 0; offset < videoIds.length; offset += 50) {
  const batch = videoIds.slice(offset, offset + 50)
  const response = await youtubeRequest('videos', {
    part: 'snippet,contentDetails,status',
    id: batch.join(','),
  })
  if (!Array.isArray(response.items)) throw new Error('Unexpected YouTube videos response')
  publicVideos.push(...response.items.filter((video) => video.status?.privacyStatus === 'public'))
}

const videosById = new Map(publicVideos.map((video) => [video.id, video]))
const target = path.join(process.cwd(), 'public', 'data', 'videos.json')
const existing = JSON.parse(fs.readFileSync(target, 'utf8'))
const curatedShortIds = new Set(existing.filter((item) => item.type === 'short').map((item) => item.id))
const synced = videoIds.map((videoId) => {
  const video = videosById.get(videoId)
  if (!video) return null
  const { snippet } = video
  const tags = snippet.tags || []
  const isShort = curatedShortIds.has(videoId) || tags.some((tag) => /^#?shorts$/i.test(tag)) || /(?:^|\s)#shorts\b/i.test(`${snippet.title || ''} ${snippet.description || ''}`)
  return {
    id: videoId,
    title: snippet.title,
    description: snippet.description || '',
    thumbnail: snippet.thumbnails?.maxres?.url || snippet.thumbnails?.high?.url || snippet.thumbnails?.medium?.url || '/logo.png',
    category: isShort ? 'Highlights' : 'Gaming',
    tags: [...new Set(['SURJO LIVE', ...tags, ...(isShort ? ['Shorts'] : [])])],
    provider: 'youtube',
    embedUrl: `https://www.youtube-nocookie.com/embed/${videoId}`,
    externalUrl: isShort ? `https://www.youtube.com/shorts/${videoId}` : `https://www.youtube.com/watch?v=${videoId}`,
    available: true,
    publishedAt: snippet.publishedAt?.slice(0, 10) || '1970-01-01',
    creator: 'SURJO LIVE',
    type: isShort ? 'short' : 'video',
  }
}).filter(Boolean)

const placeholderIds = new Set(['surjo-live-channel', 'channel-trailer', 'facebook-page'])
const preserved = existing.filter((item) => !placeholderIds.has(item.id) && !synced.some((entry) => entry.id === item.id))
fs.writeFileSync(target, `${JSON.stringify([...synced, ...preserved], null, 2)}\n`)
console.log(`Synced ${synced.length} public YouTube uploads, including ${synced.filter((item) => item.type === 'short').length} Shorts; preserved ${preserved.length} existing entries`)
