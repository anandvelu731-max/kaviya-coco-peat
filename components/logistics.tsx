import { Frame } from '@/components/frame'
import { Heading } from '@/components/ornament'
import { site } from '@/lib/site'

const highlights = [
  { title: 'Shrink-wrapped bundles', body: 'Wrapping and strapping keep blocks clean and dry through long-haul transport.' },
  { title: 'Full lorry loads', body: 'Tight stacking maximises blocks per truck for a lower landed cost.' },
  { title: 'Domestic & port dispatch', body: 'Delivery across India and to ports for container stuffing.' },
]

export function Logistics() {
  return (
    <section id="logistics" className="bg-primary py-24 text-primary-foreground md:py-32">
      <div className="mx-auto flex max-w-7xl flex-col gap-16 px-4 md:px-6">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-end">
          <Heading light eyebrow="Packing & dispatch" title="Wrapped, strapped and loaded at our gate" />
          <div className="flex flex-col gap-2 border-l border-brass pl-8">
            <p className="font-heading text-6xl text-brass md:text-7xl">400–500</p>
            <p className="text-sm font-bold uppercase tracking-[0.22em] text-primary-foreground/70">tons of capacity every month</p>
          </div>
        </div>

        <Frame visual={{ kind: 'photo', key: 'wall' }} ratio="21 / 8" sizes="(min-width: 1280px) 1200px, 100vw" />

        <div className="grid gap-8 md:grid-cols-2">
          <figure className="flex flex-col gap-3">
            <Frame visual={{ kind: 'photo', key: 'lorry' }} ratio="16 / 10" sizes="(min-width: 768px) 50vw, 100vw" />
            <figcaption className="text-sm text-primary-foreground/70">Blocks loaded for long-distance dispatch.</figcaption>
          </figure>
          <figure className="flex flex-col gap-3">
            <Frame visual={{ kind: 'photo', key: 'shed' }} ratio="16 / 10" sizes="(min-width: 768px) 50vw, 100vw" />
            <figcaption className="text-sm text-primary-foreground/70">The shed: pith, conveyors and sieving unit.</figcaption>
          </figure>
        </div>

        <ul className="grid divide-y divide-primary-foreground/15 border-y border-primary-foreground/15 md:grid-cols-3 md:divide-x md:divide-y-0">
          {highlights.map((h) => (
            <li key={h.title} className="flex flex-col gap-2 p-6 md:first:pl-0">
              <h3 className="text-3xl">{h.title}</h3>
              <p className="leading-relaxed text-primary-foreground/75">{h.body}</p>
            </li>
          ))}
        </ul>
        <p className="text-primary-foreground/70">
          Tell us your quantity and destination at {site.phoneDisplay} and we will plan the load.
        </p>
      </div>
    </section>
  )
}
