import Link from 'next/link'
import { getCategories, getPosts } from '@/lib/content'

// Links to each category that has stories (empty ones would be dead ends).
export function CategoryNav({ current }: { current?: string }) {
  const posts = getPosts()
  const cats = getCategories()
    .map((c) => ({ ...c, count: posts.filter((p) => p.categories.some((x) => x.slug === c.slug)).length }))
    .filter((c) => c.count > 0)
  if (cats.length === 0) return null
  const item = (href: string, label: string, active: boolean, count?: number) => (
    <li key={href}>
      <Link
        href={href}
        aria-current={active ? 'page' : undefined}
        className={`inline-flex items-baseline gap-1.5 rounded-full border px-4 py-1.5 text-[0.95rem] transition-colors ${
          active ? 'border-ink bg-ink text-paper' : 'border-line hover:border-ink'
        }`}
      >
        {label}
        {count !== undefined && <span className={active ? 'text-paper/70' : 'text-ink-soft'}>{count}</span>}
      </Link>
    </li>
  )
  return (
    <nav aria-label="Story topics" className="mt-8">
      <ul className="flex flex-wrap gap-2">
        {item('/blogs/', 'All', !current, posts.length)}
        {cats.map((c) => item(`/categories/${c.slug}/`, c.name, current === c.slug, c.count))}
      </ul>
    </nav>
  )
}
