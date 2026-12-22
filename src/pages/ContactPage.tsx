import * as React from 'react'
import {
  Phone,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  ExternalLink,
} from 'lucide-react'
import { InstagramMark, YouTubeMark } from '@/components/shared/SocialIcons'
import { PageBanner } from '@/components/shared/PageBanner'
import { SectionHeading } from '@/components/shared/SectionHeading'
import { Button } from '@/components/ui/button'
import { FieldLabel, Input, Textarea } from '@/components/ui/fields'
import { WhatsAppMark } from '@/components/shared/WhatsAppButton'
import { COURSES } from '@/data/courses'
import { getWhatsAppUrl, SITE_CONFIG } from '@/lib/siteConfig'

export function ContactPage() {
  const [name, setName] = React.useState('')
  const [phone, setPhone] = React.useState('')
  const [email, setEmail] = React.useState('')
  const [course, setCourse] = React.useState('')
  const [message, setMessage] = React.useState('')
  const [error, setError] = React.useState('')
  const [submitted, setSubmitted] = React.useState(false)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const digits = phone.replace(/\D/g, '')
    if (name.trim().length < 2) {
      setError('Please enter your full name.')
      return
    }
    if (digits.length < 10) {
      setError('Please enter a valid 10-digit mobile number.')
      return
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address or leave it blank.')
      return
    }
    setError('')

    const text = [
      `Hello ${SITE_CONFIG.brandName}, I have submitted a contact enquiry.`,
      `Name: ${name.trim()}`,
      `Phone: ${digits}`,
      email.trim() ? `Email: ${email.trim()}` : '',
      course ? `Course Interest: ${course}` : '',
      message.trim() ? `Message: ${message.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n')

    setSubmitted(true)
    window.open(getWhatsAppUrl(text), '_blank', 'noopener,noreferrer')
  }

  return (
    <>
      <PageBanner
        crumb="Contact Us"
        title="Get In Touch With IndianInstitue"
        subtitle="Have questions about courses, batch timings, or admissions? Reach out directly by phone, WhatsApp, or our quick enquiry form."
      />

      <section className="bg-background py-14 lg:py-18">
        <div className="container-site">
          {/* Contact Info Cards */}
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <a
              href={`tel:+91${SITE_CONFIG.phoneRaw}`}
              className="group rounded-2xl border border-slate-200/80 bg-white p-6 shadow-[var(--shadow-card)] transition hover:-translate-y-0.5 hover:border-secondary"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary text-accent">
                <Phone className="h-5 w-5" />
              </div>
              <p className="mt-4 text-xs font-bold uppercase tracking-wider text-slate-500">
                Phone Number
              </p>
              <p className="mt-1 font-display text-lg font-extrabold text-primary group-hover:text-secondary">
                {SITE_CONFIG.phoneDisplay}
              </p>
            </a>

            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-2xl border border-slate-200/80 bg-white p-6 shadow-[var(--shadow-card)] transition hover:-translate-y-0.5 hover:border-emerald-500"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#16a34a] text-white">
                <WhatsAppMark className="h-5.5 w-5.5" />
              </div>
              <p className="mt-4 text-xs font-bold uppercase tracking-wider text-slate-500">
                WhatsApp Enquiry
              </p>
              <p className="mt-1 font-display text-base font-bold text-[#15803d] group-hover:underline">
                Chat Now on WhatsApp
              </p>
            </a>

            <a
              href={SITE_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-2xl border border-slate-200/80 bg-white p-6 shadow-[var(--shadow-card)] transition hover:-translate-y-0.5 hover:border-pink-400"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#f59e0b] via-[#ec4899] to-[#2563eb] text-white">
                <InstagramMark className="h-5 w-5" />
              </div>
              <p className="mt-4 text-xs font-bold uppercase tracking-wider text-slate-500">
                Instagram
              </p>
              <p className="mt-1 inline-flex items-center gap-1 font-display text-sm font-bold text-primary group-hover:text-secondary">
                {SITE_CONFIG.instagramHandle}
                <ExternalLink className="h-3.5 w-3.5" />
              </p>
            </a>

            <a
              href={SITE_CONFIG.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-2xl border border-slate-200/80 bg-white p-6 shadow-[var(--shadow-card)] transition hover:-translate-y-0.5 hover:border-red-400"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#dc2626] text-white">
                <YouTubeMark className="h-5.5 w-5.5" />
              </div>
              <p className="mt-4 text-xs font-bold uppercase tracking-wider text-slate-500">
                YouTube Channel
              </p>
              <p className="mt-1 inline-flex items-center gap-1 font-display text-sm font-bold text-primary group-hover:text-red-600">
                {SITE_CONFIG.youtubeHandle}
                <ExternalLink className="h-3.5 w-3.5" />
              </p>
            </a>
          </div>

          {/* Main Grid: Form + Map Placeholder */}
          <div className="mt-12 grid gap-8 lg:grid-cols-12">
            {/* Enquiry Form */}
            <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-[var(--shadow-card)] sm:p-8 lg:col-span-7">
              <SectionHeading
                align="left"
                eyebrow="Send a Message"
                title="Admission & Course Enquiry Form"
                subtitle="Fill out your details below. Submitting opens WhatsApp with your message pre-filled for an instant reply."
              />

              {submitted ? (
                <div className="mt-8 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-6 text-center">
                  <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-600" />
                  <h3 className="mt-3 font-display text-lg font-bold text-primary">
                    Enquiry Ready on WhatsApp
                  </h3>
                  <p className="mt-1 text-sm text-slate-600">
                    Your details were prepared for WhatsApp ({SITE_CONFIG.phoneDisplay}).
                  </p>
                  <div className="mt-5 flex flex-wrap justify-center gap-3">
                    <Button variant="whatsapp" asChild>
                      <a href={getWhatsAppUrl()} target="_blank" rel="noopener noreferrer">
                        <WhatsAppMark className="h-4 w-4" />
                        Open WhatsApp
                      </a>
                    </Button>
                    <Button variant="outline" onClick={() => setSubmitted(false)}>
                      Send Another Enquiry
                    </Button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-7 space-y-4">
                  {error && (
                    <div className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700">
                      {error}
                    </div>
                  )}

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <FieldLabel htmlFor="contact-name">Full Name *</FieldLabel>
                      <Input
                        id="contact-name"
                        placeholder="Enter your name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                      />
                    </div>
                    <div>
                      <FieldLabel htmlFor="contact-phone">Mobile Number *</FieldLabel>
                      <Input
                        id="contact-phone"
                        type="tel"
                        placeholder="10-digit mobile number"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <FieldLabel htmlFor="contact-email">Email (Optional)</FieldLabel>
                      <Input
                        id="contact-email"
                        type="email"
                        placeholder="you@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                      />
                    </div>
                    <div>
                      <FieldLabel htmlFor="contact-course">Interested Course</FieldLabel>
                      <select
                        id="contact-course"
                        value={course}
                        onChange={(e) => setCourse(e.target.value)}
                        className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-secondary focus:outline-none focus:ring-2 focus:ring-secondary/20"
                      >
                        <option value="">Select a course (optional)</option>
                        {COURSES.map((item) => (
                          <option key={item.id} value={item.title}>
                            {item.shortTitle ?? item.title}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <FieldLabel htmlFor="contact-message">Your Message</FieldLabel>
                    <Textarea
                      id="contact-message"
                      placeholder="Write your questions about batches, syllabus, fees, or admission..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                    />
                  </div>

                  <Button type="submit" variant="whatsapp" size="lg" className="w-full sm:w-auto">
                    <Send className="h-4 w-4" />
                    Submit via WhatsApp
                  </Button>
                </form>
              )}
            </div>

            {/* Map Embed Placeholder + Details */}
            <div className="flex flex-col gap-6 lg:col-span-5">
              <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-[var(--shadow-card)]">
                <h3 className="font-display text-lg font-bold text-primary">
                  Institute Location &amp; Hours
                </h3>
                <ul className="mt-4 space-y-3.5 text-sm text-slate-600">
                  <li className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-secondary" />
                    <span>{SITE_CONFIG.addressPlaceholder}</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                    <span>{SITE_CONFIG.officeHours}</span>
                  </li>
                </ul>
              </div>

              {/* Official Location & Directions Card */}
              <div className="flex flex-1 flex-col items-center justify-center rounded-2xl border border-slate-200/90 bg-gradient-to-br from-white via-[#F5F7FB] to-blue-50/70 p-8 text-center shadow-[var(--shadow-card)]">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-accent shadow-md">
                  <MapPin className="h-7 w-7" />
                </div>
                <p className="mt-4 text-[11px] font-bold uppercase tracking-[0.16em] text-secondary">
                  {SITE_CONFIG.officialInstituteName}
                </p>
                <h3 className="mt-1 font-display text-lg font-bold text-primary">
                  {SITE_CONFIG.addressPlaceholder}
                </h3>
                <p className="mt-2 max-w-xs text-sm leading-relaxed text-slate-600">
                  Use the interactive Google Map right below to explore our exact location or open turn-by-turn directions.
                </p>
                <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
                  <Button variant="primary" size="sm" asChild>
                    <a
                      href={SITE_CONFIG.mapsDirectionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Get Directions
                    </a>
                  </Button>
                  <Button variant="outline" size="sm" asChild>
                    <a href="#visit-our-institute">
                      View Map Below
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
