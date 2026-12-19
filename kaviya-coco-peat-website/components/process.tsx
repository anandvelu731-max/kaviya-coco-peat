import { Frame, type Visual } from '@/components/frame'
import { Heading } from '@/components/ornament'

const stages: { numeral: string; title: string; body: string; facts: string[]; visual: Visual }[] = [
  {
    numeral: 'I',
    title: 'Coconut Grove & Harvest',
    body: 'Mature coconuts are harvested from Tamil Nadu groves and brought to the unit. Once the kernel is taken, the husk becomes the raw material for everything we sell.',
    facts: ['Husk sourced locally', 'Aged for consistent quality'],
    visual: { kind: 'photo', key: 'harvest' },
  },
  {
    numeral: 'II',
    title: 'Husk De-fibering & Pith Separation',
    body: 'Husks are crushed and de-fibered. Long coir fibre goes one way, soft pith the other, and husk chips are drawn off as their own product.',
    facts: ['Fibre · pith · chips', 'Three products from one husk'],
    visual: { kind: 'photo', key: 'husks' },
  },
  {
    numeral: 'III',
    title: 'Sieving & Conveyor Feed',
    body: 'Pith is fed through the hopper and carried up the conveyor to the screens, where oversize fibre and stones are removed. Sieve meshes of 6 mm and 12 mm are available.',
    facts: ['6 mm / 12 mm mesh', 'Sieved or unsieved', 'De-stoned on request'],
    visual: { kind: 'photo', key: 'conveyor' },
  },
  {
    numeral: 'IV',
    title: 'Hydraulic Block Compression',
    body: 'Measured pith is compacted by the hydraulic press into dense 5 kg and 1 kg blocks. A 5 kg block expands to roughly 70–80 L when soaked (indicative).',
    facts: ['5 kg & 1 kg blocks', '≈ 70–80 L per 5 kg', 'Moisture below 15%'],
    visual: { kind: 'photo', key: 'blocks' },
  },
  {
    numeral: 'V',
    title: 'Shrink-Wrap & Bundling',
    body: 'Blocks are stacked, shrink-wrapped and strapped into bundles that stay clean and dry on long hauls, whether bound for a nursery or an export container.',
    facts: ['Shrink-wrapped', 'Strapped export bundles'],
    visual: { kind: 'photo', key: 'stack' },
  },
  {
    numeral: 'VI',
    title: 'Bulk Loading & Dispatch',
    body: 'Lorries are loaded straight from the shed, covered with tarpaulin and sent across India or to the port, at a capacity of about 400–500 tons a month.',
    facts: ['400–500 tons / month', 'Tarpaulin-covered loads'],
    visual: { kind: 'photo', key: 'lorry' },
  },
]

export function Process() {
  return (
    <section id="process" aria-labelledby="process-heading" className="bg-secondary py-24 md:py-32">
      <div className="mx-auto flex max-w-7xl flex-col gap-20 px-4 md:px-6">
        <Heading id="process-heading" center eyebrow="From grove to dispatch" title="The making of Kaviya coco peat">
          Six stages under one roof, from the coconut grove to the lorry at our gate.
        </Heading>

        <ol className="flex flex-col gap-24">
          {stages.map((s, i) => (
            <li key={s.numeral} className="grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
              <div className={i % 2 ? 'lg:order-2' : ''}>
                <Frame visual={s.visual} ratio="4 / 3" />
              </div>
              <div className="flex flex-col gap-5">
                <p className="font-heading text-7xl italic leading-none text-brass md:text-8xl">{s.numeral}</p>
                <h3 className="text-balance text-3xl text-primary md:text-5xl">{s.title}</h3>
                <p className="max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">{s.body}</p>
                <ul className="flex flex-wrap gap-x-6 gap-y-2 border-t border-brass/50 pt-4">
                  {s.facts.map((f) => (
                    <li key={f} className="text-sm font-bold uppercase tracking-[0.14em] text-coir">
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
