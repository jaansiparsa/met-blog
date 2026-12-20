import type { Metadata } from 'next'
import { getBoard, imageSize } from '@/lib/content'
import { PageHeader } from '@/components/PageHeader'

export const metadata: Metadata = {
  title: 'Student board',
  description: 'Who runs the M.E.T. Student Board, and how to reach each of us.',
}

export default function BoardPage() {
  const board = getBoard()
  return (
    <>
      <PageHeader title="Student board" intro={board.about} />
      <div className="wrap grid gap-12 md:grid-cols-12 md:gap-10">
        <div className="md:col-span-5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={board.photo} alt="The M.E.T. Student Board" {...imageSize(board.photo)} className="h-auto w-full rounded-[4px] bg-wash md:sticky md:top-28" />
        </div>
        <section className="md:col-span-7" aria-labelledby="roster">
          <h2 id="roster" className="sr-only">Board members</h2>
          <ul className="divide-y divide-line border-y border-line">
            {board.roles.map((r) => (
              <li key={r.role} className="grid gap-1 py-6 sm:grid-cols-[1fr_1.2fr] sm:gap-8">
                <h3 className="text-[1.05rem] font-semibold leading-snug">{r.role}</h3>
                <div>
                  <ul className="font-serif text-[1.2rem] leading-snug">
                    {r.people.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                  <a href={`mailto:${r.email}`} className="link mt-2 inline-block break-all text-[0.95rem]">
                    {r.email}
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  )
}
