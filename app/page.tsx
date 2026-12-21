import Link from 'next/link'
import { formatDate, getBoard, getGallery, getNews, getPosts, getSpotlights, splitEvents } from '@/lib/content'
import { PhotoMarquee } from '@/components/PhotoMarquee'
import { SectionHeading } from '@/components/PageHeader'
import { EventList } from '@/components/EventList'
import { NewsList } from '@/components/NewsList'
import { SpotlightList } from '@/components/SpotlightList'
import { ExternalIcon } from '@/components/ExternalIcon'
import { PROGRAM_SITE } from '@/components/nav'

const More = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <Link href={href} className="link text-[1rem]">
    {children}
  </Link>
)

export default function HomePage() {
  const posts = getPosts()
  const { upcoming } = splitEvents()
  const spotlights = getSpotlights()
  const photos = getGallery().slice(0, 12)
  const news = getNews().slice(0, 3)
  const board = getBoard()

  const [lead, ...rest] = posts

  return (
    <>
      {/* Who we are, then the people: a row of real photos drifting past. */}
      <section className="pb-20 pt-12 md:pb-28 md:pt-16" aria-labelledby="intro">
        <div className="wrap mb-10 flex flex-wrap items-end justify-between gap-x-12 gap-y-6 md:mb-14">
          <h1 id="intro" className="max-w-[18em] text-[clamp(2rem,4.4vw,3.6rem)] font-bold leading-[1.02] tracking-[-0.035em]">
            A look into UC Berkeley&rsquo;s Management, Entrepreneurship &amp; Technology program.
          </h1>
          <p className="max-w-[20rem] pb-1 font-serif text-[1.2rem] leading-snug text-ink-soft">
            Made with love by{' '}
            <Link href="/contact/" className="link text-ink">
              students
            </Link>
            , for students (past, present, and future!)
          </p>
        </div>
        <PhotoMarquee photos={photos.map(({ src, caption }) => ({ src, caption }))} />
      </section>

      {upcoming.length > 0 && (
        <section className="wrap pb-24" aria-labelledby="upcoming">
          <SectionHeading id="upcoming" title="Coming up" action={<More href="/events/">All events</More>} />
          <EventList events={upcoming.slice(0, 3)} compact />
        </section>
      )}

      {lead && (
        <section className="wrap pb-24" aria-labelledby="stories">
          <SectionHeading id="stories" title="Student stories" action={<More href="/blogs/">All stories</More>} />
          <article className="group relative grid gap-6 md:grid-cols-12 md:gap-10">
            <div className="aspect-[4/3] overflow-hidden rounded-[4px] bg-wash md:col-span-7">
              {lead.cover && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={lead.cover} alt="" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.02]" />
              )}
            </div>
            <div className="md:col-span-5 md:self-end">
              <h3 className="text-[clamp(1.9rem,3.4vw,2.8rem)] font-bold leading-[1.02] tracking-[-0.03em]">
                <Link href={`/blogs/${lead.slug}/`} className="after:absolute after:inset-0 decoration-2 underline-offset-[0.12em] group-hover:underline">
                  {lead.title}
                </Link>
              </h3>
              <p className="mt-4 font-serif text-[1.25rem] leading-snug text-ink-soft">{lead.excerpt}</p>
              <p className="mt-5 text-[0.95rem] text-ink-soft">
                <span className="text-ink">{lead.author.name}, </span>
                <time dateTime={lead.date}>{formatDate(lead.date)}</time>
              </p>
            </div>
          </article>

          {rest.length > 0 && (
            <ul className="mt-14 grid gap-x-10 gap-y-10 border-t border-line pt-10 sm:grid-cols-2 lg:grid-cols-4">
              {rest.slice(0, 4).map((p) => (
                <li key={p.slug} className="group relative">
                  <h3 className="text-[1.2rem] font-bold leading-tight tracking-[-0.015em]">
                    <Link href={`/blogs/${p.slug}/`} className="after:absolute after:inset-0 decoration-2 underline-offset-[0.15em] group-hover:underline">
                      {p.title}
                    </Link>
                  </h3>
                  <p className="mt-2 text-[0.9rem] text-ink-soft">{p.author.name}</p>
                </li>
              ))}
            </ul>
          )}
        </section>
      )}

      {spotlights.length > 0 && (
        <section className="wrap pb-24" aria-labelledby="spotlights">
          <SectionHeading id="spotlights" title="Student spotlights" action={<More href="/community/">All spotlights</More>} />
          <SpotlightList items={spotlights.slice(0, 2)} />
        </section>
      )}

      <section className="wrap grid gap-8 border-t border-line pb-24 pt-16 md:grid-cols-12 md:gap-10" aria-labelledby="about">
        <h2 id="about" className="text-[clamp(1.75rem,3.5vw,2.4rem)] font-bold leading-none tracking-[-0.025em] md:col-span-4">
          About M.E.T.
        </h2>
        <div className="md:col-span-8">
          <p className="max-w-[34em] font-serif text-[1.35rem] leading-[1.5]">
            M.E.T. students earn two bachelor&rsquo;s degrees at once: one in engineering from the College of
            Engineering and one in business administration from the Haas School of Business.
          </p>
          <p className="mt-5 max-w-[34em] font-serif text-[1.2rem] leading-[1.55] text-ink-soft">{board.about}</p>
          <p className="mt-6 flex flex-wrap gap-x-8 gap-y-2">
            <a href={PROGRAM_SITE} className="link inline-flex items-center gap-1.5">
              Admissions and program details <ExternalIcon />
            </a>
            <Link href="/contact/" className="link">
              Meet the board
            </Link>
          </p>
        </div>
      </section>

      {news.length > 0 && (
        <section className="wrap" aria-labelledby="news">
          <SectionHeading id="news" title="In the news" action={<More href="/news/">All news</More>} />
          <NewsList items={news} />
        </section>
      )}
    </>
  )
}
