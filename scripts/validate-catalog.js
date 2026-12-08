import fs from 'node:fs'
import path from 'node:path'

const root = process.cwd()
const dataDir = path.join(root, 'public', 'data')
const required = ['videos.json','streams.json','channels.json','creators.json','games.json','categories.json','blogs.json']
let failed = false
for (const file of required) {
  const filePath = path.join(dataDir, file)
  if (!fs.existsSync(filePath)) { console.error(`Missing ${file}`); failed = true; continue }
  try {
    const data = JSON.parse(fs.readFileSync(filePath, 'utf8'))
    if (!Array.isArray(data)) throw new Error('must contain an array')
    if (file.endsWith('json') && data.length === 0) console.warn(`Warning: ${file} is empty`)
  } catch (error) { console.error(`${file}: ${error.message}`); failed = true }
}
const blogPath = path.join(dataDir, 'blogs.json')
if (fs.existsSync(blogPath)) {
  const posts = JSON.parse(fs.readFileSync(blogPath, 'utf8'))
  const slugs = new Set()
  for (const post of posts) {
    if (!post.slug || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(post.slug)) throw new Error(`Invalid blog slug: ${post.slug}`)
    if (slugs.has(post.slug)) throw new Error(`Duplicate blog slug: ${post.slug}`)
    if (!post.title || !post.description || !post.publishedAt || !Array.isArray(post.sections) || post.sections.length === 0) {
      throw new Error(`Incomplete blog metadata for ${post.slug}`)
    }
    slugs.add(post.slug)
  }
}
if (failed) process.exit(1)
console.log(`Validated ${required.length} catalog JSON files`)
