import { NextResponse } from 'next/server'
import nodemailer from 'nodemailer'
import { mailtoUrl, sanitize, validate, type InquiryInput } from '@/lib/inquiry'
import { site } from '@/lib/site'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

const MAX_BODY_BYTES = 10_000
const WINDOW_MS = 10 * 60 * 1000
const MAX_PER_WINDOW = 5
const MIN_FILL_MS = 1500

// Best-effort limiter. On serverless each instance has its own memory, so this slows
// casual abuse; add a shared store (e.g. Upstash) if you need hard guarantees.
const hits = new Map<string, number[]>()

function rateLimited(ip: string, now: number) {
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS)
  recent.push(now)
  hits.set(ip, recent)
  if (hits.size > 5000) {
    for (const [k, v] of hits) if (!v.some((t) => now - t < WINDOW_MS)) hits.delete(k)
  }
  return recent.length > MAX_PER_WINDOW
}

function clientIp(req: Request) {
  const fwd = req.headers.get('x-forwarded-for')
  return (fwd?.split(',')[0] ?? req.headers.get('x-real-ip') ?? 'unknown').trim()
}

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!)

const oneLine = (s: string) => s.replace(/[\r\n]+/g, ' ')

function render(i: InquiryInput) {
  const rows: [string, string][] = [
    ['Name', i.name],
    ['Company', i.company],
    ['Phone / WhatsApp', i.phone],
    ['Email', i.email],
    ['Product', i.product],
    ['Grade', i.grade],
    ['Monthly tonnage', i.tonnage],
    ['Message', i.message || '-'],
  ]
  const text = rows.map(([k, v]) => `${k}: ${v}`).join('\n')
  const html =
    '<table cellpadding="6" style="font-family:Arial,sans-serif;font-size:14px;border-collapse:collapse">' +
    rows
      .map(([k, v]) => `<tr><td style="color:#6F4E37;font-weight:bold;vertical-align:top">${esc(k)}</td><td>${esc(v).replace(/\n/g, '<br>')}</td></tr>`)
      .join('') +
    '</table>'
  return { text, html, subject: oneLine(`New quote inquiry - ${i.company} (${i.product}, ${i.tonnage})`) }
}

async function sendMail(i: InquiryInput): Promise<'smtp' | 'resend' | null> {
  const to = process.env.TO_EMAIL || site.email
  const { text, html, subject } = render(i)
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, SMTP_SECURE, FROM_EMAIL, RESEND_API_KEY } = process.env

  if (SMTP_HOST && SMTP_PORT && SMTP_USER && SMTP_PASS) {
    const port = Number(SMTP_PORT)
    const transport = nodemailer.createTransport({
      host: SMTP_HOST,
      port,
      secure: SMTP_SECURE ? SMTP_SECURE === 'true' : port === 465,
      auth: { user: SMTP_USER, pass: SMTP_PASS },
    })
    await transport.sendMail({
      from: FROM_EMAIL || `Kaviya Coco Peat Website <${SMTP_USER}>`,
      to,
      replyTo: i.email,
      subject,
      text,
      html,
    })
    return 'smtp'
  }

  if (RESEND_API_KEY) {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: FROM_EMAIL || 'Kaviya Coco Peat <onboarding@resend.dev>',
        to: [to],
        reply_to: i.email,
        subject,
        text,
        html,
      }),
    })
    if (!res.ok) throw new Error(`Resend responded ${res.status}`)
    return 'resend'
  }

  return null
}

export async function POST(req: Request) {
  const now = Date.now()

  if (!req.headers.get('content-type')?.includes('application/json')) {
    return NextResponse.json({ ok: false, message: 'Unsupported content type.' }, { status: 415 })
  }
  if (rateLimited(clientIp(req), now)) {
    return NextResponse.json(
      { ok: false, message: 'Too many requests. Please try again in a few minutes or use WhatsApp.' },
      { status: 429, headers: { 'Retry-After': '600' } },
    )
  }

  const raw = await req.text()
  if (raw.length > MAX_BODY_BYTES) {
    return NextResponse.json({ ok: false, message: 'Request too large.' }, { status: 413 })
  }

  let body: Record<string, unknown>
  try {
    body = JSON.parse(raw)
  } catch {
    return NextResponse.json({ ok: false, message: 'Invalid JSON.' }, { status: 400 })
  }

  // Honeypot and minimum-fill-time: pretend success so bots learn nothing.
  const startedAt = typeof body.startedAt === 'number' ? body.startedAt : 0
  if (typeof body.website === 'string' && body.website.trim() !== '') return NextResponse.json({ ok: true })
  if (startedAt > 0 && now - startedAt < MIN_FILL_MS) return NextResponse.json({ ok: true })

  const input = sanitize(body)
  const errors = validate(input)
  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ ok: false, message: 'Please fix the highlighted fields.', errors }, { status: 422 })
  }

  try {
    const via = await sendMail(input)
    if (!via) {
      return NextResponse.json(
        { ok: false, fallback: 'mailto', message: 'Online delivery is not configured yet.', mailto: mailtoUrl(input) },
        { status: 503 },
      )
    }
    return NextResponse.json({ ok: true })
  } catch (err) {
    console.error('[inquiry] send failed:', err instanceof Error ? err.message : err)
    return NextResponse.json(
      { ok: false, fallback: 'mailto', message: 'We could not send your inquiry just now.', mailto: mailtoUrl(input) },
      { status: 502 },
    )
  }
}

export function GET() {
  return NextResponse.json({ ok: false, message: 'Method not allowed.' }, { status: 405, headers: { Allow: 'POST' } })
}
