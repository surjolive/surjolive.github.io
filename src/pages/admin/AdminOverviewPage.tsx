import { Link } from 'react-router-dom'
import { ArrowRight, BookOpen, Video } from 'lucide-react'
import Seo from '../../components/Seo'
import useCatalog from '../../hooks/useCatalog'
import type { BlogPost, CatalogItem } from '../../types'

export default function AdminOverviewPage() {
  const videos = useCatalog<CatalogItem[]>('videos')
  const blogs = useCatalog<BlogPost[]>('blogs')

  return <div className="admin-overview">
    <Seo title="Studio Overview" description="Overview of the SURJO LIVE public video and story catalogs." canonicalPath="/admin" />
    <div className="admin-stat-grid">
      <div className="admin-stat"><Video aria-hidden="true" /><span>Catalog videos</span><strong>{videos.loading ? '…' : videos.data?.length ?? 0}</strong></div>
      <div className="admin-stat"><BookOpen aria-hidden="true" /><span>Published stories</span><strong>{blogs.loading ? '…' : blogs.data?.length ?? 0}</strong></div>
    </div>
    <div className="admin-shortcuts">
      <Link to="/admin/videos"><span><Video aria-hidden="true" /><strong>Manage video drafts</strong></span><ArrowRight aria-hidden="true" /></Link>
      <Link to="/admin/blogs"><span><BookOpen aria-hidden="true" /><strong>Write a story</strong></span><ArrowRight aria-hidden="true" /></Link>
    </div>
    <aside className="admin-notice">
      <strong>Static site publishing</strong>
      <p>Drafts are saved only in this browser. Download the JSON or open a GitHub issue; a maintainer must review and commit catalog changes.</p>
      <p>This public page does not provide password authentication or private storage.</p>
    </aside>
  </div>
}
