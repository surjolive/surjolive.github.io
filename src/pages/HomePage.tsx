import { Link } from 'react-router-dom'
import { ArrowRight, Play, Radio, Users } from 'lucide-react'
import useCatalog from '../hooks/useCatalog'
import type { CatalogItem } from '../types'
import VideoCard from '../components/VideoCard'
import Seo from '../components/Seo'

export default function HomePage() {
  const { data: videos, loading, error } = useCatalog<CatalogItem[]>('videos')
  return <>
    <Seo title="Gaming, streams and creator content" description="Watch SURJO LIVE gaming content, official channels, and community updates."/>
    <section className="hero-panel">
      <div className="hero-grid"></div>
      <div className="hero-copy">
        <span className="live-label"><i></i> SURJO LIVE</span>
        <h1>PLAY.<br/><em>STREAM.</em><br/>CONNECT.</h1>
        <p>Gaming, development, and creator culture from Bangladesh.</p>
        <div className="hero-actions"><Link className="button primary" to="/live"><Play fill="currentColor"/>Enter live</Link><Link className="button secondary" to="/videos">Explore videos<ArrowRight/></Link></div>
      </div>
      <div className="hero-mark"><img src="/logo.png" alt="SURJO LIVE logo"/><span>SL / 001</span></div>
    </section>
    <section className="page home-section">
      <div className="section-heading"><div><span className="eyebrow">Now watching</span><h2>Official catalog</h2></div><Link to="/videos">View all <ArrowRight/></Link></div>
      {loading && <div className="loading-grid">{[1,2,3].map((item) => <div className="skeleton" key={item}/>)}</div>}
      {error && <div className="error-state"><strong>Catalog unavailable</strong><p>{error}</p></div>}
      {videos && <div className="video-grid">{videos.slice(0, 6).map((item) => <VideoCard item={item} key={item.id}/>)}</div>}
    </section>
    <section className="signal-strip"><div><Radio/><span><small>LIVE STATUS</small><strong>Check official channel</strong></span></div><div><Users/><span><small>COMMUNITY</small><strong>Gaming culture</strong></span></div></section>
  </>
}
