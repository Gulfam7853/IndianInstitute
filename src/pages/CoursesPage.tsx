import * as React from 'react'
import { useSearchParams } from 'react-router-dom'
import { Search, Info, X } from 'lucide-react'
import { PageBanner } from '@/components/shared/PageBanner'
import { CourseCard } from '@/components/shared/CourseCard'
import { CourseDetailModal } from '@/components/shared/CourseDetailModal'
import { AdmissionBanner } from '@/components/shared/AdmissionBanner'
import { useAdmissionModal } from '@/components/layout/SiteLayout'
import {
  COURSES,
  COURSE_CATEGORIES,
  type CourseCategory,
  type CourseItem,
} from '@/data/courses'
import { SITE_CONFIG } from '@/lib/siteConfig'

export function CoursesPage() {
  const { openAdmission } = useAdmissionModal()
  const [searchParams, setSearchParams] = useSearchParams()
  const param = searchParams.get('category')
  const activeCategory: 'All' | CourseCategory = COURSE_CATEGORIES.includes(
    param as 'All' | CourseCategory
  )
    ? (param as 'All' | CourseCategory)
    : 'All'

  const [query, setQuery] = React.useState('')
  const [selectedCourse, setSelectedCourse] = React.useState<CourseItem | null>(null)

  const handleCategoryClick = (category: 'All' | CourseCategory) => {
    if (category === 'All') {
      searchParams.delete('category')
      setSearchParams(searchParams, { replace: true })
    } else {
      setSearchParams({ category }, { replace: true })
    }
  }

  const filtered = React.useMemo(() => {
    const normalized = query.trim().toLowerCase()
    return COURSES.filter((course) => {
      const matchCat =
        activeCategory === 'All' || course.category === activeCategory
      const matchQuery =
        !normalized ||
        course.title.toLowerCase().includes(normalized) ||
        course.category.toLowerCase().includes(normalized) ||
        course.shortDescription.toLowerCase().includes(normalized) ||
        course.syllabus.some((s) => s.toLowerCase().includes(normalized))
      return matchCat && matchQuery
    })
  }, [activeCategory, query])

  return (
    <>
      <PageBanner
        crumb="Courses"
        title="Explore Our Courses & Skill Tracks"
        subtitle="Practical programs covering computer fundamentals, programming, computerized accounting, typing, communication, and digital marketing."
      />

      <section className="bg-background py-14 lg:py-18">
        <div className="container-site">
          {/* Disclaimer Banner */}
          <div className="mb-8 flex items-start gap-3 rounded-xl border border-amber-200/80 bg-amber-50/80 p-4 text-sm text-amber-900">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
            <p>
              <strong>Course Catalog Note:</strong> The programs below represent a suggested course lineup prepared for review. Please contact {SITE_CONFIG.brandName} on WhatsApp to confirm currently active courses, fees, and batch dates.
            </p>
          </div>

          {/* Search & Category Filter Bar */}
          <div className="flex flex-col gap-5 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[var(--shadow-card)] lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap items-center gap-2">
              {COURSE_CATEGORIES.map((category) => {
                const active = activeCategory === category
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => handleCategoryClick(category)}
                    className={`rounded-full px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                      active
                        ? 'bg-primary text-white shadow-sm'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200 hover:text-primary'
                    }`}
                  >
                    {category}
                  </button>
                )
              })}
            </div>

            <div className="relative w-full lg:max-w-xs">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search courses or topics..."
                aria-label="Search courses"
                className="h-10.5 w-full rounded-lg border border-slate-300 bg-[#F5F7FB] pl-10 pr-9 text-sm text-slate-900 placeholder:text-slate-400 focus:border-secondary focus:bg-white focus:outline-none focus:ring-2 focus:ring-secondary/20"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-slate-400 hover:text-primary"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>

          <p className="mt-6 text-sm font-medium text-slate-500">
            Showing <span className="font-bold text-primary">{filtered.length}</span>{' '}
            {filtered.length === 1 ? 'course' : 'courses'}
            {activeCategory !== 'All' && ` in ${activeCategory}`}
          </p>

          {filtered.length > 0 ? (
            <div className="mt-5 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((course) => (
                <CourseCard
                  key={course.id}
                  course={course}
                  onViewDetails={(item) => setSelectedCourse(item)}
                />
              ))}
            </div>
          ) : (
            <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
              <p className="font-display text-lg font-bold text-primary">
                No courses matched your search
              </p>
              <p className="mt-1 text-sm text-slate-500">
                Try clearing the search query or selecting a different category.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('')
                  handleCategoryClick('All')
                }}
                className="mt-4 text-sm font-semibold text-secondary hover:underline"
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>
      </section>

      <AdmissionBanner onApplyClick={() => openAdmission()} />

      <CourseDetailModal
        course={selectedCourse}
        open={selectedCourse !== null}
        onOpenChange={(open) => {
          if (!open) setSelectedCourse(null)
        }}
        onApplyClick={(courseTitle) => openAdmission(courseTitle)}
      />
    </>
  )
}
