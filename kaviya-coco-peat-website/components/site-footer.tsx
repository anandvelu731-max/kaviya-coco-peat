import Image from 'next/image'
import { photos } from '@/lib/images'
import { navLinks, site } from '@/lib/site'

export function SiteFooter() {
  return (
    <footer className="bg-[#10291f] text-primary-foreground">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 md:grid-cols-[1.4fr_1fr_1.4fr] md:px-6">
        <div className="flex flex-col gap-5">
          <div className="w-fit rounded-sm bg-background p-3">
            <Image src={photos.logo.src} alt={photos.logo.alt} width={590} height={301} className="h-16 w-auto" />
          </div>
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
          {`© ${new Date().getFullYear()} ${site.name}. All rights reserved.`}
        </p>
      </div>
    </footer>
  )
}
