import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { WhatsAppMark } from '@/components/shared/WhatsAppButton'
import { getWhatsAppUrl, SITE_CONFIG } from '@/lib/siteConfig'

interface AdmissionBannerProps {
  onApplyClick: () => void
}

export function AdmissionBanner({ onApplyClick }: AdmissionBannerProps) {
  return (
    <section className="navy-section-bg relative overflow-hidden py-16 text-white lg:py-18">
      <div className="container-site relative z-10 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-accent">
            Admissions Open
          </p>
          <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight sm:text-3xl lg:text-4xl">
            Ready to Take the Next Step in Your Learning Journey?
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-blue-100/90">
            Speak with {SITE_CONFIG.brandName} to explore batch schedules, practical lab facilities, and guidance on choosing the right course for your goals.
          </p>
        </div>

        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <Button
            variant="accent"
            size="lg"
            onClick={onApplyClick}
            className="w-full sm:w-auto"
          >
            Apply Now
            <ArrowRight className="h-4 w-4" />
          </Button>
          <Button variant="whatsapp" size="lg" asChild className="w-full sm:w-auto">
            <a href={getWhatsAppUrl()} target="_blank" rel="noopener noreferrer">
              <WhatsAppMark className="h-4.5 w-4.5" />
              Enquire on WhatsApp
            </a>
          </Button>
        </div>
      </div>
    </section>
  )
}
