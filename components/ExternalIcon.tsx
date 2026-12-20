// Marks links that leave the site.
export function ExternalIcon({ className = 'h-[0.7em] w-[0.7em]' }: { className?: string }) {
  return (
    <svg viewBox="0 0 12 12" aria-hidden="true" className={`inline-block shrink-0 ${className}`}>
      <path d="M3.5 2.5h6v6M9.5 2.5 2.5 9.5" fill="none" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  )
}
