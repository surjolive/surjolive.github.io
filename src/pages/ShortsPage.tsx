import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowUp, ExternalLink } from 'lucide-react'
import useCatalog from '../hooks/useCatalog'
import type { CatalogItem } from '../types'
import VideoPlayer from '../components/VideoPlayer'
import Seo from '../components/Seo'

export default function ShortsPage() {
  const { data, loading, error } = useCatalog<CatalogItem[]>('videos')
  const shorts = (data || []).filter((item) => item.type === 'short' || item.tags.some((tag) => tag.toLowerCase() === 'shorts'))
  const [index, setIndex] = useState(0)
  const move = useCallback((direction: number) => setIndex((current) => (current + direction + shorts.length) % shorts.length), [shorts.length])
  useEffect(() => {
    const key = (event: KeyboardEvent) => { if (event.key === 'ArrowUp') move(-1); if (event.key === 'ArrowDown') move(1) }
    window.addEventListener('keydown', key)
    return () => window.removeEventListener('keydown', key)
  }, [move])
  const startY = useRef(0)
  const item = shorts[index]
  return <section className="shorts-page"><Seo title="Shorts" description="Vertical SURJO LIVE short-form catalog." canonicalPath="/shorts"/><div className="shorts-heading"><div><span className="eyebrow">SURJO LIVE / Clips</span><h1>Shorts</h1></div><a href="https://www.youtube.com/@issurjolive/shorts" target="_blank" rel="noreferrer">Official YouTube Shorts <ExternalLink size={16}/></a></div><div className="shorts-stage" onTouchStart={(event) => { startY.current = event.touches[0].clientY }} onTouchEnd={(event) => { const delta = startY.current - event.changedTouches[0].clientY; if (Math.abs(delta)>40) move(delta>0 ? 1 : -1) }}>
    {loading && <div className="player-loading-page">Loading shorts…</div>}{error && <div className="error-state"><strong>Could not load shorts</strong><p>{error}</p></div>}
    {!loading && !item && <div className="empty-state"><strong>No shorts cataloged</strong><p>No public short-form entries are available yet.</p></div>}
    {item && <><VideoPlayer item={item} short/><div className="short-caption"><span>{item.category}</span><h1>{item.title}</h1><p>{item.creator || 'SURJO LIVE'}</p><a className="short-source-link" href={item.externalUrl} target="_blank" rel="noreferrer">Watch on YouTube <ExternalLink size={14}/></a></div><div className="short-nav"><button onClick={() => move(-1)} aria-label="Previous short"><ArrowUp/></button><button onClick={() => move(1)} aria-label="Next short"><ArrowDown/></button></div></>}
  </div></section>
}
