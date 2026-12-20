'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import type { GalleryItem } from '@/lib/content'

const fmt = (iso: string) => {
  const [y, m, d] = iso.split('-').map(Number)
  return new Date(y, m - 1, d).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
}

// Masonry of photos with captions; selecting one opens it large.
export function PhotoWall({ items }: { items: GalleryItem[] }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [open, setOpen] = useState<number | null>(null)

  const show = (n: number) => {
    setOpen(n)
    dialog.current?.showModal()
  }
  const step = useCallback((d: number) => setOpen((n) => (n === null ? n : (n + d + items.length) % items.length)), [items.length])

  useEffect(() => {
    const el = dialog.current
    if (!el) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
    }
    const onClose = () => setOpen(null)
    el.addEventListener('keydown', onKey)
    el.addEventListener('close', onClose)
    return () => {
      el.removeEventListener('keydown', onKey)
      el.removeEventListener('close', onClose)
    }
  }, [step])

  const current = open === null ? null : items[open]

  return (
    <>
      <ul className="columns-1 gap-6 sm:columns-2 lg:columns-3">
        {items.map((item, n) => (
          <li key={item.src} className="mb-8 break-inside-avoid">
            <figure>
              <button type="button" onClick={() => show(n)} className="block w-full overflow-hidden rounded-[4px] bg-wash" aria-label={`View larger: ${item.caption || 'photo'}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={item.src} alt={item.caption} width={item.width} height={item.height} loading={n < 6 ? 'eager' : 'lazy'} className="h-auto w-full transition-transform duration-500 hover:scale-[1.02]" />
              </button>
              <figcaption className="mt-2.5 font-serif text-[1.02rem] leading-snug">
                {item.caption}
                <span className="mt-1 block font-sans text-[0.8rem] text-ink-soft">{fmt(item.date)}</span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        onClick={(e) => e.target === dialog.current && dialog.current?.close()}
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-transparent p-0 text-white"
        aria-label="Photo viewer"
      >
        {current && (
          <div className="flex h-full flex-col p-4 md:p-8">
            <div className="flex justify-between gap-4 text-[0.95rem]">
              <span className="text-white/70">{open! + 1} of {items.length}</span>
              <button type="button" onClick={() => dialog.current?.close()} className="hover:underline" autoFocus>
                Close
              </button>
            </div>
            <figure className="flex min-h-0 flex-1 flex-col items-center justify-center gap-4 py-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={current.src} alt={current.caption} className="min-h-0 max-w-full flex-1 rounded-[4px] object-contain" />
              <figcaption className="max-w-2xl text-center font-serif text-[1.1rem] leading-snug">
                {current.caption}
                <span className="mt-1 block font-sans text-[0.8rem] text-white/70">{fmt(current.date)}</span>
              </figcaption>
            </figure>
            <div className="flex justify-between text-[0.95rem]">
              <button type="button" onClick={() => step(-1)} className="px-2 py-2 hover:underline">Previous</button>
              <button type="button" onClick={() => step(1)} className="px-2 py-2 hover:underline">Next</button>
            </div>
          </div>
        )}
      </dialog>
    </>
  )
}
