import { Link } from 'react-router-dom'
import { Play } from 'lucide-react'
import type { CatalogItem } from '../types'

export default function VideoCard({ item }: { item: CatalogItem }) {
  return <article className="video-card">
    <Link to={`/watch/${item.id}`} className="card-media">
      <img src={item.thumbnail} alt="" loading="lazy" />
      <span className="play-button"><Play fill="currentColor" /></span>
      {item.duration && <span className="duration">{item.duration}</span>}
      {!item.available && <span className="status">Source unavailable</span>}
    </Link>
    <div className="card-body">
      <span className="category-tag">{item.category}</span>
      <h3><Link to={`/watch/${item.id}`}>{item.title}</Link></h3>
      <p>{item.creator || 'SURJO LIVE'}</p>
    </div>
  </article>
}
