export type MediaProvider = 'youtube' | 'twitch' | 'facebook'

export interface CatalogItem {
  id: string
  title: string
  description: string
  thumbnail: string
  category: string
  tags: string[]
  provider: MediaProvider
  embedUrl: string
  externalUrl: string
  available: boolean
  publishedAt: string
  duration?: string
  creator?: string
  game?: string
}

export interface Creator {
  id: string
  name: string
  handle: string
  bio: string
  avatar: string
  externalUrl: string
}

export interface Game {
  id: string
  name: string
  description: string
  thumbnail: string
  externalUrl: string
}
