import Image from 'next/image'
import { navLinks, site } from '@/lib/site'

export function SiteFooter() {
  return (
    <footer className="bg-[#10291f] text-primary-foreground">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 md:grid-cols-[1.4fr_1fr_1.4fr] md:px-6">
        <div className="flex flex-col gap-5">
          {/* Custom Kaviya Logo matching SiteHeader */}
          <a
            href="#top"
            className="flex w-fit shrink-0 items-center gap-1"
            aria-label="Kaviya Coco Peat Home"
          >
            <Image
              src="/images/logo-mark.webp"
              alt="Kaviya Coco Peat Palm Logo"
              width={65}
              height={65}
              className="h-[55px] w-[55px] object-contain sm:h-[62px] sm:w-[62px]"
            />

            <div className="flex flex-col leading-none">
              <span className="font-serif text-[25px] font-bold tracking-tight text-white sm:text-[30px]">
                KAVIYA
              </span>
              <span className="mt-1 text-center font-serif text-[11px] font-semibold tracking-[0.18em] text-[#c5a66a] sm:text-[12px]">
                COCO PEAT
              </span>
            </div>
          </a>

          <p className="max-w-xs leading-relaxed text-primary-foreground/70">
            Manufacturer and bulk supplier of coco peat blocks, husk chips, dry pith, fibre and coir thread from Tamil Nadu, India.
          </p>
        </div>

        <nav aria-label="Footer" className="flex flex-col gap-4">
          <h2 className="text-3xl text-brass">Explore</h2>
          <ul className="flex flex-col gap-2">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="text-primary-foreground/75 hover:text-brass">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex flex-col gap-4">
          <h2 className="text-3xl text-brass">Visit &amp; contact</h2>
          <address className="not-italic leading-relaxed text-primary-foreground/75">{site.addressOneLine}</address>
          <a href={site.phoneHref} className="text-primary-foreground/75 hover:text-brass">
            {site.phoneDisplay}
          </a>
          <a href={`mailto:${site.email}`} className="break-all text-primary-foreground/75 hover:text-brass">
            {site.email}
          </a>
        </div>
      </div>

      <div className="border-t border-primary-foreground/15">
        <p className="mx-auto max-w-7xl px-4 py-5 text-sm text-primary-foreground/60 md:px-6">
          {`© ${new Date().getFullYear()}${site.name}. All rights reserved.`}
        </p>
      </div>
    </footer>
  )
}