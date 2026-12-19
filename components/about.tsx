import { Factory, ShieldCheck, Truck } from 'lucide-react'
import { Frame } from '@/components/frame'
import { Heading } from '@/components/ornament'

const points = [
  { icon: Factory, title: 'Our own processing unit', body: 'De-fibering, sieving, pressing and wrapping happen under one roof, so every block is traceable to our line.' },
  { icon: ShieldCheck, title: 'Consistent grading', body: 'High EC, de-stoned, sieved and unsieved grades, with fibre and dust separated for even texture and drainage.' },
  { icon: Truck, title: 'Bulk-ready dispatch', body: 'Blocks are shrink-wrapped, strapped and loaded on lorries for nurseries, traders and container stuffing.' },
]

export function About() {
  return (
    <section id="about" className="py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-4 md:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <Frame visual={{ kind: 'photo', key: 'grove' }} shape="arch" ratio="4 / 5" sizes="(min-width: 1024px) 40vw, 90vw" />
        </div>
        <div className="flex flex-col gap-8">
          <Heading eyebrow="The house of Kaviya" title="From coconut husk to a grower’s finest medium.">
            Coco pith is the soft, spongy material left after coir fibre is drawn from the husk. Aged, sieved and dried, it
            becomes coco peat, a natural growing medium that holds many times its weight in water while keeping roots
            aerated. We make it in Nangavalli, Tamil Nadu, at roughly 400–500 tons a month.
          </Heading>
          <ul className="flex flex-col divide-y divide-border border-y border-border">
            {points.map((p) => (
              <li key={p.title} className="flex gap-5 py-5">
                <p.icon className="mt-1 size-6 shrink-0 text-coir" aria-hidden="true" />
                <div className="flex flex-col gap-1">
                  <h3 className="text-2xl text-primary">{p.title}</h3>
                  <p className="leading-relaxed text-muted-foreground">{p.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
