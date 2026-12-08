import { Link } from 'react-router-dom'
import { ExternalLink, Film, Play } from 'lucide-react'
import type { CatalogItem } from '../types'

export default function VideoCard({ item }: { item: CatalogItem }) {
  const isShort = item.type === 'short' || item.tags.some((tag) => tag.toLowerCase() === 'shorts')
  return <article className="video-card">
    <Link to={`/watch/${item.id}`} className="card-media">
      <img src={item.thumbnail} alt="" loading="lazy" />
      <span className="play-button"><Play fill="currentColor" /></span>
      {item.duration && <span className="duration">{item.duration}</span>}
      {isShort && <span className="short-badge"><Film size={13} />Short</span>}
      {!item.available && <span className="status">Source unavailable</span>}
    </Link>
    <div className="card-body">
      <span className="category-tag">{item.category}</span>
      <h3><Link to={`/watch/${item.id}`}>{item.title}</Link></h3>
      <p>{item.creator || 'SURJO LIVE'}</p>
      {item.externalUrl && <a className="video-source-link" href={item.externalUrl} target="_blank" rel="noreferrer">Open on YouTube <ExternalLink size={14} /></a>}
    </div>
  </article>
}
