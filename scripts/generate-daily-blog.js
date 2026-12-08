import fs from 'node:fs'
import path from 'node:path'

const now = new Date()
const publishedAt = now.toISOString().slice(0, 10)
const slug = `daily-update-${publishedAt}`
const blogsPath = path.join(process.cwd(), 'public', 'data', 'blogs.json')
const videosPath = path.join(process.cwd(), 'public', 'data', 'videos.json')

const blogs = JSON.parse(fs.readFileSync(blogsPath, 'utf8'))
if (blogs.some((blog) => blog.publishedAt === publishedAt)) {
  console.log(`Daily blog already exists for ${publishedAt}`)
  process.exit(0)
}

let latestVideo = null
if (fs.existsSync(videosPath)) {
  const videos = JSON.parse(fs.readFileSync(videosPath, 'utf8'))
  latestVideo = videos
    .filter((video) => video.available !== false && video.externalUrl)
    .sort((left, right) => String(right.publishedAt).localeCompare(String(left.publishedAt)))[0]
}

const monthName = new Intl.DateTimeFormat('en-US', { month: 'short' }).format(now)
const day = now.getUTCDate()
const title = `Daily Update - ${monthName} ${day}, ${now.getUTCFullYear()}`

const latestSection = latestVideo
  ? {
      heading: 'Latest creator update',
      body: `The latest catalog entry is "${latestVideo.title}". Watch it on ${latestVideo.type === 'short' ? 'YouTube Shorts' : 'YouTube'} and follow the official SURJO LIVE channel for more gaming and creator content.`,
    }
  : {
      heading: 'Community update',
      body: 'The official SURJO LIVE catalog is ready for the next gaming, streaming, or project update. Subscribe on YouTube and join the Discord community to stay connected.',
    }

const blog = {
  slug,
  title,
  description: 'Today’s gaming, streaming, and creator activity from SURJO LIVE.',
  publishedAt,
  author: 'SURJO LIVE',
  category: 'Daily update',
  sections: [
    latestSection,
    {
      heading: 'Gaming and community',
      body: 'SURJO LIVE creates gaming content, live sessions, community conversations, and practical updates for viewers around the world.',
    },
    {
      heading: 'Stay connected',
      body: 'Visit the video catalog, follow the official YouTube channel, or join the Discord community for announcements and daily activity.',
    },
  ],
}

blogs.unshift(blog)
fs.writeFileSync(blogsPath, `${JSON.stringify(blogs, null, 2)}\n`)
console.log(`Added daily blog ${slug}`)
