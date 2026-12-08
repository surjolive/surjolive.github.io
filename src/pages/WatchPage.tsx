import { useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import useCatalog from '../hooks/useCatalog'
import type { CatalogItem } from '../types'
import VideoPlayer from '../components/VideoPlayer'
import Seo from '../components/Seo'
import { addWatchHistory } from '../services/catalog'

export default function WatchPage() {
  const { id } = useParams()
  const { data: videos, loading, error } = useCatalog<CatalogItem[]>('videos')
  const item = videos?.find((entry) => entry.id === id)
  useEffect(() => { if (item) addWatchHistory(item.id) }, [item])
  return <section className="page watch-page">
    {item && <Seo title={item.title} description={item.description}/>} 
    {loading && <div className="player-loading-page">Loading watch page…</div>}
    {error && <div className="error-state"><strong>Could not load catalog</strong><p>{error}</p></div>}
    {!loading && !item && !error && <div className="error-state"><strong>Video not found</strong><Link className="button secondary" to="/videos">Browse videos</Link></div>}
    {item && <div className="watch-layout"><div><VideoPlayer item={item}/><div className="watch-meta"><span className="category-tag">{item.category}</span><h1>{item.title}</h1><p>{item.description}</p></div></div><aside><h2>Related</h2>{(videos || []).filter((entry) => entry.id !== item.id).slice(0,4).map((entry) => <Link className="related-item" key={entry.id} to={`/watch/${entry.id}`}><img src={entry.thumbnail} alt=""/><div><strong>{entry.title}</strong><span>{entry.category}</span></div></Link>)}</aside></div>}
  </section>
}
