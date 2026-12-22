import { getWhatsAppUrl, SITE_CONFIG } from '@/lib/siteConfig'

export function WhatsAppMark({ className = 'h-4.5 w-4.5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91C21.96 6.45 17.5 2 12.04 2Zm5.8 14.21c-.24.68-1.42 1.31-1.97 1.39-.5.07-1.14.11-1.84-.12-.42-.14-.97-.32-1.67-.62-2.94-1.27-4.86-4.23-5.01-4.43-.15-.2-1.19-1.59-1.19-3.03s.75-2.15 1.02-2.44c.27-.29.59-.37.78-.37h.56c.18 0 .42-.07.66.5.24.58.83 2.02.9 2.17.07.15.12.32.02.52-.1.2-.15.32-.29.49-.15.17-.31.38-.44.51-.15.15-.3.31-.13.6.17.29.76 1.26 1.64 2.04 1.12 1 2.07 1.31 2.36 1.46.29.15.46.12.63-.07.17-.2.73-.85.93-1.14.2-.29.39-.24.66-.15.27.1 1.71.81 2 .95.29.15.49.22.56.34.07.12.07.7-.17 1.38Z" />
    </svg>
  )
}

export function FloatingWhatsApp() {
  return (
    <a
      href={getWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat with ${SITE_CONFIG.brandName} on WhatsApp`}
      className="group fixed bottom-5 right-5 z-40 inline-flex h-13 w-13 items-center justify-center gap-2 rounded-full bg-[#16a34a] text-white shadow-[0_12px_28px_-6px_rgba(22,163,74,0.55)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#15803d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:ring-offset-2 sm:bottom-6 sm:right-6 lg:h-auto lg:w-auto lg:px-4.5 lg:py-3"
    >
      <WhatsAppMark className="h-6 w-6 shrink-0" />
      <span className="hidden text-sm font-semibold tracking-tight lg:inline">
        WhatsApp
      </span>
    </a>
  )
}
