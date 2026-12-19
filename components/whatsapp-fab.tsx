import { MessageCircle } from 'lucide-react'
import { whatsappUrl } from '@/lib/inquiry'

export function WhatsAppFab() {
  return (
    <a
      href={whatsappUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Kaviya Coco Peat on WhatsApp"
      className="fixed bottom-5 right-5 z-50 flex h-14 items-center gap-2 rounded-full bg-[#25D366] px-5 font-semibold text-[#0B3D1E] shadow-lg shadow-black/25 outline-none transition-transform hover:scale-105 focus-visible:ring-4 focus-visible:ring-primary/40"
    >
      <MessageCircle className="size-6" aria-hidden="true" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  )
}
