export function PageHeader({ title, intro, children }: { title: string; intro?: React.ReactNode; children?: React.ReactNode }) {
  return (
    <header className="wrap pb-10 pt-14 md:pb-14 md:pt-20">
      <h1 className="max-w-4xl text-[clamp(2.6rem,7vw,5rem)] font-bold leading-[0.95] tracking-[-0.035em]">{title}</h1>
      {intro && (
        <p className="mt-5 max-w-2xl font-serif text-[1.3rem] leading-snug text-ink-soft md:text-[1.45rem]">{intro}</p>
      )}
      {children}
    </header>
  )
}

export function SectionHeading({ id, title, action }: { id?: string; title: string; action?: React.ReactNode }) {
  return (
    <div className="mb-8 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
      <h2 id={id} className="text-[clamp(1.75rem,3.5vw,2.4rem)] font-bold leading-none tracking-[-0.025em]">
        {title}
      </h2>
      {action}
    </div>
  )
}
