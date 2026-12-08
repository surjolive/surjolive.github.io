import { useEffect, useState } from 'react'
import { Download, Save, ExternalLink, Plus } from 'lucide-react'
import Seo from '../components/Seo'

function parsePublicUrl(rawUrl: string) {
  let provider = 'custom'
  let embedUrl = ''
  let id = `entry-${Date.now()}`
  try {
    const parsed = new URL(rawUrl.trim())
    if (parsed.hostname.includes('youtube.com') || parsed.hostname.includes('youtu.be')) {
      provider = 'youtube'
      let videoId = parsed.searchParams.get('v') || ''
      if (parsed.hostname === 'youtu.be') videoId = parsed.pathname.split('/').filter(Boolean)[0] || ''
      if (!videoId) {
        const parts = parsed.pathname.split('/').filter(Boolean)
        const shortsIndex = parts.indexOf('shorts')
        videoId = shortsIndex >= 0 ? parts[shortsIndex + 1] || '' : ''
      }
      if (videoId) { id = `youtube-${videoId}`; embedUrl = `https://www.youtube-nocookie.com/embed/${videoId}` }
    } else if (parsed.hostname.includes('twitch.tv')) {
      provider = 'twitch'
      const channel = parsed.pathname.split('/').filter(Boolean)[0] || ''
      if (channel) { id = `twitch-${channel}`; embedUrl = `https://player.twitch.tv/?channel=${encodeURIComponent(channel)}&parent=surjolive.github.io` }
    } else if (parsed.hostname.includes('facebook.com') || parsed.hostname.includes('fb.watch')) {
      provider = 'facebook'
      id = `facebook-${Date.now()}`
      embedUrl = `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(rawUrl.trim())}&show_text=false&width=560`
    }
  } catch { return { provider, embedUrl, id, available: false } }
  return { provider, embedUrl, id, available: Boolean(embedUrl) }
}

export default function AdminPage() {
  const [draft, setDraft] = useState(() => localStorage.getItem('surjo-catalog-draft') || '')
  const [saved, setSaved] = useState('')
  const [catalog, setCatalog] = useState('')
  const [mediaUrl, setMediaUrl] = useState('')
  const [mediaTitle, setMediaTitle] = useState('')
  const [mediaType, setMediaType] = useState('Video')
  useEffect(() => { fetch('/data/videos.json').then((res) => res.text()).then(setCatalog).catch(() => setCatalog('[]')) }, [])
  const save = (event: React.FormEvent) => { event.preventDefault(); localStorage.setItem('surjo-catalog-draft', draft); setSaved('Draft saved locally') }
  const generateEntry = (event: React.FormEvent) => {
    event.preventDefault()
    const parsed = parsePublicUrl(mediaUrl)
    const isShort = mediaType === 'Short'
    const entry = {
      id: parsed.id,
      title: mediaTitle.trim() || 'Untitled public catalog entry',
      description: `${mediaType} submitted for repository catalog review.`,
      thumbnail: '/logo.png',
      category: isShort ? 'Highlights' : 'Gaming',
      tags: [parsed.provider, mediaType, 'Gaming', ...(isShort ? ['Shorts'] : [])],
      provider: parsed.provider,
      embedUrl: parsed.embedUrl,
      externalUrl: mediaUrl.trim(),
      available: parsed.available,
      publishedAt: new Date().toISOString().slice(0, 10),
      creator: 'SURJO LIVE',
      duration: '',
      type: isShort ? 'short' : mediaType.toLowerCase(),
    }
    const json = JSON.stringify([entry], null, 2)
    setDraft(json)
    localStorage.setItem('surjo-catalog-draft', json)
    setSaved(parsed.available ? 'Playable entry generated locally' : 'Entry generated as unavailable for manual verification')
  }
  const download = () => {
    const blob = new Blob([catalog], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const anchor = document.createElement('a'); anchor.href = url; anchor.download = 'videos.json'; anchor.click(); URL.revokeObjectURL(url)
  }
  const issueUrl = `https://github.com/surjolive/surjolive.github.io/issues/new?title=${encodeURIComponent('Catalog draft: SURJO LIVE')}&body=${encodeURIComponent(`Repository catalog draft\n\n${draft || 'Describe the catalog change here.'}\n\nDo not include API keys or secrets.`)}`
  return <section className="page"><Seo title="Admin Dashboard" description="Truthful static repository catalog management for SURJO LIVE."/><div className="page-heading"><div><span className="eyebrow">Static publishing / Admin</span><h1>Catalog Admin</h1></div><p>No fake login or secret collection.</p></div><div className="admin-notice"><strong>GitHub Pages is static</strong><p>This page cannot authenticate users or write to the repository in the browser. Catalog changes belong in <code>public/data/*.json</code>, committed through GitHub.</p></div><div className="admin-grid"><form onSubmit={generateEntry}><h2>Add public media</h2><label htmlFor="media-url">Public video or live URL</label><input id="media-url" type="url" required value={mediaUrl} onChange={(event) => setMediaUrl(event.target.value)} placeholder="YouTube, Facebook, or Twitch URL"/><label htmlFor="media-title">Title</label><input id="media-title" value={mediaTitle} onChange={(event) => setMediaTitle(event.target.value)} placeholder="Public catalog title"/><label htmlFor="media-type">Type</label><select id="media-type" value={mediaType} onChange={(event) => setMediaType(event.target.value)}><option>Video</option><option>Short</option><option>Live</option></select><button className="button primary" type="submit"><Plus/>Generate entry</button></form><form onSubmit={save}><label htmlFor="draft">Catalog draft</label><textarea id="draft" value={draft} onChange={(event) => setDraft(event.target.value)} placeholder="Describe the content change and verified public URLs…"/><div className="admin-actions"><button className="button primary" type="submit"><Save/>Save draft</button><a className="button secondary" href={issueUrl} target="_blank" rel="noreferrer"><ExternalLink/>Open GitHub issue</a><button className="button secondary" type="button" onClick={download}><Download/>Download videos JSON</button></div>{saved&&<p className="saved-note">{saved}</p>}</form><aside><h2>Repository workflow</h2><ol><li>Edit JSON in the repository.</li><li>Run the catalog validator.</li><li>Commit and push to <code>main</code>.</li><li>GitHub Pages deploys the static files.</li></ol><p><strong>Never place API keys in frontend code or JSON.</strong></p></aside></div></section>
}
