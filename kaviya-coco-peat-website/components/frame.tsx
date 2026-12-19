import Image from 'next/image'
import { photos, type PhotoKey } from '@/lib/images'
import { cn } from '@/lib/utils'

export type Visual = { kind: 'photo'; key: PhotoKey }

type Props = {
  visual: Visual
  /** CSS aspect-ratio, e.g. "4 / 3". Omit when the parent sizes the frame. */
  ratio?: string
  /** "arch" gives the classic arched top; "rect" a squared mount with an inset keyline. */
  shape?: 'rect' | 'arch'
  sizes?: string
  priority?: boolean
  className?: string
}

/** One campaign look for every photo: cream-and-green grade, soft shadow, inset keyline. */
export function Frame({ visual, ratio, shape = 'rect', sizes = '(min-width: 1024px) 50vw, 100vw', priority, className }: Props) {
  const photo = photos[visual.key] as { src: string; alt: string; position?: string }
  return (
    <div
      style={ratio ? { aspectRatio: ratio } : undefined}
      className={cn(
        'relative isolate overflow-hidden bg-secondary shadow-[0_24px_50px_-24px_rgba(27,67,50,0.55)]',
        shape === 'arch' ? 'rounded-t-[999px] rounded-b-sm' : 'rounded-sm',
        className,
      )}
    >
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        sizes={sizes}
        priority={priority}
        style={{ objectPosition: photo.position ?? '50% 50%', filter: 'saturate(0.92) contrast(1.03) sepia(0.06)' }}
        className="object-cover"
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-primary/25 via-transparent to-[#FAF9F6]/10 mix-blend-multiply" />
      <div
        aria-hidden="true"
        className={cn('pointer-events-none absolute inset-3 border border-[#FAF9F6]/60', shape === 'arch' ? 'rounded-t-[999px] rounded-b-sm' : 'rounded-[1px]')}
      />
    </div>
  )
}
