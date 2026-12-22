import { CheckCircle2, Clock, GraduationCap, Monitor, Layers } from 'lucide-react'
import { type CourseItem } from '@/data/courses'
import { getCourseWhatsAppUrl } from '@/lib/siteConfig'
import { Modal, ModalBox } from '@/components/ui/modal'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { WhatsAppMark } from '@/components/shared/WhatsAppButton'

interface CourseDetailModalProps {
  course: CourseItem | null
  open: boolean
  onOpenChange: (open: boolean) => void
  onApplyClick: (courseTitle: string) => void
}

export function CourseDetailModal({
  course,
  open,
  onOpenChange,
  onApplyClick,
}: CourseDetailModalProps) {
  if (!course) return null

  return (
    <Modal open={open} onOpenChange={onOpenChange}>
      <ModalBox
        title={course.title}
        className="max-w-2xl p-0 overflow-hidden flex flex-col max-h-[88vh]"
      >
        <div className="relative h-40 shrink-0 w-full bg-slate-100 sm:h-46">
          <img
            src={course.image}
            alt={course.title}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/35 to-transparent" />
          <div className="absolute bottom-4 left-6 right-12 text-white">
            <Badge tone="dark" className="mb-1.5">
              {course.category}
            </Badge>
            <h3 className="font-display text-xl font-extrabold leading-tight sm:text-2xl">
              {course.title}
            </h3>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-5 sm:p-6">
          <div className="grid grid-cols-3 gap-3 rounded-xl border border-slate-200 bg-[#F5F7FB] p-3 text-center sm:text-left">
            <div className="flex flex-col items-center gap-1 sm:flex-row sm:gap-2">
              <Clock className="h-4 w-4 shrink-0 text-secondary" />
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                  Duration
                </p>
                <p className="text-xs font-bold text-primary sm:text-sm">
                  {course.duration}
                </p>
              </div>
            </div>
            <div className="flex flex-col items-center gap-1 sm:flex-row sm:gap-2">
              <Layers className="h-4 w-4 shrink-0 text-secondary" />
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                  Level
                </p>
                <p className="text-xs font-bold text-primary sm:text-sm">
                  {course.level}
                </p>
              </div>
            </div>
            <div className="flex flex-col items-center gap-1 sm:flex-row sm:gap-2">
              <Monitor className="h-4 w-4 shrink-0 text-secondary" />
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                  Format
                </p>
                <p className="text-xs font-bold text-primary sm:text-sm">
                  {course.mode}
                </p>
              </div>
            </div>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-[15px]">
            {course.description}
          </p>

          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            <div>
              <h4 className="mb-2.5 flex items-center gap-2 font-display text-sm font-bold text-primary">
                <GraduationCap className="h-4 w-4 text-accent" />
                Key Highlights
              </h4>
              <ul className="space-y-1.5">
                {course.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-slate-600">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="mb-2.5 font-display text-sm font-bold text-primary">
                Suggested Topics Covered
              </h4>
              <ul className="space-y-1.5">
                {course.syllabus.map((topic, index) => (
                  <li
                    key={topic}
                    className="flex items-start gap-2 rounded-lg bg-slate-50 px-2.5 py-1.5 text-xs text-slate-700 sm:text-sm"
                  >
                    <span className="mt-0.5 font-display text-[11px] font-bold text-secondary">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span>{topic}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <p className="mt-4 rounded-lg border border-amber-200/80 bg-amber-50/70 px-3.5 py-2 text-xs text-amber-900">
            Suggested course outline — exact modules, fees, and current batch availability are confirmed directly by IndianInstitue.
          </p>
        </div>

        <div className="shrink-0 flex flex-col gap-2.5 border-t border-slate-200 bg-white px-5 py-4 sm:flex-row sm:px-6">
          <Button
            type="button"
            variant="primary"
            size="md"
            className="flex-1"
            onClick={() => {
              const title = course.title
              onOpenChange(false)
              onApplyClick(title)
            }}
          >
            Apply for This Course
          </Button>
          <Button variant="whatsapp" size="md" className="flex-1" asChild>
            <a
              href={getCourseWhatsAppUrl(course.title)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsAppMark className="h-4.5 w-4.5" />
              Enquire on WhatsApp
            </a>
          </Button>
        </div>
      </ModalBox>
    </Modal>
  )
}
