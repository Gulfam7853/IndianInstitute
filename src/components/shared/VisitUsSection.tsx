import { MapPin, Phone, Navigation, ExternalLink, Building2 } from 'lucide-react'
import { SectionHeading } from '@/components/shared/SectionHeading'
import { Button } from '@/components/ui/button'
import { WhatsAppMark } from '@/components/shared/WhatsAppButton'
import { SITE_CONFIG } from '@/lib/siteConfig'

export function VisitUsSection() {
  return (
    <section
      id="visit-our-institute"
      aria-labelledby="visit-our-institute-heading"
      className="border-t border-slate-200/80 bg-background py-14 lg:py-20"
    >
      <div className="container-site">
        <SectionHeading
          eyebrow="Our Location"
          title="Visit Our Institute"
          subtitle="Find us easily and visit IndianInstitue to begin your learning journey."
        />

        <div className="mt-10 grid items-stretch gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Interactive Google Map Container */}
          <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[var(--shadow-card)] transition-shadow duration-300 hover:shadow-[var(--shadow-card-hover)] lg:col-span-7">
            <iframe
              title="INDIAN INSTITUTE Location on Google Maps — Sultanpur, Uttar Pradesh"
              src={SITE_CONFIG.mapsEmbedUrl}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
              className="block h-[300px] w-full border-0 md:h-[400px]"
            />
          </div>

          {/* Location Information Card */}
          <aside className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 shadow-[var(--shadow-card)] transition-all duration-300 hover:border-secondary/35 hover:shadow-[var(--shadow-card-hover)] lg:col-span-5 lg:min-h-[400px]">
            <div>
              <div className="flex items-center gap-3 border-b border-slate-100 pb-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary text-accent shadow-sm">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-secondary">
                    Official Location
                  </p>
                  <h3
                    id="visit-our-institute-heading"
                    className="font-display text-lg font-extrabold tracking-tight text-primary"
                  >
                    {SITE_CONFIG.officialInstituteName}
                  </h3>
                </div>
              </div>

              <dl className="mt-3.5 grid gap-2.5 sm:grid-cols-2">
                <div className="flex items-start gap-2.5 rounded-xl bg-[#F5F7FB] p-2.5 transition-colors hover:bg-blue-50/70">
                  <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-secondary" />
                  <div className="min-w-0">
                    <dt className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                      Institute Name
                    </dt>
                    <dd className="mt-0.5 text-sm font-bold text-primary">
                      {SITE_CONFIG.officialInstituteName}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 rounded-xl bg-[#F5F7FB] p-2.5 transition-colors hover:bg-blue-50/70">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-secondary" />
                  <div className="min-w-0">
                    <dt className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                      Location
                    </dt>
                    <dd className="mt-0.5 text-xs font-semibold leading-snug text-primary sm:text-[13px]">
                      {SITE_CONFIG.addressPlaceholder}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 rounded-xl bg-[#F5F7FB] p-2.5 transition-colors hover:bg-blue-50/70">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                  <div className="min-w-0">
                    <dt className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                      Contact Number
                    </dt>
                    <dd className="mt-0.5">
                      <a
                        href={`tel:+91${SITE_CONFIG.phoneRaw}`}
                        className="text-sm font-bold text-primary transition hover:text-secondary"
                      >
                        {SITE_CONFIG.phoneRaw}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 rounded-xl bg-[#F5F7FB] p-2.5 transition-colors hover:bg-emerald-50/70">
                  <WhatsAppMark className="mt-0.5 h-4 w-4 shrink-0 text-[#16a34a]" />
                  <div className="min-w-0">
                    <dt className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                      WhatsApp
                    </dt>
                    <dd className="mt-0.5">
                      <a
                        href={SITE_CONFIG.whatsappBaseUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm font-bold text-[#15803d] transition hover:underline"
                      >
                        {SITE_CONFIG.phoneRaw}
                      </a>
                    </dd>
                  </div>
                </div>
              </dl>

              <a
                href={SITE_CONFIG.mapsShareUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2.5 inline-flex items-center gap-1 text-xs font-semibold text-secondary hover:underline"
              >
                Open exact pin in Google Maps
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>

            {/* Action Buttons */}
            <div className="mt-3.5 flex flex-col gap-2 border-t border-slate-100 pt-3.5">
              <Button variant="primary" size="md" asChild className="w-full">
                <a
                  href={SITE_CONFIG.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Navigation className="h-4 w-4 text-accent" />
                  Get Directions
                </a>
              </Button>

              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <Button variant="whatsapp" size="md" asChild className="w-full px-3">
                  <a
                    href={SITE_CONFIG.whatsappBaseUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <WhatsAppMark className="h-4 w-4 shrink-0" />
                    Contact on WhatsApp
                  </a>
                </Button>

                <Button variant="secondary" size="md" asChild className="w-full px-3">
                  <a href={`tel:+91${SITE_CONFIG.phoneRaw}`}>
                    <Phone className="h-4 w-4 shrink-0" />
                    Call Now
                  </a>
                </Button>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
