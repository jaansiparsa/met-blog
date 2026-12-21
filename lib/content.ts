// All site content lives in /content as plain files and is read at build time.
// There is no database: edit a file, rebuild, upload.
import fs from 'node:fs'
import path from 'node:path'
import matter from 'gray-matter'
import { imageSize as sizeOf } from 'image-size'

const ROOT = path.join(process.cwd(), 'content')
const PUBLIC = path.join(process.cwd(), 'public')

// ---------- types ----------
export interface Author {
  slug: string
  name: string
  tagline: string
  bio: string
  avatar: string | null
}
export interface Category {
  slug: string
  name: string
  description: string
}
export interface Post {
  slug: string
  title: string
  subtitle: string | null
  date: string // YYYY-MM-DD
  author: Author
  excerpt: string
  cover: string | null
  pullquote: string | null
  categories: Category[]
  body: string
  readMinutes: number
}
export interface EventItem {
  slug: string
  title: string
  date: string
  when: string | null // optional label shown instead of the day, e.g. "Fall 2026"
  time: string | null
  location: string | null
  audience: string | null
  rsvp: string | null
  rsvpLabel: string // button text for the rsvp link
  details: string | null // optional link to a page with more about the event
  photos: { src: string; caption: string; width: number; height: number }[]
  body: string
}
export interface Spotlight {
  slug: string
  name: string
  class: string | null
  major: string | null
  photo: string | null
  headline: string
  date: string
  link: string | null
  body: string
}
export interface NewsItem {
  kind: 'press' | 'board'
  outlet?: string
  logo?: string
  date: string
  title: string
  summary?: string
  url?: string
}
export interface GalleryItem {
  src: string
  date: string
  caption: string
  width: number
  height: number
}
export interface Board {
  photo: string
  about: string
  roles: { role: string; email: string; people: string[] }[]
}

// ---------- helpers ----------
const readJson = <T>(file: string): T =>
  JSON.parse(fs.readFileSync(path.join(ROOT, file), 'utf8')) as T

// gray-matter turns bare YAML dates into Date objects; normalize to YYYY-MM-DD.
function isoDate(v: unknown): string {
  if (v instanceof Date) return v.toISOString().slice(0, 10)
  return String(v ?? '').slice(0, 10)
}

const str = (v: unknown): string | null =>
  v === undefined || v === null || v === '' ? null : String(v)

// Markdown files in a folder; names starting with "_" are templates, never published.
function readMarkdownDir(dir: string) {
  const full = path.join(ROOT, dir)
  if (!fs.existsSync(full)) return []
  return fs
    .readdirSync(full)
    .filter((f) => f.endsWith('.md') && !f.startsWith('_'))
    .map((f) => {
      const { data, content } = matter(fs.readFileSync(path.join(full, f), 'utf8'))
      return { slug: f.replace(/\.md$/, ''), data, body: content.trim() }
    })
}

// Pixel size of an image in /public, so layouts can reserve space (no jump on load).
export function imageSize(src: string): { width: number; height: number } {
  try {
    const r = sizeOf(fs.readFileSync(path.join(PUBLIC, src)))
    if (!r.width || !r.height) throw new Error('no size')
    // EXIF orientations 5–8 are rotated 90°.
    return r.orientation && r.orientation >= 5
      ? { width: r.height, height: r.width }
      : { width: r.width, height: r.height }
  } catch {
    return { width: 4, height: 3 }
  }
}

// ---------- authors & categories ----------
export function getAuthors(): Author[] {
  return readJson<Author[]>('authors.json')
}
export function getAuthor(slug: string) {
  return getAuthors().find((a) => a.slug === slug) ?? null
}
export function getCategories(): Category[] {
  return readJson<Category[]>('categories.json')
}

// ---------- posts ----------
// Cached for production builds; re-read on every request in `next dev` so edits show up.
let postCache: Post[] | null = null
export function getPosts(): Post[] {
  if (postCache && process.env.NODE_ENV === 'production') return postCache
  const authors = getAuthors()
  const cats = getCategories()
  postCache = readMarkdownDir('posts')
    .map(({ slug, data, body }) => {
      const author = authors.find((a) => a.slug === data.author)
      if (!author) throw new Error(`Post "${slug}": unknown author "${data.author}" (add them to content/authors.json)`)
      const categories = ((data.categories as string[]) || []).map((c) => {
        const cat = cats.find((x) => x.slug === c)
        if (!cat) throw new Error(`Post "${slug}": unknown category "${c}" (see content/categories.json)`)
        return cat
      })
      return {
        slug,
        title: String(data.title),
        subtitle: str(data.subtitle),
        date: isoDate(data.date),
        author,
        excerpt: String(data.excerpt ?? ''),
        cover: str(data.cover),
        pullquote: str(data.pullquote),
        categories,
        body,
        readMinutes: Math.max(1, Math.round(body.split(/\s+/).length / 200)),
      }
    })
    .sort((a, b) => b.date.localeCompare(a.date))
  return postCache
}
export function getPost(slug: string) {
  return getPosts().find((p) => p.slug === slug) ?? null
}

// ---------- events ----------
export function getEvents(): EventItem[] {
  return readMarkdownDir('events')
    .map(({ slug, data, body }) => ({
      slug,
      title: String(data.title),
      date: isoDate(data.date),
      when: str(data.when),
      time: str(data.time),
      location: str(data.location),
      audience: str(data.audience),
      rsvp: str(data.rsvp),
      rsvpLabel: str(data.rsvpLabel) ?? 'RSVP',
      details: str(data.details),
      // `image: path` for one photo, or `photos:` as a list of { src, caption }.
      photos: [
        ...(data.image ? [{ src: String(data.image), caption: '' }] : []),
        ...((data.photos as { src: string; caption?: string }[] | undefined) ?? []).map((p) => ({
          src: String(p.src),
          caption: String(p.caption ?? ''),
        })),
      ].map((p) => ({ ...p, ...imageSize(p.src) })),
      body,
    }))
    .sort((a, b) => a.date.localeCompare(b.date))
}
// "Today" is the build date: upcoming/past only change when the site is rebuilt.
export function splitEvents(today = new Date().toISOString().slice(0, 10)) {
  const all = getEvents()
  return {
    upcoming: all.filter((e) => e.date >= today),
    past: all.filter((e) => e.date < today).reverse(),
  }
}

// ---------- spotlights ----------
export function getSpotlights(): Spotlight[] {
  return readMarkdownDir('spotlights')
    .map(({ slug, data, body }) => ({
      slug,
      name: String(data.name),
      class: str(data.class),
      major: str(data.major),
      photo: str(data.photo),
      headline: String(data.headline ?? ''),
      date: isoDate(data.date),
      link: str(data.link),
      body,
    }))
    .sort((a, b) => b.date.localeCompare(a.date))
}

// ---------- news, gallery, board ----------
export function getNews(): NewsItem[] {
  return readJson<NewsItem[]>('news.json').sort((a, b) => b.date.localeCompare(a.date))
}
export function getGallery(): GalleryItem[] {
  return readJson<Omit<GalleryItem, 'width' | 'height'>[]>('gallery.json').map((g) => ({
    ...g,
    ...imageSize(g.src),
  }))
}
export function getBoard(): Board {
  return readJson<Board>('board.json')
}

// ---------- formatting ----------
export function formatDate(iso: string, opts: Intl.DateTimeFormatOptions = { month: 'long', day: 'numeric', year: 'numeric' }) {
  // Parse as a calendar date, not a UTC instant, so it never shifts a day.
  const [y, m, d] = iso.split('-').map(Number)
  return new Date(y, m - 1, d).toLocaleDateString('en-US', opts)
}

// ---------- speaker series (/speakerseries) ----------
export interface SpeakerSeries {
  title: string
  tagline: string
  days: string
  start: string
  end: string
  where: string
  units: string
  openTo: string
  contact: string[] // one or more email addresses
  grading: string | null // shown under Student involvement; null hides it
  applyUrl: string | null
  questionsUrl: string | null
  highlightUrl: string | null
  moderators: string[]
  speakers: { slug: string; name: string; role: string; company: string; photo: string | null }[]
}
export function getSpeakerSeries(): SpeakerSeries {
  return readJson<SpeakerSeries>('speaker-series.json')
}
