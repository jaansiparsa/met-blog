import type { Metadata } from 'next'
import { splitEvents } from '@/lib/content'
import { PageHeader, SectionHeading } from '@/components/PageHeader'
import { EventList } from '@/components/EventList'

export const metadata: Metadata = {
  title: 'Events',
  description: 'Socials, speaker events, and workshops from the M.E.T. Student Board.',
}

export default function EventsPage() {
  const { upcoming, past } = splitEvents()
  return (
    <>
      <PageHeader title="Events" intro="Socials, speakers, and workshops run by the board for M.E.T. students." />
      <section className="wrap" aria-labelledby="upcoming">
        <h2 id="upcoming" className="sr-only">Upcoming events</h2>
        {upcoming.length > 0 ? (
          <EventList events={upcoming} />
        ) : (
          <div className="rounded-[4px] bg-wash px-6 py-10 md:px-10">
            <p className="text-[1.4rem] font-bold tracking-[-0.015em]">Nothing on the calendar right now.</p>
            <p className="mt-2 max-w-xl font-serif text-[1.15rem] text-ink-soft">
              New events are posted here first. Have an idea for one? Email the social team at{' '}
              <a href="mailto:met-vp-social@berkeley.edu" className="link text-ink">met-vp-social@berkeley.edu</a>.
            </p>
          </div>
        )}
      </section>
      {past.length > 0 && (
        <section className="wrap mt-24" aria-labelledby="past">
          <SectionHeading id="past" title="Past events" />
          <EventList events={past} />
        </section>
      )}
    </>
  )
}
