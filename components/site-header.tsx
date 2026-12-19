
'use client'

import Image from 'next/image'
import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
import { navLinks } from '@/lib/site'
import { cn } from '@/lib/utils'

export function SiteHeader() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">

      {/* Top Green Bar */}
      <div className="hidden bg-[#123e2c] text-white md:block">
        <div className="mx-auto flex h-8 max-w-7xl items-center justify-between px-6 text-[11px] font-semibold uppercase tracking-[0.15em]">

          <span>
            Manufacturer &amp; Bulk Supplier · Tamil Nadu
          </span>

          <a
            href="tel:+919345634806"
            className="transition-colors hover:text-[#c5a66a]"
          >
            +91 9345634806
          </a>

        </div>
      </div>

      {/* Main Header */}
      <div className="mx-auto flex h-[78px] max-w-7xl items-center justify-between gap-5 px-4 sm:px-6">

        {/* Custom Kaviya Logo */}
        <a
          href="#top"
          className="flex shrink-0 items-center gap-1"
          aria-label="Kaviya Coco Peat Home"
        >

          {/* Palm Tree Image */}
          <Image
            src="/images/logo-mark.webp"
            alt="Kaviya Coco Peat Palm Logo"
            width={65}
            height={65}
            priority
            className="h-[55px] w-[55px] object-contain sm:h-[62px] sm:w-[62px]"
          />

          {/* Logo Text */}
          <div className="flex flex-col leading-none">

            <span className="font-serif text-[25px] font-bold tracking-tight text-[#123e2c] sm:text-[30px]">
              KAVIYA
            </span>

            <span className="mt-1 text-center font-serif text-[11px] font-semibold tracking-[0.18em] text-[#76532e] sm:text-[12px]">
              COCO PEAT
            </span>

          </div>

        </a>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary"
          className="hidden md:block"
        >
          <ul className="flex items-center gap-5 lg:gap-7">

            {navLinks.map((link) => (
              <li key={link.href}>

                <a
                  href={link.href}
                  className="whitespace-nowrap text-[12px] font-bold uppercase tracking-[0.06em] text-[#263b32] transition-colors duration-200 hover:text-[#b18b4a] lg:text-[13px]"
                >
                  {link.label}
                </a>

              </li>
            ))}

            {/* Get Order Button */}
            <li>
              <a
                href="#contact"
                className={cn(
                  buttonVariants({ size: 'lg' }),
                  'h-10 rounded-sm bg-[#123e2c] px-5 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#b18b4a]'
                )}
              >
                Get Order
              </a>
            </li>

          </ul>
        </nav>

        {/* Mobile Menu Button */}
        <button
          type="button"
          className="inline-flex size-10 items-center justify-center rounded-md text-[#123e2c] transition-colors hover:bg-gray-100 md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
        >

          {open ? (
            <X className="size-5" />
          ) : (
            <Menu className="size-5" />
          )}

        </button>

      </div>

      {/* Mobile Navigation */}
      {open && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="border-t border-gray-200 bg-white md:hidden"
        >

          <ul className="mx-auto flex max-w-7xl flex-col px-4 py-2">

            {navLinks.map((link) => (
              <li key={link.href}>

                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block border-b border-gray-100 py-3 text-sm font-semibold uppercase tracking-wider text-[#263b32] transition-colors hover:text-[#b18b4a]"
                >
                  {link.label}
                </a>

              </li>
            ))}

            {/* Mobile Get Order Button */}
            <li className="py-3">

              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className={cn(
                  buttonVariants({ size: 'lg' }),
                  'h-11 w-full rounded-sm bg-[#123e2c] text-sm font-bold uppercase tracking-wider text-white hover:bg-[#b18b4a]'
                )}
              >
                Get Order
              </a>

            </li>

          </ul>

        </nav>
      )}

    </header>
  )
}