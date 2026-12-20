import type { Spotlight } from '@/lib/content'
import { Markdown } from './Markdown'
import { ExternalIcon } from './ExternalIcon'

export function SpotlightList({ items }: { items: Spotlight[] }) {
  return (
    <ul className="grid gap-x-10 gap-y-14 md:grid-cols-2">
      {items.map((s) => (
        <li key={s.slug} id={s.slug}>
          <article className="grid grid-cols-[7rem_1fr] gap-5 sm:grid-cols-[9rem_1fr] sm:gap-6">
            <div className="aspect-[3/4] overflow-hidden rounded-[4px] bg-wash">
              {s.photo && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={s.photo} alt="" loading="lazy" className="h-full w-full object-cover" />
              )}
            </div>
            <div>
              <h3 className="text-[1.35rem] font-bold leading-tight tracking-[-0.015em]">{s.name}</h3>
              <p className="mt-0.5 text-[0.9rem] text-ink-soft">{[s.class, s.major].filter(Boolean).join(', ')}</p>
              <p className="mt-3 font-serif text-[1.2rem] leading-snug">{s.headline}</p>
              {s.body && <Markdown className="mt-3 text-[1.02rem] text-ink-soft">{s.body}</Markdown>}
              {s.link && (
                <a href={s.link} className="link mt-3 inline-flex items-center gap-1.5 text-[0.95rem]">
                  Learn more <ExternalIcon />
                </a>
              )}
            </div>
          </article>
        </li>
      ))}
    </ul>
  )
}
