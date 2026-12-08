import { useEffect } from 'react'

type SeoProps = {
  title: string
  description: string
  canonicalPath?: string
  type?: 'website' | 'article'
  publishedAt?: string
}

function setMeta(attribute: 'name' | 'property', key: string, value: string) {
  let meta = document.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`)
  if (!meta) {
    meta = document.createElement('meta')
    meta.setAttribute(attribute, key)
    document.head.appendChild(meta)
  }
  meta.content = value
  return meta
}

export default function Seo({ title, description, canonicalPath, type = 'website', publishedAt }: SeoProps) {
  useEffect(() => {
    const fullTitle = `${title} | SURJO LIVE`
    const canonicalUrl = new URL(canonicalPath || window.location.pathname, 'https://surjolive.github.io').href
    document.title = fullTitle
    setMeta('name', 'description', description)
    setMeta('property', 'og:title', fullTitle)
    setMeta('property', 'og:description', description)
    setMeta('property', 'og:type', type)
    setMeta('property', 'og:url', canonicalUrl)
    setMeta('name', 'twitter:title', fullTitle)
    setMeta('name', 'twitter:description', description)

    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.rel = 'canonical'
      document.head.appendChild(canonical)
    }
    canonical.href = canonicalUrl

    const publishedMeta = document.querySelector<HTMLMetaElement>('meta[property="article:published_time"]')
    if (publishedAt) setMeta('property', 'article:published_time', new Date(`${publishedAt}T00:00:00Z`).toISOString())
    else publishedMeta?.remove()
  }, [title, description, canonicalPath, type, publishedAt])
  return null
}
