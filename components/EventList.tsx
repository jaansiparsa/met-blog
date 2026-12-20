import { formatDate, type EventItem } from '@/lib/content'
import { Markdown } from './Markdown'
import { ExternalIcon } from './ExternalIcon'

function DateBlock({ iso, when }: { iso: string; when: string | null }) {
  if (when) {
    return (
      <p className="w-16 shrink-0 text-[1.05rem] font-bold leading-tight tracking-[-0.01em]">{when}</p>
    )
  }
  return (
    <time dateTime={iso} className="flex w-16 shrink-0 flex-col leading-none">
      <span className="text-[0.85rem] font-semibold">{formatDate(iso, { month: 'short' })}</span>
      <span className="mt-1 text-[2.6rem] font-bold tracking-[-0.04em]">{formatDate(iso, { day: 'numeric' })}</span>
      <span className="mt-1 text-[0.8rem] text-ink-soft">{formatDate(iso, { weekday: 'short' })}</span>
    </time>
  )
}

// A lone photo keeps its own shape (flyers stay whole); pairs are cropped to match.
function Photo({ src, caption, width, height, tall = false }: { src: string; caption: string; width: number; height: number; tall?: boolean }) {
  return (
    <figure>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={caption} width={width} height={height} loading="lazy" className={`h-auto w-full rounded-[4px] bg-wash ${tall ? 'aspect-[3/4] object-cover' : ''}`} />
      {caption && <figcaption className="mt-2 font-serif text-[0.98rem] leading-snug text-ink-soft">{caption}</figcaption>}
    </figure>
  )
}

export function EventList({ events, compact = false }: { events: EventItem[]; compact?: boolean }) {
  return (
    <ul className="divide-y divide-line border-y border-line">
      {events.map((e) => (
        <li key={e.slug} id={e.slug} className={`flex gap-6 py-8 md:gap-10 ${e.details ? 'group relative' : ''}`}>
          <DateBlock iso={e.date} when={e.when} />
          <div className="min-w-0 flex-1">
            <h3 className="text-[1.5rem] font-bold leading-tight tracking-[-0.02em]">
              {e.details ? (
                // Stretched link: the whole event is clickable; buttons inside sit above it.
                <a href={e.details} className="decoration-2 underline-offset-[0.15em] after:absolute after:inset-0 group-hover:underline">{e.title}</a>
              ) : compact ? (
                <a href={`/events/#${e.slug}`} className="decoration-2 underline-offset-[0.15em] hover:underline">{e.title}</a>
              ) : (
                e.title
              )}
            </h3>
            <dl className="mt-2 grid gap-x-6 gap-y-0.5 text-[0.95rem] text-ink-soft sm:grid-cols-[auto_1fr]">
              {e.time && (<><dt className="sr-only">Time</dt><dd>{e.time}</dd></>)}
              {e.location && (<><dt className="sr-only">Place</dt><dd>{e.location}</dd></>)}
              {e.audience && (<><dt className="sr-only">Who</dt><dd className="sm:col-span-2">{e.audience}</dd></>)}
            </dl>
            {!compact && e.body && <Markdown className="mt-4 text-[1.1rem] [&_a]:relative [&_a]:z-10">{e.body}</Markdown>}
            {(e.rsvp || e.details) && (
              <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
                {e.rsvp && (
                  <a href={e.rsvp} className="relative z-10 inline-flex items-center gap-2 bg-ink px-4 py-2.5 text-[0.95rem] font-semibold text-paper hover:bg-ink/90">
                    {e.rsvpLabel} <ExternalIcon />
                  </a>
                )}
                {e.details && (
                  <span aria-hidden="true" className="text-[0.95rem] underline decoration-line decoration-1 underline-offset-[0.2em] group-hover:decoration-current">
                    Speakers and details
                  </span>
                )}
              </div>
            )}
            {!compact && e.photos.length === 1 && (
              <div className="mt-5 md:hidden">
                <Photo {...e.photos[0]} />
              </div>
            )}
            {!compact && e.photos.length > 1 && (
              <ul className="mt-6 grid max-w-2xl grid-cols-2 gap-4 md:gap-6">
                {e.photos.map((ph) => (
                  <li key={ph.src}>
                    <Photo {...ph} tall />
                  </li>
                ))}
              </ul>
            )}
          </div>
          {!compact && e.photos.length === 1 && (
            <div className="hidden w-80 shrink-0 md:block">
              <Photo {...e.photos[0]} />
            </div>
          )}
        </li>
      ))}
    </ul>
  )
}
