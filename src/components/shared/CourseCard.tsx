import { Clock, ArrowUpRight, Eye } from 'lucide-react'
import { type CourseItem } from '@/data/courses'
import { getCourseWhatsAppUrl } from '@/lib/siteConfig'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { WhatsAppMark } from '@/components/shared/WhatsAppButton'

const CATEGORY_TONES = {
  'Computer Courses': 'blue',
  Programming: 'navy',
  Accounting: 'amber',
  'Professional Skills': 'green',
} as const

interface CourseCardProps {
  course: CourseItem
  onViewDetails: (course: CourseItem) => void
}

export function CourseCard({ course, onViewDetails }: CourseCardProps) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[var(--shadow-card)] transition-all duration-300 hover:-translate-y-1 hover:border-slate-300 hover:shadow-[var(--shadow-card-hover)]">
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
        <img
          src={course.image}
          alt={course.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/35 via-transparent to-transparent" />
        <div className="absolute left-3.5 top-3.5">
          <Badge tone={CATEGORY_TONES[course.category]} className="bg-white/95 shadow-sm backdrop-blur-sm">
            {course.category}
          </Badge>
        </div>
        <div className="absolute bottom-3 left-3.5 inline-flex items-center gap-1.5 rounded-full bg-primary/90 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
          <Clock className="h-3.5 w-3.5 text-accent" />
          {course.duration}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-lg font-bold leading-snug text-primary transition-colors group-hover:text-secondary">
          {course.title}
        </h3>
        <p className="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-slate-600">
          {course.shortDescription}
        </p>

        <div className="mt-5 grid grid-cols-2 gap-2.5 border-t border-slate-100 pt-4">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => onViewDetails(course)}
            className="w-full"
          >
            <Eye className="h-3.5 w-3.5" />
            View Details
          </Button>
          <Button variant="whatsapp" size="sm" asChild className="w-full">
            <a
              href={getCourseWhatsAppUrl(course.title)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsAppMark className="h-3.5 w-3.5" />
              Enquire Now
              <ArrowUpRight className="hidden h-3 w-3 xl:inline" />
            </a>
          </Button>
        </div>
      </div>
    </article>
  )
}
