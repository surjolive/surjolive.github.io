import { Link } from 'react-router-dom'
import { ArrowRight, Play, Radio, Users, Trophy, Zap, Flame, Gamepad2, Sparkles, Bell } from 'lucide-react'
import Seo from '../components/Seo'
import useCatalog from '../hooks/useCatalog'
import type { CatalogItem } from '../types'
import VideoCard from '../components/VideoCard'

const games = [
  { name: 'Free Fire', style: 'fire' },
  { name: 'GTA V', style: 'city' },
  { name: 'Minecraft', style: 'block' },
  { name: 'PUBG', style: 'battle' },
]

export default function HomePage() {
  const { data: videos } = useCatalog<CatalogItem[]>('videos')
  const featuredVideos = [
    ...(videos || []).filter((item) => item.type === 'video').slice(0, 2),
    ...(videos || []).filter((item) => item.type === 'short').slice(0, 1),
  ]

  return <>
    <Seo title="Gaming, streams and creator content" description="SURJO LIVE gaming, live streams, videos, esports, creators, and community from Bangladesh." />
    <section className="hero-panel">
      <div className="hero-grid" />
      <div className="hero-copy">
        <span className="live-label"><i /> SURJO LIVE / Gaming network</span>
        <h1>PLAY.<br/><em>STREAM.</em><br/>DOMINATE.</h1>
        <p>Enter the SURJO LIVE arena for gaming content, creator stories, community moments, and the next big match.</p>
        <div className="hero-actions">
          <Link className="button primary" to="/live"><Radio fill="currentColor" />Official streams</Link>
          <Link className="button secondary" to="/explore">Explore the arena<ArrowRight /></Link>
        </div>
      </div>
      <div className="hero-mark"><span className="hero-glow" /><img src="/logo.png" alt="SURJO LIVE logo" /><span>SL / 001</span></div>
    </section>

    <section className="ticker" aria-label="Platform highlights">
      <div><span>FREE FIRE</span><b>•</b><span>GTA V</span><b>•</b><span>MINECRAFT</span><b>•</b><span>PUBG</span><b>•</b><span>ESPORTS</span><b>•</b><span>COMMUNITY</span></div>
    </section>

    <section className="page home-media-section">
      <div className="section-heading"><div><span className="eyebrow">From the channel</span><h2>Recent uploads</h2></div><Link to="/videos">All videos <ArrowRight /></Link></div>
      {featuredVideos.length > 0 ? <div className="home-video-grid">{featuredVideos.map((item) => <VideoCard item={item} key={item.id} />)}</div> : <a className="home-channel-link" href="https://www.youtube.com/@issurjolive/videos" target="_blank" rel="noreferrer">Browse the official YouTube channel <ArrowRight /></a>}
    </section>

    <section className="page home-section">
      <div className="section-heading"><div><span className="eyebrow">Choose your lane</span><h2>Inside the arena</h2></div><Link to="/explore">Open explorer <ArrowRight /></Link></div>
      <div className="arena-grid">
        <Link className="arena-card arena-featured" to="/live"><div className="arena-icon"><Radio /></div><span className="arena-index">01</span><p>Live destinations</p><h3>Find official streams</h3><div className="arena-link">Go live <ArrowRight /></div></Link>
        <Link className="arena-card" to="/videos"><div className="arena-icon"><Play /></div><span className="arena-index">02</span><p>Video library</p><h3>Watch and discover</h3><div className="arena-link">Browse <ArrowRight /></div></Link>
        <Link className="arena-card" to="/shorts"><div className="arena-icon"><Zap /></div><span className="arena-index">03</span><p>Short-form action</p><h3>Fast gaming moments</h3><div className="arena-link">Enter shorts <ArrowRight /></div></Link>
      </div>
    </section>

    <section className="page game-section">
      <div className="section-heading"><div><span className="eyebrow">Popular worlds</span><h2>Play your game</h2></div><Link to="/games">All games <ArrowRight /></Link></div>
      <div className="game-home-grid">
        {games.map((game, index) => <Link className={`game-home-card ${game.style}`} to={`/explore?q=${encodeURIComponent(game.name)}`} key={game.name}><span>0{index + 1}</span><Gamepad2 /><h3>{game.name}</h3><b>Explore <ArrowRight /></b></Link>)}
      </div>
    </section>

    <section className="page creator-section">
      <div className="creator-feature">
        <div className="creator-art"><img src="/logo.png" alt="SURJO LIVE creator profile" /><span className="creator-ring" /></div>
        <div className="creator-copy"><span className="eyebrow">Featured creator</span><h2>SURJO LIVE</h2><p>Gaming content, community interaction, development projects, and highlights from Bangladesh.</p><div className="creator-actions"><Link className="button primary" to="/creator/surjo-live">View profile <Users /></Link><Link className="button secondary" to="/community"><Bell />Join community</Link></div></div>
      </div>
    </section>

    <section className="page pulse-section">
      <div className="section-heading"><div><span className="eyebrow">Community pulse</span><h2>Stay in the action</h2></div></div>
      <div className="pulse-grid">
        <Link to="/community"><Trophy /><span>Events</span><h3>Tournaments & meetups</h3><p>Find announcements and community plans.</p></Link>
        <Link to="/trending"><Flame /><span>Discover</span><h3>Trending now</h3><p>Sort the catalog and find new content.</p></Link>
        <Link to="/explore"><Sparkles /><span>Explore</span><h3>Smart discovery</h3><p>Search videos, creators, games, and categories.</p></Link>
      </div>
    </section>

    <section className="signal-strip">
      <div><Radio /><span><small>OFFICIAL CHANNELS</small><strong>Verified social destinations</strong></span></div>
      <Link to="/community"><Users /><span><small>COMMUNITY</small><strong>Join SURJO LIVE</strong></span></Link>
    </section>
  </>
}
