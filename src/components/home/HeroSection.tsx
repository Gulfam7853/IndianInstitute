import * as React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, BookOpen, CalendarCheck, MonitorCheck, Users, Clock } from 'lucide-react'
import { COURSES } from '@/data/courses'
import { getWhatsAppUrl, SITE_CONFIG } from '@/lib/siteConfig'
import { Button } from '@/components/ui/button'
import { Input, FieldLabel } from '@/components/ui/fields'
import { WhatsAppMark } from '@/components/shared/WhatsAppButton'

const HERO_PILLARS = [
  {
    icon: MonitorCheck,
    title: 'Practical Lab Training',
    text: 'Dedicated hands-on system time',
  },
  {
    icon: Clock,
    title: 'Flexible Batch Slots',
    text: 'Morning to evening timings',
  },
  {
    icon: BookOpen,
    title: 'Guided Curriculum',
    text: 'Structured beginner-friendly flow',
  },
  {
    icon: Users,
    title: 'Personal Attention',
    text: 'Supportive classroom guidance',
  },
]

export function HeroSection() {
  const [name, setName] = React.useState('')
  const [phone, setPhone] = React.useState('')
  const [course, setCourse] = React.useState(COURSES[0].title)
  const [batch, setBatch] = React.useState<string>(SITE_CONFIG.batchTimings[0])
  const [error, setError] = React.useState('')

  function handleQuickEnquiry(e: React.FormEvent) {
    e.preventDefault()
    const digits = phone.replace(/\D/g, '')
    if (name.trim().length < 2) {
      setError('Please enter your name.')
      return
    }
    if (digits.length < 10) {
      setError('Please enter a valid 10-digit phone number.')
      return
    }
    setError('')
    const msg = [
      `Hello ${SITE_CONFIG.brandName}, I would like to book a free demo / admission enquiry.`,
      `Name: ${name.trim()}`,
      `Phone: ${digits}`,
      `Course: ${course}`,
      `Preferred Batch: ${batch}`,
    ].join('\n')
    window.open(getWhatsAppUrl(msg), '_blank', 'noopener,noreferrer')
  }

  return (
    <section className="relative">
      {/* Main Photo Hero */}
      <div className="relative overflow-hidden bg-primary">
        <img
          src="/images/hero-campus-lab.jpg"
          alt="Students learning in a modern IndianInstitue computer lab"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        {/* Clean directional navy scrim for strong typography contrast */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(95deg, rgba(11,30,63,0.93) 0%, rgba(16,42,86,0.84) 48%, rgba(16,42,86,0.58) 100%)',
          }}
        />

        <div className="container-site relative z-10 py-14 sm:py-18 lg:py-22">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Copy */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: 'easeOut' }}
              className="lg:col-span-7"
            >
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">
                {SITE_CONFIG.brandName} · {SITE_CONFIG.tagline}
              </p>

              <h1 className="mt-3.5 font-display text-3xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-4xl lg:text-[50px]">
                Build Your Future With Quality Education
              </h1>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-blue-100/95 sm:text-lg">
                Develop practical skills, gain confidence and prepare for your career with IndianInstitue.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Button variant="accent" size="lg" asChild>
                  <Link to="/courses">
                    Explore Our Courses
                    <ArrowRight className="h-4.5 w-4.5" />
                  </Link>
                </Button>
                <Button variant="whatsapp" size="lg" asChild>
                  <a href={getWhatsAppUrl()} target="_blank" rel="noopener noreferrer">
                    <WhatsAppMark className="h-4.5 w-4.5" />
                    Enquire on WhatsApp
                  </a>
                </Button>
              </div>
            </motion.div>

            {/* Right Quick Enquiry Card (inspired by reference site's hero-adjacent demo card) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.12, ease: 'easeOut' }}
              className="lg:col-span-5"
            >
              <div className="rounded-2xl border border-white/20 bg-white p-6 shadow-[var(--shadow-elevated)] sm:p-7">
                <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-secondary">
                    <CalendarCheck className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="font-display text-lg font-bold text-primary">
                      Quick Admission Enquiry
                    </h2>
                    <p className="text-xs text-slate-500">
                      Ask about demo classes, fees &amp; batch timings
                    </p>
                  </div>
                </div>

                <form onSubmit={handleQuickEnquiry} className="mt-4 space-y-3.5">
                  {error && (
                    <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-700">
                      {error}
                    </p>
                  )}

                  <div>
                    <FieldLabel htmlFor="hero-name">Your Name</FieldLabel>
                    <Input
                      id="hero-name"
                      placeholder="Enter full name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                    />
                  </div>

                  <div>
                    <FieldLabel htmlFor="hero-phone">Mobile Number</FieldLabel>
                    <Input
                      id="hero-phone"
                      type="tel"
                      placeholder="10-digit WhatsApp number"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      required
                    />
                  </div>

                  <div className="grid gap-3.5 sm:grid-cols-2">
                    <div>
                      <FieldLabel htmlFor="hero-course">Course</FieldLabel>
                      <select
                        id="hero-course"
                        value={course}
                        onChange={(e) => setCourse(e.target.value)}
                        className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-secondary focus:outline-none focus:ring-2 focus:ring-secondary/20"
                      >
                        {COURSES.map((item) => (
                          <option key={item.id} value={item.title}>
                            {item.shortTitle ?? item.title}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <FieldLabel htmlFor="hero-batch">Batch Slot</FieldLabel>
                      <select
                        id="hero-batch"
                        value={batch}
                        onChange={(e) => setBatch(e.target.value)}
                        className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-secondary focus:outline-none focus:ring-2 focus:ring-secondary/20"
                      >
                        {SITE_CONFIG.batchTimings.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <Button type="submit" variant="primary" size="lg" className="mt-1 w-full">
                    <WhatsAppMark className="h-4.5 w-4.5" />
                    Continue on WhatsApp
                  </Button>
                </form>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Subtle Highlights Strip below Hero */}
      <div className="border-b border-slate-200/80 bg-white">
        <div className="container-site grid divide-y divide-slate-100 sm:grid-cols-2 sm:divide-y-0 sm:gap-y-4 lg:grid-cols-4 lg:divide-x lg:divide-slate-200/80">
          {HERO_PILLARS.map((item) => {
            const Icon = item.icon
            return (
              <div
                key={item.title}
                className="flex items-center gap-3.5 py-5 sm:px-4 lg:justify-center"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-secondary">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-display text-sm font-bold text-primary">
                    {item.title}
                  </p>
                  <p className="text-xs text-slate-500">{item.text}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
