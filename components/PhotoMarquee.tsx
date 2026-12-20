'use client'

import { useEffect, useRef } from 'react'

export interface MarqueePhoto {
  src: string
  caption: string
}

const SECONDS_PER_PHOTO = 6
// After someone scrolls or drags the row themselves, wait this long before drifting again.
const RESUME_AFTER_MS = 1500

// A row of photos that always drifts sideways. Visitors can push it either way
// (trackpad swipe, click-and-drag, touch, or arrow keys when focused); it picks up
// drifting from wherever they leave it. Under reduced motion it never drifts.
export function PhotoMarquee({ photos }: { photos: MarqueePhoto[] }) {
  const viewport = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = viewport.current
    if (!el) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let pos = el.scrollLeft // fractional position; scrollLeft itself rounds
    let lastSet = pos
    let holdUntil = 0
    let last = performance.now()
    let frame = 0

    const track = el.firstElementChild as HTMLElement
    // One copy of the photos is exactly half the track (see the padding note in CSS).
    const half = () => track.scrollWidth / 2
    const speed = () => {
      const item = track.firstElementChild as HTMLElement | null
      return item ? (item.offsetWidth + 20) / SECONDS_PER_PHOTO : 50 // px per second
    }
    const wrap = (x: number) => {
      const h = half()
      if (h <= 0) return x
      if (x >= h) return x - h
      // The browser stops scrollLeft at 0, so jump a copy ahead before reaching it;
      // that keeps scrolling backwards endless too.
      if (x < 1) return x + h
      return x
    }

    const tick = (now: number) => {
      const dt = Math.min(now - last, 100) / 1000
      last = now
      // If the position moved without us, the visitor scrolled it: follow them and hold.
      if (Math.abs(el.scrollLeft - Math.round(lastSet)) > 1) {
        pos = el.scrollLeft
        holdUntil = now + RESUME_AFTER_MS
      }
      if (!dragging && now >= holdUntil) pos += speed() * dt
      const wrapped = wrap(pos)
      if (wrapped !== pos || Math.round(pos) !== el.scrollLeft) {
        pos = wrapped
        el.scrollLeft = pos
      }
      lastSet = pos
      frame = requestAnimationFrame(tick)
    }

    // Click-and-drag for mouse users (touch and trackpads scroll natively).
    let dragging = false
    let startX = 0
    let startPos = 0
    const down = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || e.button !== 0) return
      dragging = true
      startX = e.clientX
      startPos = el.scrollLeft
      el.setPointerCapture(e.pointerId)
      el.dataset.dragging = ''
    }
    const move = (e: PointerEvent) => {
      if (!dragging) return
      pos = wrap(startPos - (e.clientX - startX))
      el.scrollLeft = pos
      lastSet = pos
    }
    const up = () => {
      if (!dragging) return
      dragging = false
      holdUntil = performance.now() + RESUME_AFTER_MS
      delete el.dataset.dragging
    }
    el.addEventListener('pointerdown', down)
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerup', up)
    el.addEventListener('pointercancel', up)

    if (!reduced) frame = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(frame)
      el.removeEventListener('pointerdown', down)
      el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerup', up)
      el.removeEventListener('pointercancel', up)
    }
  }, [])

  const row = (copy: 0 | 1) =>
    photos.map((ph) => (
      <li key={`${copy}-${ph.src}`} aria-hidden={copy === 1 || undefined} className="w-[15rem] shrink-0 sm:w-[18rem] md:w-[21rem]">
        <figure>
          <div className="aspect-[4/5] overflow-hidden rounded-[4px] bg-wash">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={ph.src} alt={copy === 1 ? '' : ph.caption} draggable={false} loading={copy === 0 ? 'eager' : 'lazy'} className="h-full w-full object-cover" />
          </div>
          <figcaption className="mt-3 font-serif text-[1rem] leading-snug">{ph.caption}</figcaption>
        </figure>
      </li>
    ))

  return (
    <div className="marquee">
      <div ref={viewport} className="marquee-viewport" tabIndex={0} role="region" aria-label="Photos from around the program">
        {/* Two identical rows end to end, so wrapping back by one row's width is invisible. */}
        <ul className="marquee-track">
          {row(0)}
          {row(1)}
        </ul>
      </div>
    </div>
  )
}
