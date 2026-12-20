import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { formatDate, getPost, getPosts, imageSize } from '@/lib/content'
import { Markdown } from '@/components/Markdown'
import { Avatar } from '@/components/Avatar'

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false
export function generateStaticParams() {
  return getPosts().map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPost((await params).slug)
  if (!post) return {}
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: { title: post.title, description: post.excerpt, images: post.cover ? [post.cover] : [] },
  }
}

export default async function PostPage({ params }: Props) {
  const post = getPost((await params).slug)
  if (!post) notFound()

  const posts = getPosts()
  const idx = posts.findIndex((p) => p.slug === post.slug)
  const next = posts[(idx + 1) % posts.length]
  const authorHasMore = posts.some((p) => p.author.slug === post.author.slug && p.slug !== post.slug)

  // Some posts open with their cover image; don't show it twice.
  const bodyOpensWithImage = /^!\[[^\]]*\]\([^)]+\)/.test(post.body)
  const cover = !bodyOpensWithImage && post.cover ? post.cover : null

  return (
    <article>
      <header className="wrap pb-10 pt-12 md:pt-20">
        <div className="mx-auto max-w-[42.5rem]">
          {post.categories.length > 0 && (
            <p className="mb-5 flex gap-4 text-[0.95rem]">
              {post.categories.map((c) => (
                <Link key={c.slug} href={`/categories/${c.slug}/`} className="link">
                  {c.name}
                </Link>
              ))}
            </p>
          )}
          <h1 className="text-[clamp(2.4rem,6vw,4.2rem)] font-bold leading-[0.98] tracking-[-0.035em]">{post.title}</h1>
          {post.subtitle && post.subtitle.toLowerCase() !== post.title.toLowerCase() && (
            <p className="mt-5 font-serif text-[1.4rem] italic leading-snug text-ink-soft md:text-[1.6rem]">{post.subtitle}</p>
          )}
          <div className="mt-8 flex items-center gap-4">
            <Avatar author={post.author} size={48} />
            <div className="text-[0.95rem] leading-snug">
              <Link href={`/authors/${post.author.slug}/`} className="font-semibold hover:underline">
                {post.author.name}
              </Link>
              {post.author.tagline && <span className="text-ink-soft">, {post.author.tagline}</span>}
              <p className="text-ink-soft">
                <time dateTime={post.date}>{formatDate(post.date)}</time>, {post.readMinutes} minute read
              </p>
            </div>
          </div>
        </div>
      </header>

      {cover && (
        <div className="wrap mb-12">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={cover} alt="" {...imageSize(cover)} className="mx-auto h-auto max-h-[80vh] w-full max-w-[60rem] rounded-[4px] object-cover" />
        </div>
      )}

      <div className="wrap">
        <Markdown className="mx-auto max-w-[42.5rem]">{post.body}</Markdown>
      </div>

      <footer className="wrap mt-20">
        <div className="mx-auto grid max-w-[42.5rem] gap-12 border-t border-line pt-10">
          <section className="flex gap-5" aria-label="About the author">
            <Avatar author={post.author} size={64} />
            <div>
              <p className="text-[1.15rem] font-semibold">{post.author.name}</p>
              {post.author.tagline && <p className="text-[0.95rem] text-ink-soft">{post.author.tagline}</p>}
              {post.author.bio && <p className="mt-3 max-w-[34em] font-serif text-[1.1rem] leading-snug">{post.author.bio}</p>}
              {authorHasMore && (
                <Link href={`/authors/${post.author.slug}/`} className="link mt-3 inline-block text-[0.95rem]">
                  More from {post.author.name.split(' ')[0]}
                </Link>
              )}
            </div>
          </section>
          {next && next.slug !== post.slug && (
            <Link href={`/blogs/${next.slug}/`} className="group block rounded-[4px] bg-wash p-6 md:p-8">
              <span className="text-[0.9rem] text-ink-soft">Read next</span>
              <span className="mt-1 block text-[1.6rem] font-bold leading-tight tracking-[-0.02em] decoration-2 underline-offset-[0.15em] group-hover:underline">
                {next.title}
              </span>
              <span className="mt-2 block text-[0.95rem] text-ink-soft">{next.author.name}</span>
            </Link>
          )}
        </div>
      </footer>
    </article>
  )
}
