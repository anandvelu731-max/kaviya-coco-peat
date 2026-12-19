'use client'

import Image from 'next/image'
import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
import { photos } from '@/lib/images'
import { navLinks } from '@/lib/site'
import { cn } from '@/lib/utils'

export function SiteHeader() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/90">
      <div className="hidden bg-primary text-xs tracking-[0.18em] text-primary-foreground/85 md:block">
        <p className="mx-auto flex h-8 max-w-7xl items-center justify-between px-6 uppercase">
          <span>Manufacturer &amp; bulk supplier · Tamil Nadu</span>
          <a href="tel:+919345634806" className="hover:text-brass">+91 9345634806</a>
        </p>
      </div>
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 md:h-20 md:px-6">
        <a href="#top" className="flex items-center gap-2" aria-label="Kaviya Coco Peat home">
          <Image
            src={photos.logoMark.src}
            alt=""
            width={201}
            height={286}
            priority
            className="h-16 w-auto shrink-0 md:h-14"
          />
          <span className="flex flex-col items-center leading-none">
            <span className="font-heading text-3xl font-bold tracking-[0.12em] text-primary">
              KAVIYA
            </span>
            <span className="mt-1 text-[11px] font-bold tracking-[0.32em] text-coir">
              COCO PEAT
            </span>
          </span>
        </a>

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-8">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm font-semibold uppercase tracking-[0.16em] text-foreground/80 transition-colors hover:text-coir"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="#contact"
            className={cn(buttonVariants({ size: 'lg' }), 'hidden h-10 rounded-sm px-6 text-sm uppercase tracking-[0.12em] sm:inline-flex')}
          >
            Get a Quote
          </a>
          <button
            type="button"
            className="inline-flex size-10 items-center justify-center rounded-md text-foreground hover:bg-muted md:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="border-t border-border bg-card md:hidden">
          <ul className="mx-auto flex max-w-7xl flex-col px-4 py-2">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block py-3 text-base font-semibold text-foreground/85 hover:text-primary"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="py-3">
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className={cn(buttonVariants({ size: 'lg' }), 'h-11 w-full text-base')}
              >
                Get a Quote
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  )
}
