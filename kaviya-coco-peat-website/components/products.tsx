import { Check } from 'lucide-react'
import { Frame, type Visual } from '@/components/frame'
import { Heading } from '@/components/ornament'

const catalog: { name: string; body: string; visual: Visual }[] = [
  {
    name: '5 kg blocks',
    body: 'Compressed coco peat for nurseries, greenhouses and export. Expands to roughly 70–80 L.',
    visual: { kind: 'photo', key: 'block5kg' },
  },
  {
    name: '1 kg blocks',
    body: 'Small-format blocks for retail packs, home gardening and sample orders.',
    visual: { kind: 'photo', key: 'block1kg' },
  },
  {
    name: 'Husk chips',
    body: 'Coarse chips for aeration, orchid and hydroponic mixes, and mulch.',
    visual: { kind: 'photo', key: 'huskChips' },
  },
  {
    name: 'Dry pith',
    body: 'Loose, fine pith ready for blending, bagging or pressing on your side.',
    visual: { kind: 'photo', key: 'pithHands' },
  },
  {
    name: 'Coir fibre',
    body: 'Long, clean fibre for mats, erosion control and mixing with pith.',
    visual: { kind: 'photo', key: 'fibreBale' },
  },
  {
    name: 'Coir thread',
    body: 'Twisted coir thread and rope for horticulture, packaging and crafts.',
    visual: { kind: 'photo', key: 'coirRope' },
  },
]


const gallery = ['gPith', 'gShovel', 'gTray', 'gHusks', 'gChipBlock', 'gTwoBlocks', 'gChipBlock2', 'gRope'] as const

const grades = [
  { name: 'High EC', body: 'Unwashed pith with natural salts, suited to landscaping, soil conditioning and general mixes.' },
  { name: 'De-stoned', body: 'Stones and grit screened out for cleaner, safer handling in seedling trays and machines.' },
  { name: 'Sieved', body: 'Passed through 6 mm or 12 mm mesh for a uniform, fibre-free texture.' },
  { name: 'Unsieved', body: 'Natural fibre-and-pith mix with more structure and aeration, at a lower cost.' },
]

const specs = [
  { label: 'Block weight', value: '5 kg and 1 kg' },
  { label: 'Expansion', value: '≈ 70–80 L per 5 kg block' },
  { label: 'pH', value: '5.5 – 6.8' },
  { label: 'Moisture', value: 'Below 15%' },
  { label: 'Sieve mesh', value: '6 mm / 12 mm' },
  { label: 'Capacity', value: '≈ 400–500 tons / month' },
]

const uses = ['Nurseries & seedling trays', 'Greenhouse & hydroponics', 'Landscaping & turf', 'Potting mixes', 'Home gardening retail']

export function Products() {
  return (
    <section id="products" className="bg-secondary py-20 md:py-28">
      <div className="mx-auto flex max-w-7xl flex-col gap-14 px-4 md:px-6">
        <Heading eyebrow="The collection" title="Six products, one husk.">
          Everything we sell comes from the same coconut husk: pressed blocks, loose pith, chips, fibre and thread.
        </Heading>

        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {catalog.map((c) => (
            <li key={c.name} className="flex flex-col gap-5 border border-border bg-card p-4 transition-shadow duration-300 hover:shadow-[0_24px_50px_-28px_rgba(27,67,50,0.55)]">
              <Frame visual={c.visual} ratio="4 / 3" sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw" />
              <div className="flex flex-col gap-1 px-2 pb-2">
                <h3 className="text-3xl text-primary">{c.name}</h3>
                <p className="leading-relaxed text-muted-foreground">{c.body}</p>
              </div>
            </li>
          ))}
        </ul>

        <div className="grid gap-8 lg:grid-cols-5">
          <div className="flex flex-col gap-4 lg:col-span-2">
            <h3 className="text-4xl text-primary">Grades</h3>
            <ul className="flex flex-col gap-3">
              {grades.map((g) => (
                <li key={g.name} className="border-l-4 border-l-brass border border-border bg-card p-5">
                  <h4 className="text-2xl text-primary">{g.name}</h4>
                  <p className="leading-relaxed text-muted-foreground">{g.body}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-4 lg:col-span-3">
            <h3 className="text-4xl text-primary">Specification sheet</h3>
            <div className="overflow-hidden border border-border bg-card">
              <table className="w-full text-left">
                <caption className="sr-only">Standard, indicative specifications for Kaviya coco peat</caption>
                <tbody>
                  {specs.map((s) => (
                    <tr key={s.label} className="border-b border-border last:border-0">
                      <th scope="row" className="w-1/2 px-5 py-3.5 font-semibold text-muted-foreground">
                        {s.label}
                      </th>
                      <td className="px-5 py-3.5 font-semibold">{s.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm text-muted-foreground">
              Standard / indicative values. Actual figures vary by batch and grade; ask for a sample or test report
              before you order.
            </p>
            <h3 className="mt-4 text-3xl text-primary">Suited for</h3>
            <ul className="flex flex-wrap gap-3">
              {uses.map((u) => (
                <li key={u} className="flex items-center gap-2 border border-primary/25 bg-card px-4 py-2 font-semibold">
                  <Check className="size-4 text-primary" aria-hidden="true" />
                  {u}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <h3 className="text-4xl text-primary">Material gallery</h3>
          <ul className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {gallery.map((k) => (
              <li key={k}>
                <Frame visual={{ kind: 'photo', key: k }} ratio="1 / 1" sizes="(min-width: 768px) 22vw, 45vw" />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
