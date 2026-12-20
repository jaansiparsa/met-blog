import type { Author } from '@/lib/content'

export function Avatar({ author, size = 44 }: { author: Pick<Author, 'name' | 'avatar'>; size?: number }) {
  if (author.avatar) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={author.avatar} alt="" width={size} height={size} className="shrink-0 rounded-full bg-wash object-cover" style={{ width: size, height: size }} />
  }
  const initials = author.name.split(/\s+/).map((w) => w[0]).slice(0, 2).join('')
  return (
    <span
      aria-hidden="true"
      className="grid shrink-0 place-items-center rounded-full bg-wash font-semibold"
      style={{ width: size, height: size, fontSize: size * 0.36 }}
    >
      {initials}
    </span>
  )
}
