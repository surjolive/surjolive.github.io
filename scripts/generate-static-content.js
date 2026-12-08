import fs from 'node:fs'
import path from 'node:path'

const root = process.cwd()
const dist = path.join(root, 'dist')
const baseUrl = 'https://surjolive.github.io'
const templatePath = path.join(dist, 'index.html')
const sitemapPath = path.join(dist, 'sitemap.xml')
const blogsPath = path.join(root, 'public', 'data', 'blogs.json')

if (!fs.existsSync(templatePath)) throw new Error('dist/index.html was not generated')
const template = fs.readFileSync(templatePath, 'utf8')
const posts = JSON.parse(fs.readFileSync(blogsPath, 'utf8'))

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character])
}

function escapeXml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' })[character])
}

function replaceMeta(html, attribute, key, content) {
  const selector = new RegExp(`<meta\\s+[^>]*${attribute}="${key}"[^>]*>`, 'i')
  const meta = `<meta ${attribute}="${key}" content="${escapeHtml(content)}" />`
  return selector.test(html) ? html.replace(selector, meta) : html.replace('</head>', `  ${meta}\n  </head>`)
}

function buildPage({ title, description, canonical, schema, publishedAt }) {
  let html = template.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(title)} | SURJO LIVE</title>`)
  html = replaceMeta(html, 'name', 'description', description)
  html = replaceMeta(html, 'property', 'og:title', `${title} | SURJO LIVE`)
  html = replaceMeta(html, 'property', 'og:description', description)
  html = replaceMeta(html, 'property', 'og:type', publishedAt ? 'article' : 'website')
  html = replaceMeta(html, 'property', 'og:url', canonical)
  html = replaceMeta(html, 'name', 'twitter:title', `${title} | SURJO LIVE`)
  html = replaceMeta(html, 'name', 'twitter:description', description)
  html = html.replace(/<link\s+rel="canonical"[^>]*>/i, `<link rel="canonical" href="${escapeHtml(canonical)}" />`)
  if (publishedAt) html = replaceMeta(html, 'property', 'article:published_time', new Date(`${publishedAt}T00:00:00Z`).toISOString())
  const schemaTag = `<script type="application/ld+json">${JSON.stringify(schema).replace(/</g, '\\u003c')}</script>`
  return html.replace('</head>', `  ${schemaTag}\n  </head>`)
}

const indexHtml = buildPage({
  title: 'Stories',
  description: 'News, creator notes, and project stories from SURJO LIVE.',
  canonical: `${baseUrl}/blog/`,
  schema: { '@context': 'https://schema.org', '@type': 'Blog', name: 'SURJO LIVE Stories', url: `${baseUrl}/blog` },
})
fs.mkdirSync(path.join(dist, 'blog'), { recursive: true })
fs.writeFileSync(path.join(dist, 'blog', 'index.html'), indexHtml)

for (const post of posts) {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(post.slug)) throw new Error(`Invalid blog slug: ${post.slug}`)
  const canonical = `${baseUrl}/blog/${post.slug}/`
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.description,
    datePublished: new Date(`${post.publishedAt}T00:00:00Z`).toISOString(),
    author: { '@type': 'Person', name: post.author },
    mainEntityOfPage: canonical,
    publisher: { '@type': 'Organization', name: 'SURJO LIVE', logo: `${baseUrl}/logo.png` },
  }
  const postDirectory = path.join(dist, 'blog', post.slug)
  fs.mkdirSync(postDirectory, { recursive: true })
  fs.writeFileSync(path.join(postDirectory, 'index.html'), buildPage({
    title: post.title,
    description: post.description,
    canonical,
    schema,
    publishedAt: post.publishedAt,
  }))
}

if (fs.existsSync(sitemapPath)) {
  const sitemap = fs.readFileSync(sitemapPath, 'utf8')
  const blogUrls = [`${baseUrl}/blog/`, ...posts.map((post) => `${baseUrl}/blog/${post.slug}/`)]
    .map((url) => `  <url><loc>${escapeXml(url)}</loc></url>`)
    .join('\n')
  fs.writeFileSync(sitemapPath, sitemap.replace('</urlset>', `${blogUrls}\n</urlset>`))
}

console.log(`Generated SEO pages for blog index and ${posts.length} articles`)
