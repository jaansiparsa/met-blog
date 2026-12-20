import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="wrap py-24 md:py-32">
      <h1 className="text-[clamp(2.6rem,7vw,5rem)] font-bold leading-[0.95] tracking-[-0.035em]">This page doesn&rsquo;t exist.</h1>
      <p className="mt-5 max-w-xl font-serif text-[1.3rem] text-ink-soft">
        It may have moved when the site was rebuilt. Try the{' '}
        <Link href="/" className="link text-ink">homepage</Link> or{' '}
        <Link href="/blogs/" className="link text-ink">student stories</Link>.
      </p>
    </div>
  )
}
