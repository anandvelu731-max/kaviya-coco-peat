'use client'

import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { useEffect, useRef, useState, type ChangeEvent, type FormEvent, type ReactNode } from 'react'
import { Heading } from '@/components/ornament'
import { Button, buttonVariants } from '@/components/ui/button'
import {
  GRADES,
  PRODUCTS,
  emptyInquiry,
  mailtoUrl,
  validate,
  whatsappUrl,
  type FieldErrors,
  type InquiryInput,
} from '@/lib/inquiry'
import { site } from '@/lib/site'
import { cn } from '@/lib/utils'

const inputClass =
  'h-11 w-full rounded-sm border border-input bg-card px-3 text-base text-foreground placeholder:text-muted-foreground/70 focus-visible:border-ring focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/30 aria-invalid:border-destructive'

type Status = 'idle' | 'sending' | 'success' | 'error' | 'fallback'

function Field({ id, label, error, children }: { id: string; label: string; error?: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="font-semibold">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="text-sm font-medium text-destructive">
          {error}
        </p>
      )}
    </div>
  )
}

export function Contact() {
  const [values, setValues] = useState<InquiryInput>(emptyInquiry)
  const [errors, setErrors] = useState<FieldErrors>({})
  const [status, setStatus] = useState<Status>('idle')
  const [message, setMessage] = useState('')
  const [fallbackHref, setFallbackHref] = useState('')
  const startedAt = useRef(0)

  useEffect(() => {
    startedAt.current = Date.now()
  }, [])

  const onChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setValues((v) => ({ ...v, [e.target.name]: e.target.value }))

  const aria = (k: keyof InquiryInput) => ({
    'aria-invalid': !!errors[k],
    'aria-describedby': errors[k] ? `${k}-error` : undefined,
  })

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const found = validate(values)
    setErrors(found)
    if (Object.keys(found).length > 0) {
      setStatus('error')
      setMessage('Please fix the highlighted fields.')
      return
    }
    setStatus('sending')
    const honeypot = (e.currentTarget.elements.namedItem('website') as HTMLInputElement | null)?.value ?? ''
    try {
      const res = await fetch('/api/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...values, website: honeypot, startedAt: startedAt.current }),
      })
      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean
        message?: string
        errors?: FieldErrors
        mailto?: string
      }
      if (res.ok && data.ok) {
        setStatus('success')
        return
      }
      if (data.errors) setErrors(data.errors)
      if (data.mailto || res.status >= 500) {
        setFallbackHref(data.mailto ?? mailtoUrl(values))
        setStatus('fallback')
        setMessage(data.message ?? 'We could not send your inquiry online.')
        return
      }
      setStatus('error')
      setMessage(data.message ?? 'Something went wrong. Please try again or use WhatsApp.')
    } catch {
      setFallbackHref(mailtoUrl(values))
      setStatus('fallback')
      setMessage('We could not reach the server.')
    }
  }

  const wa = whatsappUrl(values)

  return (
    <section id="contact" className="py-20 md:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 md:px-6 lg:grid-cols-5 lg:gap-16">
        <div className="flex flex-col gap-8 lg:col-span-2">
          <Heading eyebrow="Bulk inquiry" title="Request a quote for your next load">Share your product, grade and monthly tonnage. We reply with pricing, lead time and dispatch options.</Heading>
          <ul className="flex flex-col gap-5">
            <li className="flex gap-4">
              <MapPin className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
              <div className="flex flex-col">
                <span className="font-bold">Factory &amp; dispatch</span>
                {site.addressLines.map((l) => (
                  <span key={l} className="text-muted-foreground">
                    {l}
                  </span>
                ))}
              </div>
            </li>
            <li className="flex gap-4">
              <Phone className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
              <div className="flex flex-col">
                <span className="font-bold">Phone</span>
                <a href={site.phoneHref} className="text-muted-foreground hover:text-primary">
                  {site.phoneDisplay}
                </a>
              </div>
            </li>
            <li className="flex gap-4">
              <MessageCircle className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
              <div className="flex flex-col">
                <span className="font-bold">WhatsApp</span>
                <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary">
                  Chat with sales
                </a>
              </div>
            </li>
            <li className="flex gap-4">
              <Mail className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
              <div className="flex flex-col">
                <span className="font-bold">Email</span>
                <a href={`mailto:${site.email}`} className="break-all text-muted-foreground hover:text-primary">
                  {site.email}
                </a>
              </div>
            </li>
          </ul>
        </div>

        <div className="rounded-sm border border-border border-t-4 border-t-primary bg-card p-6 shadow-[0_24px_50px_-30px_rgba(27,67,50,0.5)] md:p-10 lg:col-span-3">
          {status === 'success' ? (
            <div role="status" className="flex min-h-80 flex-col items-start justify-center gap-4">
              <h3 className="text-3xl font-bold text-primary">Inquiry received</h3>
              <p className="text-lg leading-relaxed text-muted-foreground">
                Thank you, {values.name}. Our sales team will contact you shortly with a quote.
              </p>
              <a href={wa} target="_blank" rel="noopener noreferrer" className="font-semibold text-primary underline-offset-4 hover:underline">
                Need it faster? Message us on WhatsApp
              </a>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate className="flex flex-col gap-5">
              {/* Honeypot: hidden from people and assistive tech, bots fill it in. */}
              <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                <label htmlFor="website">Website</label>
                <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                <Field id="name" label="Your name" error={errors.name}>
                  <input id="name" name="name" autoComplete="name" required maxLength={80} value={values.name} onChange={onChange} className={inputClass} {...aria('name')} />
                </Field>
                <Field id="company" label="Company" error={errors.company}>
                  <input id="company" name="company" autoComplete="organization" required maxLength={120} value={values.company} onChange={onChange} className={inputClass} {...aria('company')} />
                </Field>
                <Field id="phone" label="Phone / WhatsApp" error={errors.phone}>
                  <input id="phone" name="phone" type="tel" autoComplete="tel" required maxLength={20} placeholder="+91" value={values.phone} onChange={onChange} className={inputClass} {...aria('phone')} />
                </Field>
                <Field id="email" label="Email" error={errors.email}>
                  <input id="email" name="email" type="email" autoComplete="email" required maxLength={160} value={values.email} onChange={onChange} className={inputClass} {...aria('email')} />
                </Field>
                <Field id="product" label="Product" error={errors.product}>
                  <select id="product" name="product" value={values.product} onChange={onChange} className={inputClass} {...aria('product')}>
                    {PRODUCTS.map((p) => (
                      <option key={p}>{p}</option>
                    ))}
                  </select>
                </Field>
                <Field id="grade" label="Grade" error={errors.grade}>
                  <select id="grade" name="grade" value={values.grade} onChange={onChange} className={inputClass} {...aria('grade')}>
                    {GRADES.map((g) => (
                      <option key={g}>{g}</option>
                    ))}
                  </select>
                </Field>
              </div>
              <Field id="tonnage" label="Monthly tonnage" error={errors.tonnage}>
                <input id="tonnage" name="tonnage" required maxLength={40} placeholder="e.g. 20 tons" value={values.tonnage} onChange={onChange} className={inputClass} {...aria('tonnage')} />
              </Field>
              <Field id="message" label="Message (optional)">
                <textarea id="message" name="message" rows={3} maxLength={2000} placeholder="Destination, delivery timeline, packing preference..." value={values.message} onChange={onChange} className={cn(inputClass, 'h-auto py-2.5 leading-relaxed')} />
              </Field>

              {status === 'error' && (
                <p role="alert" className="font-medium text-destructive">
                  {message}
                </p>
              )}
              {status === 'fallback' && (
                <p role="alert" className="font-medium text-destructive">
                  {message}{' '}
                  <a href={fallbackHref} className="underline underline-offset-4">
                    Send it by email instead
                  </a>
                  , or use WhatsApp.
                </p>
              )}

              <div className="flex flex-col gap-3 sm:flex-row">
                <Button type="submit" size="lg" disabled={status === 'sending'} className="h-12 px-8 text-base">
                  {status === 'sending' ? 'Sending…' : 'Send Inquiry'}
                </Button>
                <a href={wa} target="_blank" rel="noopener noreferrer" className={cn(buttonVariants({ variant: 'outline', size: 'lg' }), 'h-12 gap-2 border-primary/30 px-6 text-base text-primary')}>
                  <MessageCircle className="size-4" aria-hidden="true" />
                  Quote via WhatsApp
                </a>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
