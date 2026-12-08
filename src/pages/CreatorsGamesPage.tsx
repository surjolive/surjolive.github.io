import { Link } from 'react-router-dom'
import useCatalog from '../hooks/useCatalog'
import type { Creator, Game } from '../types'
import Seo from '../components/Seo'

export function CreatorsPage() {
  const { data, loading, error } = useCatalog<Creator[]>('creators')
  return <section className="page"><Seo title="Creators" description="Creator profiles for SURJO LIVE."/><div className="page-heading"><div><span className="eyebrow">SURJO LIVE / Creators</span><h1>Creators</h1></div></div>{loading&&<div className="loading-grid"><div className="skeleton"/></div>}{error&&<div className="error-state">{error}</div>}<div className="creator-grid">{data?.map((creator)=><Link className="creator-card" key={creator.id} to={`/creator/${creator.id}`}><img src={creator.avatar} alt=""/><div><span>{creator.handle}</span><h2>{creator.name}</h2><p>{creator.bio}</p></div></Link>)}</div></section>
}

export function CreatorProfilePage({ id }: { id: string }) {
  const { data, loading } = useCatalog<Creator[]>('creators')
  const creator = data?.find((item) => item.id === id)
  return <section className="page"><Seo title={creator?.name || 'Creator'} description={creator?.bio || 'SURJO LIVE creator profile.'}/>{loading&&<div className="loading-grid"><div className="skeleton"/></div>}{creator&&<div className="profile-hero"><img src={creator.avatar} alt={creator.name}/><div><span>{creator.handle}</span><h1>{creator.name}</h1><p>{creator.bio}</p><a className="button primary" href={creator.externalUrl} target="_blank" rel="noreferrer">Official channel</a></div></div>}</section>
}

export function GamesPage() {
  const { data, loading, error } = useCatalog<Game[]>('games')
  return <section className="page"><Seo title="Games" description="Games in the SURJO LIVE gaming catalog."/><div className="page-heading"><div><span className="eyebrow">SURJO LIVE / Games</span><h1>Games</h1></div></div>{loading&&<div className="loading-grid"><div className="skeleton"/></div>}{error&&<div className="error-state">{error}</div>}<div className="game-grid">{data?.map((game)=><a href={game.externalUrl} target="_blank" rel="noreferrer" key={game.id}><img src={game.thumbnail} alt=""/><div><h2>{game.name}</h2><p>{game.description}</p></div></a>)}</div></section>
}
