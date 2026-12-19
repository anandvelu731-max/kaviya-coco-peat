import { site } from '@/lib/site'

export const PRODUCTS = [
  '5 kg coco peat block',
  '1 kg coco peat block',
  'Husk chips',
  'Dry pith',
  'Coir fibre',
  'Coir thread',
] as const

export const GRADES = [
  'High EC',
  'De-stoned',
  'Sieved',
  'Unsieved',
  'Not sure - please advise',
] as const

export type InquiryInput = {
  name: string
  company: string
  phone: string
  email: string
  product: string
  grade: string
  tonnage: string
  message: string
}

export type FieldErrors = Partial<Record<keyof InquiryInput, string>>

export const emptyInquiry: InquiryInput = {
  name: '',
  company: '',
  phone: '',
  email: '',
  product: PRODUCTS[0],
  grade: GRADES[0],
  tonnage: '',
  message: '',
}

const LIMITS: Record<keyof InquiryInput, number> = {
  name: 80,
  company: 120,
  phone: 20,
  email: 160,
  product: 40,
  grade: 40,
  tonnage: 40,
  message: 2000,
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const PHONE_RE = /^\+?[\d\s-]{8,18}$/

/** Coerce unknown input into a trimmed, length-capped InquiryInput. */
export function sanitize(raw: unknown): InquiryInput {
  const src = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>
  const out = { ...emptyInquiry }
  for (const key of Object.keys(LIMITS) as (keyof InquiryInput)[]) {
    const v = src[key]
    out[key] = typeof v === 'string' ? v.trim().slice(0, LIMITS[key]) : ''
  }
  return out
}

export function validate(i: InquiryInput): FieldErrors {
  const e: FieldErrors = {}
  if (i.name.length < 2) e.name = 'Please enter your name.'
  if (i.company.length < 2) e.company = 'Please enter your company name.'
  if (!PHONE_RE.test(i.phone)) e.phone = 'Please enter a valid phone or WhatsApp number.'
  if (!EMAIL_RE.test(i.email)) e.email = 'Please enter a valid email address.'
  if (!(PRODUCTS as readonly string[]).includes(i.product)) e.product = 'Please choose a product.'
  if (!(GRADES as readonly string[]).includes(i.grade)) e.grade = 'Please choose a grade.'
  if (!/\d/.test(i.tonnage)) e.tonnage = 'Please add your monthly tonnage, e.g. 20 tons.'
  return e
}

function lines(i: Partial<InquiryInput>) {
  return [
    'Hello Kaviya Coco Peat, I would like a quote.',
    `Name: ${i.name || '-'}`,
    `Company: ${i.company || '-'}`,
    `Product: ${i.product || '-'}`,
    `Grade: ${i.grade || '-'}`,
    `Monthly tonnage: ${i.tonnage || '-'}`,
    ...(i.message ? [`Notes: ${i.message}`] : []),
  ]
}

export function whatsappUrl(i: Partial<InquiryInput> = {}) {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(lines(i).join('\n'))}`
}

export function mailtoUrl(i: Partial<InquiryInput> = {}) {
  const subject = `Quote inquiry - ${i.company || 'New buyer'} (${i.product || 'coco peat'})`
  const body = [...lines(i), `Phone: ${i.phone || '-'}`, `Email: ${i.email || '-'}`].join('\n')
  return `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}
