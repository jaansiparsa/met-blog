import type { Metadata } from 'next'
import { getPosts } from '@/lib/content'
import { PageHeader } from '@/components/PageHeader'
import { StoryList } from '@/components/StoryList'
import { CategoryNav } from './CategoryNav'

export const metadata: Metadata = {
  title: 'Student stories',
  description: 'M.E.T. students writing about classes, clubs, and life at Berkeley.',
}

export default function StoriesPage() {
  return (
    <>
      <PageHeader title="Student stories" intro="M.E.T. students writing about classes, clubs, and life at Berkeley, beyond the two degrees.">
        <CategoryNav />
      </PageHeader>
      <div className="wrap">
        <StoryList posts={getPosts()} />
      </div>
    </>
  )
}
