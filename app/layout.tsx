import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Cormorant_Garamond, Source_Sans_3 } from 'next/font/google'
import { site } from '@/lib/site'
import './globals.css'

const display = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-display',
  display: 'swap',
})
const sourceSans = Source_Sans_3({
  subsets: ['latin'],
  variable: '--font-source-sans',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: 'Kaviya Coco Peat | Compressed Coco Peat Blocks Manufacturer, Tamil Nadu',
  description:
    'Kaviya Coco Peat, Nangavalli, Tamil Nadu: 5 kg and 1 kg coco peat blocks, husk chips, dry pith, coir fibre and coir thread. About 400–500 tons a month for nurseries, greenhouses and export.',
  keywords: [
    'coco peat blocks',
    'compressed coco peat',
    '5 kg coco peat block',
    'coir pith',
    'low EC coco peat',
    'coco peat manufacturer Tamil Nadu',
    'coco peat exporter India',
  ],
  openGraph: {
    title: 'Kaviya Coco Peat — Compressed Coco Peat Blocks in Bulk',
    description:
      'Coco peat blocks, chips, pith, fibre and thread, pressed and dispatched from Tamil Nadu.',
    images: ['/images/hero.jpeg'],
    type: 'website',
  },
verification: {
    google: 'U7DA9ft_h0RsHI1YdQsOlwYS24t8qix6p8DjX4Yafoc',
  },
}

export const viewport: Viewport = {
  themeColor: '#1B4332',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${display.variable} ${sourceSans.variable} bg-background`}>
      <body className="antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}