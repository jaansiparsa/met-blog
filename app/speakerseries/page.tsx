import type { Metadata } from 'next'
import { formatDate, getSpeakerSeries } from '@/lib/content'
import { PageHeader, SectionHeading } from '@/components/PageHeader'
import { ExternalIcon } from '@/components/ExternalIcon'

const series = getSpeakerSeries()

export const metadata: Metadata = {
  title: series.title,
  description: series.tagline,
}

export default function SpeakerSeriesPage() {
  const s = series
  const facts: [string, React.ReactNode][] = [
    ['When', <>{s.days}<br />{formatDate(s.start, { month: 'long', day: 'numeric' })} to {formatDate(s.end)}</>],
    ['Where', s.where],
    ['Course', <>{s.units}, DeCal</>],
    ['Open to', s.openTo],
    ['Moderators', s.moderators.join(', ')],
    ['Contact', <a key="c" href={`mailto:${s.contact}`} className="link">{s.contact}</a>],
  ]

  return (
    <>
      <PageHeader title={s.title} intro={s.tagline}>
        {s.applyUrl && (
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <a href={s.applyUrl} className="inline-flex items-center gap-2 bg-ink px-5 py-3 text-[1rem] font-semibold text-paper hover:bg-ink/90">
              Apply to enroll <ExternalIcon />
            </a>
            {s.questionsUrl && (
              <a href={s.questionsUrl} target="_blank" rel="noopener noreferrer" className="link inline-flex items-center gap-1.5 text-[1rem]">
                Submit a question <ExternalIcon />
              </a>
            )}
          </div>
        )}
      </PageHeader>

      <section className="wrap" aria-label="Course details">
        <dl className="grid gap-x-10 gap-y-6 border-y border-line py-8 sm:grid-cols-2 lg:grid-cols-3">
          {facts.map(([k, v]) => (
            <div key={k}>
              <dt className="text-[0.9rem] text-ink-soft">{k}</dt>
              <dd className="mt-1 font-serif text-[1.25rem] leading-snug">{v}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="wrap mt-24" aria-labelledby="speakers">
        <SectionHeading id="speakers" title="Speakers" />
        <ul className="grid grid-cols-2 gap-x-6 gap-y-12 sm:grid-cols-3 lg:grid-cols-4">
          {s.speakers.map((sp) => (
            <li key={sp.slug} id={sp.slug}>
              <div className="aspect-square w-full max-w-[11rem] overflow-hidden rounded-full bg-wash">
                {sp.photo && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={sp.photo} alt="" loading="lazy" className="h-full w-full object-cover" />
                )}
              </div>
              <p className="mt-4 text-[1.2rem] font-bold leading-tight tracking-[-0.015em]">{sp.name}</p>
              <p className="mt-1 text-[0.95rem] text-ink-soft">{sp.role}</p>
              <p className="font-serif text-[1.1rem]">{sp.company}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap mt-24 scroll-mt-28" id="questions" aria-labelledby="questions-heading">
        <SectionHeading id="questions-heading" title="Submit a question" />
        <p className="max-w-2xl font-serif text-[1.2rem] leading-snug text-ink-soft">
          The moderators collect questions ahead of each session. Ask about anything: their company, their path, or
          what they&rsquo;d do in your shoes.
        </p>
        {s.questionsUrl ? (
          <a href={s.questionsUrl} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex items-center gap-2 bg-ink px-5 py-3 text-[1rem] font-semibold text-paper hover:bg-ink/90">
            Submit a question <ExternalIcon />
          </a>
        ) : (
          <p className="mt-6 text-[1rem]">
            Email questions to <a href={`mailto:${s.contact}`} className="link">{s.contact}</a>.
          </p>
        )}
      </section>
    </>
  )
}
