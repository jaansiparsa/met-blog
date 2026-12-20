import type { Metadata } from 'next'
import { getNews } from '@/lib/content'
import { PageHeader, SectionHeading } from '@/components/PageHeader'
import { NewsList } from '@/components/NewsList'

export const metadata: Metadata = {
  title: 'News',
  description: 'Board announcements and press coverage of the M.E.T. program.',
}

export default function NewsPage() {
  const news = getNews()
  const board = news.filter((n) => n.kind === 'board')
  const press = news.filter((n) => n.kind === 'press')
  return (
    <>
      <PageHeader title="News" intro="Announcements from the board, and what the press has written about M.E.T." />
      {board.length > 0 && (
        <section className="wrap mb-24" aria-labelledby="announcements">
          <SectionHeading id="announcements" title="From the board" />
          <NewsList items={board} />
        </section>
      )}
      <section className="wrap" aria-labelledby="press">
        <SectionHeading id="press" title="In the press" />
        <NewsList items={press} />
      </section>
    </>
  )
}
