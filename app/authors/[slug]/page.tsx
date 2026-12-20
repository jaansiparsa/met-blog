import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getAuthor, getPosts } from '@/lib/content'
import { StoryList } from '@/components/StoryList'
import { Avatar } from '@/components/Avatar'

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false
export function generateStaticParams() {
  const slugs = new Set(getPosts().map((p) => p.author.slug))
  return [...slugs].map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const a = getAuthor((await params).slug)
  return { title: a?.name ?? 'Author' }
}

export default async function AuthorPage({ params }: Props) {
  const { slug } = await params
  const author = getAuthor(slug)
  if (!author) notFound()
  const posts = getPosts().filter((p) => p.author.slug === slug)

  return (
    <>
      <header className="wrap flex flex-col gap-6 pb-12 pt-14 sm:flex-row sm:items-end md:pt-20">
        <Avatar author={author} size={112} />
        <div>
          <h1 className="text-[clamp(2.4rem,6vw,4rem)] font-bold leading-[0.98] tracking-[-0.035em]">{author.name}</h1>
          {author.tagline && <p className="mt-2 text-[1.1rem] text-ink-soft">{author.tagline}</p>}
        </div>
      </header>
      {author.bio && (
        <p className="wrap -mt-4 mb-12 max-w-none font-serif text-[1.3rem] leading-snug">
          <span className="block max-w-[34em]">{author.bio}</span>
        </p>
      )}
      <div className="wrap">
        <h2 className="sr-only">Stories by {author.name}</h2>
        <StoryList posts={posts} showAuthor={false} />
      </div>
    </>
  )
}
