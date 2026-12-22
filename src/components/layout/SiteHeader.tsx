import * as React from 'react'
import { NavLink } from 'react-router-dom'
import { Menu, Phone, X, Sparkles } from 'lucide-react'
import { InstagramMark, YouTubeMark } from '@/components/shared/SocialIcons'
import { BrandLogo } from '@/components/shared/BrandLogo'
import { Button } from '@/components/ui/button'
import { DrawerPanel, Modal, ModalClose, ModalTrigger } from '@/components/ui/modal'
import { WhatsAppMark } from '@/components/shared/WhatsAppButton'
import { getWhatsAppUrl, SITE_CONFIG } from '@/lib/siteConfig'
import { cn } from '@/lib/utils'

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/courses', label: 'Courses' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/faculty', label: 'Faculty' },
  { to: '/contact', label: 'Contact Us' },
]

interface SiteHeaderProps {
  onApplyClick: () => void
}

export function SiteHeader({ onApplyClick }: SiteHeaderProps) {
  const [scrolled, setScrolled] = React.useState(false)
  const [mobileOpen, setMobileOpen] = React.useState(false)

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className="w-full">
      {/* Top announcement & utility bar */}
      <div className="bg-primary text-white">
        <div className="container-site flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5 py-2 text-xs">
          <div className="flex items-center gap-2 font-medium text-blue-100">
            <Sparkles className="h-3.5 w-3.5 shrink-0 text-accent" />
            <span>
              Admissions Open — Enquire today for upcoming computer &amp; skill batches.
            </span>
          </div>

          <div className="hidden items-center gap-4 sm:flex">
            <a
              href={`tel:+91${SITE_CONFIG.phoneRaw}`}
              className="inline-flex items-center gap-1.5 font-semibold text-white transition hover:text-accent"
            >
              <Phone className="h-3.5 w-3.5 text-accent" />
              {SITE_CONFIG.phoneDisplay}
            </a>
            <span className="h-3.5 w-px bg-white/20" aria-hidden="true" />
            <div className="flex items-center gap-2.5">
              <a
                href={SITE_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="IndianInstitue on Instagram"
                className="text-blue-100 transition hover:text-accent"
              >
                <InstagramMark className="h-3.5 w-3.5" />
              </a>
              <a
                href={SITE_CONFIG.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="IndianInstitue on YouTube"
                className="text-blue-100 transition hover:text-accent"
              >
                <YouTubeMark className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main sticky navigation */}
      <div
        className={cn(
          'sticky top-0 z-30 w-full border-b bg-white/95 backdrop-blur-md transition-all duration-200',
          scrolled
            ? 'border-slate-200/90 shadow-[0_8px_24px_-12px_rgba(16,42,86,0.16)]'
            : 'border-slate-200/60'
        )}
      >
        <div className="container-site flex h-[72px] items-center justify-between gap-4">
          <BrandLogo variant="dark" showTagline />

          {/* Desktop Navigation */}
          <nav aria-label="Main navigation" className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  cn(
                    'relative rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors',
                    isActive
                      ? 'text-secondary'
                      : 'text-slate-700 hover:bg-slate-50 hover:text-primary'
                  )
                }
              >
                {({ isActive }) => (
                  <>
                    {item.label}
                    {isActive && (
                      <span className="absolute bottom-0.5 left-3.5 right-3.5 h-0.5 rounded-full bg-accent" />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Desktop CTAs */}
          <div className="hidden items-center gap-2.5 lg:flex">
            <Button variant="primary" size="sm" onClick={onApplyClick}>
              Apply Now
            </Button>
            <Button variant="whatsapp" size="sm" asChild>
              <a href={getWhatsAppUrl()} target="_blank" rel="noopener noreferrer">
                <WhatsAppMark className="h-4 w-4" />
                WhatsApp Enquiry
              </a>
            </Button>
          </div>

          {/* Mobile Menu Trigger */}
          <div className="flex items-center gap-2 lg:hidden">
            <Button
              variant="whatsapp"
              size="icon"
              asChild
              className="h-9.5 w-9.5 rounded-lg"
            >
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp Enquiry"
              >
                <WhatsAppMark className="h-4.5 w-4.5" />
              </a>
            </Button>

            <Modal open={mobileOpen} onOpenChange={setMobileOpen}>
              <ModalTrigger asChild>
                <Button
                  variant="outline"
                  size="icon"
                  aria-label="Open navigation menu"
                  className="h-9.5 w-9.5 rounded-lg"
                >
                  <Menu className="h-5 w-5" />
                </Button>
              </ModalTrigger>
              <DrawerPanel>
                <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
                  <BrandLogo
                    variant="dark"
                    showTagline
                    onClick={() => setMobileOpen(false)}
                  />
                  <ModalClose asChild>
                    <button
                      aria-label="Close navigation menu"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-600 hover:bg-slate-100 hover:text-primary"
                    >
                      <X className="h-5 w-5" />
                    </button>
                  </ModalClose>
                </div>

                <nav
                  aria-label="Mobile navigation"
                  className="flex flex-1 flex-col gap-1 overflow-y-auto px-4 py-5"
                >
                  {NAV_LINKS.map((item) => (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      end={item.to === '/'}
                      onClick={() => setMobileOpen(false)}
                      className={({ isActive }) =>
                        cn(
                          'flex items-center justify-between rounded-xl px-4 py-3 text-[15px] font-semibold transition-colors',
                          isActive
                            ? 'bg-primary/5 text-secondary ring-1 ring-secondary/15'
                            : 'text-slate-700 hover:bg-slate-50 hover:text-primary'
                        )
                      }
                    >
                      {item.label}
                    </NavLink>
                  ))}

                  <div className="mt-5 space-y-2.5 border-t border-slate-100 pt-5">
                    <Button
                      variant="primary"
                      size="lg"
                      className="w-full"
                      onClick={() => {
                        setMobileOpen(false)
                        onApplyClick()
                      }}
                    >
                      Apply Now
                    </Button>
                    <Button variant="whatsapp" size="lg" className="w-full" asChild>
                      <a
                        href={getWhatsAppUrl()}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <WhatsAppMark className="h-4.5 w-4.5" />
                        WhatsApp Enquiry
                      </a>
                    </Button>
                  </div>

                  <div className="mt-auto pt-6 text-xs text-slate-500">
                    <a
                      href={`tel:+91${SITE_CONFIG.phoneRaw}`}
                      className="flex items-center gap-2 font-semibold text-primary"
                    >
                      <Phone className="h-3.5 w-3.5 text-secondary" />
                      {SITE_CONFIG.phoneDisplay}
                    </a>
                    <div className="mt-3 flex items-center gap-3">
                      <a
                        href={SITE_CONFIG.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-slate-600 hover:text-primary"
                      >
                        <InstagramMark className="h-4 w-4" />
                        Instagram
                      </a>
                      <a
                        href={SITE_CONFIG.youtubeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-slate-600 hover:text-primary"
                      >
                        <YouTubeMark className="h-4 w-4" />
                        YouTube
                      </a>
                    </div>
                  </div>
                </nav>
              </DrawerPanel>
            </Modal>
          </div>
        </div>
      </div>
    </header>
  )
}
