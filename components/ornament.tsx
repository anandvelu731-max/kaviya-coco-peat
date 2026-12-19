import { cn } from '@/lib/utils'

/** Classic section opener: small brass rule, eyebrow, serif title. */
export function Heading({
  eyebrow,
  title,
  children,
  light,
  center,
  id,
}: {
  eyebrow: string
  title: string
  children?: React.ReactNode
  light?: boolean
  center?: boolean
  id?: string
}) {
  return (
    <div className={cn('flex max-w-3xl flex-col gap-4', center && 'mx-auto items-center text-center')}>
      <div className="flex items-center gap-3">
        <span aria-hidden="true" className="h-px w-10 bg-brass" />
        <p className={cn('text-xs font-bold uppercase tracking-[0.28em]', light ? 'text-brass' : 'text-coir')}>{eyebrow}</p>
        {center && <span aria-hidden="true" className="h-px w-10 bg-brass" />}
      </div>
      <h2 id={id} className={cn('text-balance text-4xl leading-[1.08] md:text-6xl', light ? 'text-primary-foreground' : 'text-primary')}>
        {title}
      </h2>
      {children && (
        <p className={cn('text-pretty text-lg leading-relaxed', light ? 'text-primary-foreground/75' : 'text-muted-foreground')}>
          {children}
        </p>
      )}
    </div>
  )
}
