import type { Metadata } from 'next'
import { formatDate, getSpeakerSeries } from '@/lib/content'
import { PageHeader, SectionHeading } from '@/components/PageHeader'
import { ExternalIcon } from '@/components/ExternalIcon'

export function generateMetadata(): Metadata {
  const s = getSpeakerSeries()
  return { title: s.title, description: s.tagline }
}

export default function SpeakerSeriesPage() {
  const s = getSpeakerSeries()
  const facts: [string, React.ReactNode][] = [
    ['When', <>{s.days}<br />{formatDate(s.start, { month: 'long', day: 'numeric' })} to {formatDate(s.end)}</>],
    ['Where', s.where],
    ['Course', <>{s.units}, DeCal</>],
    ['Open to', s.openTo],
    ['Moderators', s.moderators.join(', ')],
    ['Contact', <span key="c" className="flex flex-col">{s.contact.map((email) => <a key={email} href={`mailto:${email}`} className="link self-start break-all">{email}</a>)}</span>],
  ]

  const involvement = [
    s.grading && { title: 'Grading', text: s.grading, href: null },
    s.questionsUrl && {
      title: 'Submit questions',
      text: 'Send the moderators questions for each week’s speaker ahead of the session.',
      href: s.questionsUrl,
    },
    s.highlightUrl && {
      title: 'Submit your project',
      text: 'One student project is showcased at the end of each class: a side project, research, or a group project.',
      href: s.highlightUrl,
    },
  ].filter(Boolean) as { title: string; text: string; href: string | null }[]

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
            {s.highlightUrl && (
              <a href={s.highlightUrl} target="_blank" rel="noopener noreferrer" className="link inline-flex items-center gap-1.5 text-[1rem]">
                Submit your project <ExternalIcon />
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
          {involvement.length > 0 && (
            <div className="sm:col-span-2 lg:col-span-3">
              <dt className="text-[0.9rem] text-ink-soft">Student involvement</dt>
              <dd className="mt-2">
                <ul className="grid gap-x-10 gap-y-5 md:grid-cols-3">
                  {involvement.map((item) => (
                    <li key={item.title}>
                      <p className="text-[1.05rem] font-semibold">
                        {item.href ? (
                          <a href={item.href} target="_blank" rel="noopener noreferrer" className="link inline-flex items-center gap-1.5">
                            {item.title} <ExternalIcon />
                          </a>
                        ) : (
                          item.title
                        )}
                      </p>
                      <p className="mt-1 font-serif text-[1.1rem] leading-snug text-ink-soft">{item.text}</p>
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          )}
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
            Email questions to{' '}
            {s.contact.map((email, i) => (
              <span key={email}>
                {i > 0 && ' or '}
                <a href={`mailto:${email}`} className="link">{email}</a>
              </span>
            ))}
            .
          </p>
        )}
      </section>

      {s.highlightUrl && (
        <section className="wrap mt-24" aria-labelledby="highlight-heading">
          <SectionHeading id="highlight-heading" title="Student project highlight" />
          <p className="max-w-2xl font-serif text-[1.2rem] leading-snug text-ink-soft">
            Every week, we plan to showcase one student project at the end of class. It can be a side project,
            research, a group project, or anything else you&rsquo;ve built.
          </p>
          <a href={s.highlightUrl} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex items-center gap-2 bg-ink px-5 py-3 text-[1rem] font-semibold text-paper hover:bg-ink/90">
            Submit your project <ExternalIcon />
          </a>
        </section>
      )}
    </>
  )
}
