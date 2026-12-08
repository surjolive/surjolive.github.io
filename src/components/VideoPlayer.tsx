import { lazy, Suspense } from 'react'
import type { CatalogItem } from '../types'

const YouTubeEmbed = lazy(async () => {
  const { default: Component } = await import('./players/YouTubeEmbed')
  return { default: Component }
})
const TwitchEmbed = lazy(async () => {
  const { default: Component } = await import('./players/TwitchEmbed')
  return { default: Component }
})
const FacebookEmbed = lazy(async () => {
  const { default: Component } = await import('./players/FacebookEmbed')
  return { default: Component }
})

export default function VideoPlayer({ item, short = false }: { item: CatalogItem; short?: boolean }) {
  if (!item.available || !item.embedUrl) return <div className={`player unavailable ${short ? 'short-player' : ''}`}><strong>Playback unavailable</strong><span>This catalog entry has not been linked to an embeddable public source yet.</span><a href={item.externalUrl} target="_blank" rel="noreferrer">Open source</a></div>
  return <div className={`player ${short ? 'short-player' : ''}`}><Suspense fallback={<div className="player-loading">Loading player…</div>}>
    {item.provider === 'youtube' && <YouTubeEmbed url={item.embedUrl} title={item.title}/>} 
    {item.provider === 'twitch' && <TwitchEmbed url={item.embedUrl} title={item.title}/>} 
    {item.provider === 'facebook' && <FacebookEmbed url={item.embedUrl} title={item.title}/>} 
  </Suspense></div>
}
