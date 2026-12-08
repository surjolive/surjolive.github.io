import type { CatalogItem } from '../types'

export async function fetchCatalog<T>(name: string): Promise<T> {
  const response = await fetch(`/data/${name}.json`)
  if (!response.ok) throw new Error(`Could not load ${name} catalog`)
  return response.json() as Promise<T>
}

export function getWatchHistory(): string[] {
  try { return JSON.parse(localStorage.getItem('surjo-watch-history') || '[]') } catch { return [] }
}

export function addWatchHistory(id: string) {
  const history = getWatchHistory().filter((item) => item !== id)
  localStorage.setItem('surjo-watch-history', JSON.stringify([id, ...history].slice(0, 30)))
}

export function filterItems(items: CatalogItem[], query = '', category = 'All', sort = 'Newest') {
  const normalized = query.trim().toLowerCase()
  let result = items.filter((item) =>
    (category === 'All' || item.category === category) &&
    (!normalized || [item.title, item.description, item.category, ...(item.tags || [])].join(' ').toLowerCase().includes(normalized))
  )
  if (sort === 'Newest') result = [...result].sort((a, b) => (b.publishedAt || '').localeCompare(a.publishedAt || ''))
  if (sort === 'Title') result = [...result].sort((a, b) => a.title.localeCompare(b.title))
  if (sort === 'Available') result = [...result].sort((a, b) => Number(b.available) - Number(a.available))
  return result
}

export function findItem(items: CatalogItem[], id: string) {
  return items.find((item) => item.id === id)
}

export function creatorInitials(name: string) {
  return name.split(' ').map((part) => part[0]).join('').slice(0, 2).toUpperCase()
}

export const socialLinks = {
  youtube: 'https://www.youtube.com/@issurjolive',
  instagram: 'https://www.instagram.com/surjoislive_',
  tiktok: 'https://www.tiktok.com/@surjoislive',
  facebook: 'https://www.facebook.com/surjoislive',
  discord: 'https://discord.gg/Et777hb6aU',
  telegram: 'https://t.me/surjoislive',
  github: 'https://github.com/surjolive'
}
