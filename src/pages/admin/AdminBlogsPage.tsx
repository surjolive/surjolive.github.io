import { useState } from 'react'
import { Download, ExternalLink, Save } from 'lucide-react'
import Seo from '../../components/Seo'
import useCatalog from '../../hooks/useCatalog'
import type { BlogPost } from '../../types'

export default function AdminBlogsPage() {
  const { data: posts } = useCatalog<BlogPost[]>('blogs')
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [body, setBody] = useState('')
  const [draft, setDraft] = useState(() => localStorage.getItem('surjo-blog-draft') || '')
  const [notice, setNotice] = useState('')

  const createDraft = (event: React.FormEvent) => {
    event.preventDefault()
    const slug = title.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
    if (!slug || !description.trim() || !body.trim()) {
      setNotice('Add a title, description, and story text first.')
      return
    }
    const entry: BlogPost = {
      slug,
      title: title.trim(),
      description: description.trim(),
      publishedAt: new Date().toISOString().slice(0, 10),
      author: 'SURJO LIVE',
      category: 'Creator update',
      sections: [{ heading: title.trim(), body: body.trim() }],
    }
    const next = JSON.stringify([entry, ...(posts || []).filter((post) => post.slug !== slug)], null, 2)
    setDraft(next)
    localStorage.setItem('surjo-blog-draft', next)
    setNotice('Story draft saved in this browser. Review it before publishing.')
  }

  const downloadDraft = () => {
    const blob = new Blob([draft || '[]'], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const anchor = document.createElement('a')
    anchor.href = url
    anchor.download = 'blogs.json'
    anchor.click()
    URL.revokeObjectURL(url)
  }

  const issueUrl = `https://github.com/surjolive/surjolive.github.io/issues/new?title=${encodeURIComponent('Blog draft: SURJO LIVE')}&body=${encodeURIComponent(`Review this blog catalog draft:\n\n${draft || 'Create a story draft first.'}`)}`

  return <div className="admin-editor">
    <Seo title="Story Drafts" description="Draft and prepare SURJO LIVE blog stories." canonicalPath="/admin/blogs" />
    <div className="admin-subheading"><div><span className="eyebrow">Publishing</span><h2>Story drafts</h2></div><p>{posts?.length ?? 0} published stories</p></div>
    <form className="admin-form" onSubmit={createDraft}>
      <label htmlFor="blog-title">Title</label>
      <input id="blog-title" value={title} onChange={(event) => setTitle(event.target.value)} placeholder="Story title" required />
      <label htmlFor="blog-description">Search description</label>
      <input id="blog-description" value={description} onChange={(event) => setDescription(event.target.value)} maxLength={180} placeholder="A concise summary for search and sharing" required />
      <label htmlFor="blog-body">Story text</label>
      <textarea id="blog-body" value={body} onChange={(event) => setBody(event.target.value)} placeholder="Write one section of story text" required />
      <button className="button primary" type="submit"><Save size={17} />Save local draft</button>
    </form>
    <label className="draft-label" htmlFor="blog-json">Draft JSON</label>
    <textarea id="blog-json" className="draft-json" value={draft} onChange={(event) => setDraft(event.target.value)} placeholder="Generated blog data appears here" />
    <div className="admin-actions">
      <button className="button secondary" type="button" onClick={downloadDraft}><Download size={17} />Download blogs JSON</button>
      <a className="button secondary" href={issueUrl} target="_blank" rel="noreferrer"><ExternalLink size={17} />Open review issue</a>
    </div>
    {notice && <p className="saved-note" role="status">{notice}</p>}
  </div>
}
