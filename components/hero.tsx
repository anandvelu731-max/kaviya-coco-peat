import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import { Frame } from '@/components/frame'
import { buttonVariants } from '@/components/ui/button'
import { site } from '@/lib/site'
import { cn } from '@/lib/utils'

const facts = [
  { label: 'Monthly capacity', value: '400–500 tons' },
  { label: 'Block sizes', value: '5 kg · 1 kg' },
  { label: 'Supply', value: 'Domestic & export' },
]

export function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden bg-primary text-primary-foreground">
      {/* Full-bleed coconut grove background image */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <Image
          src="/images/background.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        {/* Subtle dark-green gradient scrim for text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0e3022]/85 via-[#123e2c]/55 to-[#123e2c]/25" />
      </div>

      <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 pb-0 pt-14 md:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:pt-20">
        <div className="flex flex-col gap-8 pb-10 lg:pb-24">
          <div className="flex items-center gap-3">
            <span aria-hidden="true" className="h-px w-12 bg-brass" />
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-brass">
              Manufacturer &amp; bulk supplier · Nangavalli, Tamil Nadu
            </p>
          </div>
          <h1 className="text-balance text-6xl leading-[0.98] sm:text-7xl lg:text-[5.75rem]">
            The finest coco peat,
            <span className="block italic text-brass">pressed with care.</span>
          </h1>
          <p className="max-w-xl text-pretty text-lg leading-relaxed text-primary-foreground/85 md:text-xl">
            Blocks, husk chips, dry pith, fibre and coir thread, made from sun-aged coconut husk on our own line and
            loaded straight onto your lorry.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href="#contact"
              className={cn(
                buttonVariants({ size: 'lg' }),
                'h-13 rounded-sm bg-brass px-8 text-base font-semibold text-[#1B1308] hover:bg-brass/90',
              )}
            >
              Request a Bulk Quote
              <ArrowRight data-icon="inline-end" className="size-4" aria-hidden="true" />
            </a>
            <a
              href="#process"
              className={cn(
                buttonVariants({ variant: 'outline', size: 'lg' }),
                'h-13 rounded-sm border-primary-foreground/40 bg-[#123e2c]/40 px-8 text-base text-primary-foreground backdrop-blur-sm hover:bg-primary-foreground/10 hover:text-primary-foreground',
              )}
            >
              How it is made
            </a>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-md lg:max-w-none lg:pl-10">
          <Frame
            visual={{ kind: 'photo', key: 'stack' }}
            shape="arch"
            ratio="3 / 4"
            priority
            sizes="(min-width: 1024px) 40vw, 90vw"
          />
        </div>
      </div>

      <dl className="relative border-t border-primary-foreground/15 bg-primary/95 backdrop-blur-sm">
        <div className="mx-auto grid max-w-7xl divide-y divide-primary-foreground/15 px-4 sm:grid-cols-3 sm:divide-x sm:divide-y-0 md:px-6">
          {facts.map((f) => (
            <div key={f.label} className="flex flex-col gap-1 px-2 py-6 sm:px-8 sm:first:pl-0">
              <dt className="text-xs font-bold uppercase tracking-[0.22em] text-primary-foreground/60">{f.label}</dt>
              <dd className="font-heading text-3xl text-primary-foreground">{f.value}</dd>
            </div>
          ))}
        </div>
      </dl>
      <p className="sr-only">{site.name}</p>
    </section>
  )
}