import type { Metadata } from 'next'
import { getGallery, getSpotlights } from '@/lib/content'
import { PageHeader, SectionHeading } from '@/components/PageHeader'
import { SpotlightList } from '@/components/SpotlightList'
import { PhotoWall } from '@/components/PhotoWall'

export const metadata: Metadata = {
  title: 'Community',
  description: 'Student spotlights and photos from around the M.E.T. program.',
}

export default function CommunityPage() {
  const spotlights = getSpotlights()
  return (
    <>
      <PageHeader title="Community" intro="Can you see yourself here? We can." />
      {spotlights.length > 0 && (
        <section className="wrap mb-24" aria-labelledby="spotlights">
          <SectionHeading id="spotlights" title="Student spotlights" />
          <SpotlightList items={spotlights} />
        </section>
      )}
      <section className="wrap" aria-labelledby="photos" id="photos">
        <SectionHeading id="photos-heading" title="Photo wall" />
        <PhotoWall items={getGallery()} />
      </section>
    </>
  )
}
