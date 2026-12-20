import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getCategories, getPosts } from '@/lib/content'
import { PageHeader } from '@/components/PageHeader'
import { StoryList } from '@/components/StoryList'
import { CategoryNav } from '../../blogs/CategoryNav'

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false
export function generateStaticParams() {
  return getCategories().map((c) => ({ slug: c.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const cat = getCategories().find((c) => c.slug === slug)
  return { title: cat ? `${cat.name} stories` : 'Stories' }
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params
  const cat = getCategories().find((c) => c.slug === slug)
  if (!cat) notFound()
  const posts = getPosts().filter((p) => p.categories.some((c) => c.slug === slug))

  return (
    <>
      <PageHeader title={cat.name} intro={cat.description}>
        <CategoryNav current={slug} />
      </PageHeader>
      <div className="wrap">
        {posts.length > 0 ? (
          <StoryList posts={posts} />
        ) : (
          <p className="max-w-xl font-serif text-[1.25rem] text-ink-soft">
            No {cat.name.toLowerCase()} stories yet.{' '}
            <Link href="/blogs/" className="link text-ink">Read all stories</Link>, or{' '}
            <a href="mailto:met-vp-mrktg-and-engagement@berkeley.edu" className="link text-ink">pitch one to the board</a>.
          </p>
        )}
      </div>
    </>
  )
}
