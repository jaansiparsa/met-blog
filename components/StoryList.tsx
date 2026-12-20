import Link from 'next/link'
import { formatDate, type Post } from '@/lib/content'

// Stories as rows: picture, then words. Used on Stories, categories, and author pages.
export function StoryList({ posts, showAuthor = true }: { posts: Post[]; showAuthor?: boolean }) {
  return (
    <ul className="divide-y divide-line border-y border-line">
      {posts.map((post) => (
        <li key={post.slug}>
          <article className="group relative grid gap-5 py-8 sm:grid-cols-[minmax(0,15rem)_1fr] sm:gap-8 md:py-10">
            <div className="aspect-[4/3] overflow-hidden rounded-[4px] bg-wash">
              {post.cover && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={post.cover} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
              )}
            </div>
            <div className="max-w-2xl">
              <h3 className="text-[1.55rem] font-bold leading-[1.1] tracking-[-0.02em] md:text-[1.8rem]">
                <Link href={`/blogs/${post.slug}/`} className="after:absolute after:inset-0 group-hover:underline decoration-2 underline-offset-[0.15em]">
                  {post.title}
                </Link>
              </h3>
              {post.excerpt && <p className="mt-3 font-serif text-[1.15rem] leading-snug text-ink-soft">{post.excerpt}</p>}
              <p className="mt-4 text-[0.9rem] text-ink-soft">
                {showAuthor && <span className="text-ink">{post.author.name}, </span>}
                <time dateTime={post.date}>{formatDate(post.date)}</time>
              </p>
            </div>
          </article>
        </li>
      ))}
    </ul>
  )
}
