import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { imageSize } from '@/lib/content'

const isExternal = (href?: string) => !!href && /^https?:\/\//.test(href)

export function Markdown({ children, className = '' }: { children: string; className?: string }) {
  return (
    <div className={`prose ${className}`}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          img: ({ src, alt }) => {
            const s = typeof src === 'string' ? src : ''
            const dims = s.startsWith('/') ? imageSize(s) : undefined
            // eslint-disable-next-line @next/next/no-img-element
            return <img src={s} alt={alt || ''} loading="lazy" {...dims} />
          },
          a: ({ href, children }) =>
            isExternal(href) ? (
              <a href={href} rel="noopener noreferrer">{children}</a>
            ) : (
              <a href={href}>{children}</a>
            ),
        }}
      >
        {children}
      </ReactMarkdown>
    </div>
  )
}
