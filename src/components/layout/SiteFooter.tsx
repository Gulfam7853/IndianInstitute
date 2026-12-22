import { Link } from 'react-router-dom'
import { Phone, MapPin, Clock, ArrowRight } from 'lucide-react'
import { InstagramMark, YouTubeMark } from '@/components/shared/SocialIcons'
import { BrandLogo } from '@/components/shared/BrandLogo'
import { Button } from '@/components/ui/button'
import { WhatsAppMark } from '@/components/shared/WhatsAppButton'
import { getWhatsAppUrl, SITE_CONFIG } from '@/lib/siteConfig'

const CURRENT_YEAR = new Date().getFullYear()

const QUICK_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/courses', label: 'Courses' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/faculty', label: 'Faculty' },
  { to: '/contact', label: 'Contact Us' },
]

const COURSE_GROUPS = [
  { label: 'Computer Courses', category: 'Computer Courses' },
  { label: 'Programming & Web', category: 'Programming' },
  { label: 'Accounting & GST', category: 'Accounting' },
  { label: 'Professional Skills', category: 'Professional Skills' },
]

export function SiteFooter() {
  return (
    <footer className="bg-primary text-blue-100">
      <div className="container-site py-14 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <BrandLogo variant="light" showTagline />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-blue-100/80">
              Building practical computer knowledge, career confidence, and future-ready skills through guided classrooms and hands-on lab learning.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Button variant="whatsapp" size="sm" asChild>
                <a href={getWhatsAppUrl()} target="_blank" rel="noopener noreferrer">
                  <WhatsAppMark className="h-4 w-4" />
                  WhatsApp Us
                </a>
              </Button>
              <a
                href={SITE_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/20 bg-white/5 text-white transition hover:border-accent hover:bg-accent hover:text-primary"
              >
                <InstagramMark className="h-4 w-4" />
              </a>
              <a
                href={SITE_CONFIG.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/20 bg-white/5 text-white transition hover:border-accent hover:bg-accent hover:text-primary"
              >
                <YouTubeMark className="h-4.5 w-4.5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Quick Links
            </h3>
            <div className="mt-2 h-0.5 w-8 rounded-full bg-accent" />
            <ul className="mt-4 space-y-2.5 text-sm">
              {QUICK_LINKS.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="inline-flex items-center gap-1.5 text-blue-100/80 transition hover:translate-x-0.5 hover:text-accent"
                  >
                    <ArrowRight className="h-3 w-3 opacity-60" />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Course Categories */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Course Categories
            </h3>
            <div className="mt-2 h-0.5 w-8 rounded-full bg-accent" />
            <ul className="mt-4 space-y-2.5 text-sm">
              {COURSE_GROUPS.map((group) => (
                <li key={group.category}>
                  <Link
                    to={`/courses?category=${encodeURIComponent(group.category)}`}
                    className="inline-flex items-center gap-1.5 text-blue-100/80 transition hover:translate-x-0.5 hover:text-accent"
                  >
                    <ArrowRight className="h-3 w-3 opacity-60" />
                    {group.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Get In Touch
            </h3>
            <div className="mt-2 h-0.5 w-8 rounded-full bg-accent" />
            <ul className="mt-4 space-y-3.5 text-sm text-blue-100/85">
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <div>
                  <a
                    href={`tel:+91${SITE_CONFIG.phoneRaw}`}
                    className="font-semibold text-white hover:text-accent"
                  >
                    {SITE_CONFIG.phoneDisplay}
                  </a>
                  <p className="text-xs text-blue-200/70">Call or WhatsApp Enquiry</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <span>{SITE_CONFIG.officeHours}</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <span className="text-xs leading-relaxed text-blue-100/75">
                  {SITE_CONFIG.addressPlaceholder}
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Strip */}
      <div className="border-t border-white/10 bg-[#0b1e3f]">
        <div className="container-site flex flex-col items-center gap-1.5 pb-20 pt-4 text-center text-xs text-blue-200/75 sm:flex-row sm:items-center sm:gap-4 sm:py-4 sm:text-left">
          <p>
            © {CURRENT_YEAR} {SITE_CONFIG.brandName}. All rights reserved.
          </p>
          <span className="hidden h-3 w-px bg-white/20 sm:inline-block" aria-hidden="true" />
          <p className="font-medium text-blue-100/80">{SITE_CONFIG.tagline}</p>
        </div>
      </div>
    </footer>
  )
}
