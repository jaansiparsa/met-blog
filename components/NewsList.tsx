import { formatDate, type NewsItem } from '@/lib/content'
import { ExternalIcon } from './ExternalIcon'

export function NewsList({ items }: { items: NewsItem[] }) {
  return (
    <ul className="divide-y divide-line border-y border-line">
      {items.map((n) => (
        <li key={n.url ?? n.title} className="group relative grid gap-3 py-7 md:grid-cols-[12rem_1fr_auto] md:items-baseline md:gap-10">
          <div className="flex h-7 items-center">
            {n.logo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={n.logo} alt={n.outlet ?? ''} className="max-h-6 w-auto max-w-[9rem] object-contain object-left" />
            ) : (
              <span className="text-[0.95rem] font-semibold">{n.outlet ?? 'Student Board'}</span>
            )}
          </div>
          <div className="max-w-2xl">
            <h3 className="font-serif text-[1.35rem] leading-snug">
              {n.url ? (
                <a href={n.url} className="after:absolute after:inset-0 group-hover:underline decoration-1 underline-offset-[0.2em]">
                  {n.title}
                  {/^https?:/.test(n.url) && <ExternalIcon className="ml-1.5 h-[0.55em] w-[0.55em] align-baseline" />}
                </a>
              ) : (
                n.title
              )}
            </h3>
            {n.summary && <p className="mt-2 font-serif text-[1.05rem] text-ink-soft">{n.summary}</p>}
          </div>
          <time dateTime={n.date} className="text-[0.9rem] text-ink-soft">
            {formatDate(n.date, { month: 'short', year: 'numeric' })}
          </time>
        </li>
      ))}
    </ul>
  )
}
