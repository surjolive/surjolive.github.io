import { Link, useParams } from 'react-router-dom'
import { ArrowRight, CalendarDays, ExternalLink, Newspaper } from 'lucide-react'
import Seo from '../components/Seo'
import useCatalog from '../hooks/useCatalog'
import type { BlogPost } from '../types'

function formatDate(value: string) {
  return new Intl.DateTimeFormat('en', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(`${value}T00:00:00Z`))
}

export function BlogIndexPage() {
  const { data: posts, loading, error } = useCatalog<BlogPost[]>('blogs')

  return <section className="page blog-page">
    <Seo title="Stories" description="News, creator notes, and project stories from SURJO LIVE." canonicalPath="/blog/" />
    <div className="page-heading">
      <div><span className="eyebrow">SURJO LIVE / Journal</span><h1>Stories</h1></div>
      <p>Gaming, creator updates, and projects from Bangladesh.</p>
    </div>
    {loading && <div className="loading-grid">{[1, 2, 3].map((item) => <div className="skeleton" key={item} />)}</div>}
    {error && <div className="error-state"><strong>Stories unavailable</strong><p>{error}</p></div>}
    {!loading && !error && <div className="blog-grid">{(posts || []).map((post) => <article className="blog-card" key={post.slug}>
      <div className="blog-card-mark"><Newspaper aria-hidden="true" /><span>{post.category}</span></div>
      <div className="blog-card-content">
        <p className="blog-date"><CalendarDays size={15} />{formatDate(post.publishedAt)}</p>
        <h2><Link to={`/blog/${post.slug}`}>{post.title}</Link></h2>
        <p>{post.description}</p>
        <Link className="blog-read-link" to={`/blog/${post.slug}`}>Read story <ArrowRight size={16} /></Link>
      </div>
    </article>)}</div>}
  </section>
}

export function BlogArticlePage() {
  const { slug = '' } = useParams()
  const { data: posts, loading, error } = useCatalog<BlogPost[]>('blogs')
  const post = posts?.find((item) => item.slug === slug)

  if (loading) return <section className="page"><div className="player-loading-page">Loading story…</div></section>
  if (error) return <section className="page"><div className="error-state"><strong>Story unavailable</strong><p>{error}</p></div></section>
  if (!post) return <section className="page"><Seo title="Story not found" description="This SURJO LIVE story could not be found." canonicalPath="/blog/" /><div className="error-state"><strong>Story not found</strong><p>This article may have moved or been removed.</p><Link className="button secondary" to="/blog">Browse stories</Link></div></section>

  return <article className="page blog-article">
    <Seo title={post.title} description={post.description} canonicalPath={`/blog/${post.slug}/`} type="article" publishedAt={post.publishedAt} />
    <Link className="blog-back-link" to="/blog"><ArrowRight size={16} /> All stories</Link>
    <header className="blog-article-header">
      <span className="eyebrow">{post.category}</span>
      <h1>{post.title}</h1>
      <p>{post.description}</p>
      <div className="blog-byline"><span>{post.author}</span><span><CalendarDays size={15} />{formatDate(post.publishedAt)}</span></div>
    </header>
    <div className="blog-article-body">{post.sections.map((section) => <section key={section.heading}>
      <h2>{section.heading}</h2><p>{section.body}</p>
    </section>)}</div>
    <aside className="blog-article-cta">
      <div><span className="eyebrow">Watch and follow</span><h2>Join SURJO LIVE</h2><p>Find the latest uploads and official community links.</p></div>
      <a className="button primary" href="https://www.youtube.com/@issurjolive" target="_blank" rel="noreferrer">Open YouTube <ExternalLink size={16} /></a>
    </aside>
  </article>
}
