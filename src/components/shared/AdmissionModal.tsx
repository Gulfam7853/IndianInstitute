import * as React from 'react'
import { CheckCircle2, Send } from 'lucide-react'
import { Modal, ModalBox } from '@/components/ui/modal'
import { Button } from '@/components/ui/button'
import { FieldLabel, Input, Textarea } from '@/components/ui/fields'
import { COURSES } from '@/data/courses'
import { getWhatsAppUrl, SITE_CONFIG } from '@/lib/siteConfig'
import { WhatsAppMark } from '@/components/shared/WhatsAppButton'

interface AdmissionModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  defaultCourse?: string
}

export function AdmissionModal({
  open,
  onOpenChange,
  defaultCourse = '',
}: AdmissionModalProps) {
  const [fullName, setFullName] = React.useState('')
  const [phone, setPhone] = React.useState('')
  const [course, setCourse] = React.useState(defaultCourse)
  const [batch, setBatch] = React.useState<string>(SITE_CONFIG.batchTimings[0])
  const [note, setNote] = React.useState('')
  const [error, setError] = React.useState('')
  const [submitted, setSubmitted] = React.useState(false)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const cleanPhone = phone.replace(/\D/g, '')
    if (fullName.trim().length < 2) {
      setError('Please enter your full name.')
      return
    }
    if (cleanPhone.length < 10) {
      setError('Please enter a valid 10-digit mobile number.')
      return
    }
    setError('')
    const selectedCourse = course || 'General Course Enquiry'
    const text = [
      `Hello ${SITE_CONFIG.brandName}, I would like to apply for admission.`,
      `Name: ${fullName.trim()}`,
      `Phone: ${cleanPhone}`,
      `Course: ${selectedCourse}`,
      `Preferred Batch: ${batch}`,
      note.trim() ? `Message: ${note.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n')

    setSubmitted(true)
    window.open(getWhatsAppUrl(text), '_blank', 'noopener,noreferrer')
  }

  return (
    <Modal open={open} onOpenChange={onOpenChange}>
      <ModalBox title="Admission Enquiry Form" className="max-w-lg p-0 overflow-hidden">
        <div className="navy-section-bg px-6 py-5 text-white">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-accent">
            Admission Enquiry
          </p>
          <h3 className="mt-1 font-display text-xl font-bold">
            Apply at {SITE_CONFIG.brandName}
          </h3>
          <p className="mt-1 text-xs text-blue-100/90">
            Share your preferred course and batch time to continue directly on WhatsApp.
          </p>
        </div>

        <div className="p-6">
          {submitted ? (
            <div className="py-4 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                <CheckCircle2 className="h-7 w-7" />
              </div>
              <h4 className="mt-3 font-display text-lg font-bold text-primary">
                Ready to Send on WhatsApp
              </h4>
              <p className="mt-1.5 text-sm text-slate-600">
                We opened WhatsApp with your admission details pre-filled for{' '}
                <span className="font-semibold text-primary">
                  {SITE_CONFIG.phoneDisplay}
                </span>
                .
              </p>
              <div className="mt-5 flex flex-col gap-2 sm:flex-row sm:justify-center">
                <Button
                  variant="whatsapp"
                  asChild
                >
                  <a href={getWhatsAppUrl()} target="_blank" rel="noopener noreferrer">
                    <WhatsAppMark className="h-4 w-4" />
                    Open WhatsApp Again
                  </a>
                </Button>
                <Button variant="outline" onClick={() => onOpenChange(false)}>
                  Close
                </Button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700">
                  {error}
                </div>
              )}

              <div>
                <FieldLabel htmlFor="modal-name">Full Name *</FieldLabel>
                <Input
                  id="modal-name"
                  placeholder="Enter your full name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  required
                />
              </div>

              <div>
                <FieldLabel htmlFor="modal-phone">Mobile Number *</FieldLabel>
                <Input
                  id="modal-phone"
                  type="tel"
                  placeholder="e.g. 9876543210"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <FieldLabel htmlFor="modal-course">Course Interest</FieldLabel>
                  <select
                    id="modal-course"
                    value={course}
                    onChange={(e) => setCourse(e.target.value)}
                    className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-secondary focus:outline-none focus:ring-2 focus:ring-secondary/20"
                  >
                    <option value="">Select a course</option>
                    {COURSES.map((c) => (
                      <option key={c.id} value={c.title}>
                        {c.shortTitle ?? c.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <FieldLabel htmlFor="modal-batch">Preferred Batch</FieldLabel>
                  <select
                    id="modal-batch"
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

              <div>
                <FieldLabel htmlFor="modal-note">Questions (Optional)</FieldLabel>
                <Textarea
                  id="modal-note"
                  rows={2}
                  className="min-h-[80px]"
                  placeholder="Ask about batch start dates, fee structure, or demo classes..."
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                />
              </div>

              <Button type="submit" variant="whatsapp" size="lg" className="w-full">
                <Send className="h-4 w-4" />
                Submit Enquiry via WhatsApp
              </Button>
            </form>
          )}
        </div>
      </ModalBox>
    </Modal>
  )
}
