'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { NAV, PROGRAM_SITE } from './nav'
import { ExternalIcon } from './ExternalIcon'

export function Header() {
  const pathname = usePathname() || '/'
  // /authors and /categories belong to Stories.
  const section = (href: string) =>
    pathname.startsWith(href) ||
    (href === '/blogs/' && /^\/(authors|categories)\//.test(pathname)) ||
    (href === '/community/' && pathname.startsWith('/gallery'))

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-paper/95 backdrop-blur supports-[backdrop-filter]:bg-paper/85">
      <div className="wrap flex flex-wrap items-center gap-x-10 gap-y-1 py-3 md:py-4">
        <Link href="/" className="mr-auto text-[1.05rem] leading-none tracking-[-0.01em]">
          <span className="font-bold">M.E.T.</span> Student Board
        </Link>
        <nav aria-label="Main" className="order-last -mx-1 w-full overflow-x-auto md:order-none md:mx-0 md:w-auto">
          <ul className="flex gap-1 text-[0.95rem] md:gap-2">
            {NAV.map((item) => {
              const current = section(item.href)
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={current ? 'page' : undefined}
                    className={`block whitespace-nowrap px-2 py-2 underline-offset-[0.45em] decoration-2 hover:underline ${
                      current ? 'underline decoration-gold' : 'decoration-line'
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>
        <a
          href={PROGRAM_SITE}
          className="hidden items-center gap-1.5 text-[0.95rem] text-ink-soft hover:text-ink md:inline-flex"
        >
          Program site
          <ExternalIcon />
        </a>
      </div>
    </header>
  )
}
