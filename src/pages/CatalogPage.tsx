import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import useCatalog from '../hooks/useCatalog'
import { filterItems } from '../services/catalog'
import type { CatalogItem } from '../types'
import VideoCard from '../components/VideoCard'
import Seo from '../components/Seo'
import { ExternalLink } from 'lucide-react'

export default function CatalogPage({ title, source = 'videos', description }: { title: string; source?: string; description: string }) {
  const { data, loading, error } = useCatalog<CatalogItem[]>(source)
  const [params, setParams] = useSearchParams()
  const [category, setCategory] = useState(params.get('category') || 'All')
  const [sort, setSort] = useState('Newest')
  const query = params.get('q') || ''
  const items = useMemo(() => filterItems(data || [], query, category, sort), [data, query, category, sort])
  const updateQuery = (value: string) => setParams(value ? { q: value } : {})

  return <section className="page">
    <Seo title={title} description={description}/>
    <div className="page-heading"><div><span className="eyebrow">SURJO LIVE / {title}</span><h1>{title}</h1></div><p>{description}</p></div>
    {(title === 'Videos' || title === 'Live') && <a className="catalog-channel-link" href={`https://www.youtube.com/@issurjolive/${title === 'Live' ? 'streams' : 'videos'}`} target="_blank" rel="noreferrer">Open official YouTube {title === 'Live' ? 'streams' : 'videos'} <ExternalLink size={16} /></a>}
    <div className="catalog-tools">
      <input value={query} onChange={(event) => updateQuery(event.target.value)} placeholder="Filter catalog" aria-label="Filter catalog" />
      <select value={category} onChange={(event) => setCategory(event.target.value)} aria-label="Category">{['All','Gaming','Highlights','Community','Live'].map((item) => <option key={item}>{item}</option>)}</select>
      <select value={sort} onChange={(event) => setSort(event.target.value)} aria-label="Sort"><option>Newest</option><option>Title</option><option>Available</option></select>
    </div>
    {loading && <div className="loading-grid">{[1,2,3,4].map((item) => <div className="skeleton" key={item}/>)}</div>}
    {error && <div className="error-state"><strong>Catalog unavailable</strong><p>{error}</p></div>}
    {!loading && !error && <div className="video-grid">{items.map((item) => <VideoCard item={item} key={item.id}/>)}</div>}
  </section>
}
