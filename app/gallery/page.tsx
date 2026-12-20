import type { Metadata } from 'next'
import Link from 'next/link'

// The photo wall moved to /community. Static hosting can't send a real redirect,
// so this page forwards old links in the browser.
export const metadata: Metadata = { title: 'Photo wall', robots: { index: false } }

export default function GalleryRedirect() {
  return (
    <div className="wrap py-24">
      <meta httpEquiv="refresh" content="0; url=/community/#photos" />
      <link rel="canonical" href="/community/" />
      <p className="font-serif text-[1.3rem]">
        The photo wall has moved to <Link href="/community/#photos" className="link">Community</Link>.
      </p>
    </div>
  )
}
