import Link from 'next/link'
import { NAV, PROGRAM_SITE } from './nav'
import { ExternalIcon } from './ExternalIcon'

export function Footer() {
  return (
    <footer className="mt-24 bg-wash">
      <div className="wrap grid gap-10 py-14 md:grid-cols-[1.2fr_1fr_auto] md:gap-16">
        <div className="max-w-sm">
          <p className="text-lg leading-tight">
            <span className="font-bold">M.E.T.</span> Student Board
          </p>
          <p className="mt-3 font-serif text-[1.05rem] leading-snug text-ink-soft">
            Run by students in UC Berkeley&rsquo;s Management, Entrepreneurship &amp; Technology program.
          </p>
        </div>
        <nav aria-label="Footer">
          <ul className="grid grid-cols-2 gap-x-8 gap-y-2 text-[0.95rem]">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:underline">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <a href={PROGRAM_SITE} className="inline-flex items-center gap-1.5 hover:underline">
                Program site <ExternalIcon />
              </a>
            </li>
          </ul>
        </nav>
        <a href="https://www.ocf.berkeley.edu" aria-label="Hosted by the OCF" className="self-start">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://www.ocf.berkeley.edu/hosting-logos/ocf-hosted-penguin.svg"
            alt="Hosted by the OCF"
            width={120}
            height={44}
          />
        </a>
      </div>
      <div className="wrap pb-10">
        <p className="max-w-2xl text-[0.8rem] leading-relaxed text-ink-soft">
          We are a student group acting independently of the University of California. We take full
          responsibility for our organization and this web site.
        </p>
      </div>
    </footer>
  )
}
