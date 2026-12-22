import * as React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  CheckCircle2,
  Compass,
  Laptop,
  Award,
  BookOpenCheck,
  MessageSquare,
  Phone,
  MapPin,
  Clock,
  Star,
  Quote,
} from 'lucide-react'
import { InstagramMark, YouTubeMark } from '@/components/shared/SocialIcons'
import { HeroSection } from '@/components/home/HeroSection'
import { SectionHeading } from '@/components/shared/SectionHeading'
import { CourseCard } from '@/components/shared/CourseCard'
import { CourseDetailModal } from '@/components/shared/CourseDetailModal'
import { FacultyCard } from '@/components/shared/FacultyCard'
import { GalleryGrid } from '@/components/shared/GalleryGrid'
import { YouTubeSection } from '@/components/shared/YouTubeSection'
import { AdmissionBanner } from '@/components/shared/AdmissionBanner'
import { WhatsAppMark } from '@/components/shared/WhatsAppButton'
import { Button } from '@/components/ui/button'
import { useAdmissionModal } from '@/components/layout/SiteLayout'
import { COURSES, COURSE_CATEGORIES, type CourseCategory, type CourseItem } from '@/data/courses'
import { FACULTY_MEMBERS } from '@/data/faculty'
import { GALLERY_ITEMS } from '@/data/gallery'
import { TESTIMONIALS } from '@/data/testimonials'
import { getWhatsAppUrl, SITE_CONFIG } from '@/lib/siteConfig'

const WHY_CHOOSE_ITEMS = [
  {
    icon: Laptop,
    title: 'Practical-First Learning',
    description:
      'Every concept introduced in class is reinforced with hands-on computer lab practice so skills feel natural and job-ready.',
  },
  {
    icon: Compass,
    title: 'Structured Course Roadmaps',
    description:
      'Clear module sequences take learners step by step from foundational literacy to advanced office, coding, and accounting skills.',
  },
  {
    icon: BookOpenCheck,
    title: 'Dedicated Doubt Support',
    description:
      'Friendly classroom guidance ensures beginners never feel rushed and can ask questions comfortably during practice.',
  },
  {
    icon: Award,
    title: 'Career & Exam Readiness',
    description:
      'Focused exercises, typing drills, revision assessments, and communication sessions help build lasting confidence.',
  },
]

const LEARNING_STEPS = [
  {
    step: '01',
    title: 'Concept Foundation',
    description:
      'Clear, easy-to-follow classroom explanations built for learners starting from scratch or strengthening basics.',
  },
  {
    step: '02',
    title: 'Hands-On Lab Practice',
    description:
      'Guided computer lab sessions where students apply software tools, formulas, code, and accounting workflows directly.',
  },
  {
    step: '03',
    title: 'Regular Assessments',
    description:
      'Periodic practice tasks, typing drills, and revision tests that track progress and identify areas to strengthen.',
  },
  {
    step: '04',
    title: 'Confidence & Guidance',
    description:
      'Communication tips, practical project tasks, and academic support to prepare students for their next milestone.',
  },
]

const fadeUp = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.45, ease: 'easeOut' as const },
}

export function HomePage() {
  const { openAdmission } = useAdmissionModal()
  const [activeCategory, setActiveCategory] = React.useState<'All' | CourseCategory>('All')
  const [selectedCourse, setSelectedCourse] = React.useState<CourseItem | null>(null)

  const displayedCourses = React.useMemo(() => {
    const base =
      activeCategory === 'All'
        ? COURSES.filter((c) => c.popular)
        : COURSES.filter((c) => c.category === activeCategory)
    return base.slice(0, 6)
  }, [activeCategory])

  return (
    <>
      {/* 1. Hero Banner + Quick Enquiry Card + Highlights Strip */}
      <HeroSection />

      {/* 2. About IndianInstitue */}
      <section className="bg-white py-16 lg:py-22">
        <div className="container-site">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <motion.div {...fadeUp} className="lg:col-span-6">
              <div className="relative">
                <div className="overflow-hidden rounded-2xl border border-slate-200 shadow-[var(--shadow-elevated)]">
                  <img
                    src="/images/about-classroom.jpg"
                    alt="Interactive teaching classroom at IndianInstitue"
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover"
                  />
                </div>
                <div className="mt-4 flex items-center gap-4 rounded-xl border border-slate-200 bg-[#F5F7FB] p-4 sm:absolute sm:-bottom-6 sm:right-6 sm:mt-0 sm:max-w-xs sm:bg-white sm:shadow-lg">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary text-accent font-display text-sm font-extrabold">
                    II
                  </div>
                  <div>
                    <p className="font-display text-sm font-bold text-primary">
                      Student-First Environment
                    </p>
                    <p className="text-xs text-slate-600">
                      Guided labs, clear explanations, steady progress
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div {...fadeUp} className="lg:col-span-6">
              <SectionHeading
                align="left"
                eyebrow="About IndianInstitue"
                title="Practical Education Designed Around Real-World Confidence"
                subtitle="IndianInstitue focuses on building strong digital literacy, practical software skills, and workplace readiness for students, beginners, and aspiring professionals."
              />

              <p className="mt-4 text-[15px] leading-relaxed text-slate-600">
                Inspired by a structured, hands-on academic approach, our classrooms combine clear conceptual teaching with dedicated lab practice—so every learner moves forward with genuine understanding rather than rote memorization.
              </p>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {[
                  'Beginner-friendly step-by-step guidance',
                  'Hands-on practical lab exercises',
                  'Morning to evening batch flexibility',
                  'Supportive communication & skill training',
                ].map((point) => (
                  <div
                    key={point}
                    className="flex items-start gap-2.5 rounded-xl bg-[#F5F7FB] px-3.5 py-2.5 text-sm font-medium text-primary"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-secondary" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Button variant="primary" size="lg" asChild>
                  <Link to="/about">
                    Learn More About Us
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button variant="outline" size="lg" asChild>
                  <Link to="/contact">Visit &amp; Contact</Link>
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. Popular Courses */}
      <section className="bg-background py-16 lg:py-22">
        <div className="container-site">
          <SectionHeading
            eyebrow="Our Programs"
            title="Popular Courses & Skill Tracks"
            subtitle="Explore practical computer, programming, accounting, and professional skill courses crafted for students and career starters."
          />

          {/* Category Filter Pills */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
            {COURSE_CATEGORIES.map((category) => {
              const isActive = activeCategory === category
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                    isActive
                      ? 'bg-primary text-white shadow-sm'
                      : 'border border-slate-200 bg-white text-slate-700 hover:border-secondary hover:text-secondary'
                  }`}
                >
                  {category}
                </button>
              )
            })}
          </div>

          <div className="mt-9 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {displayedCourses.map((course) => (
              <CourseCard
                key={course.id}
                course={course}
                onViewDetails={(item) => setSelectedCourse(item)}
              />
            ))}
          </div>

          <div className="mt-8 flex flex-col items-center gap-4 text-center">
            <p className="max-w-xl text-xs text-slate-500">
              Note: This catalog reflects suggested course offerings maintained in frontend data. Please contact {SITE_CONFIG.brandName} to confirm currently active courses and batch schedules.
            </p>
            <Button variant="primary" size="lg" asChild>
              <Link to="/courses">
                View All Courses ({COURSES.length})
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* 4. Why Choose Us */}
      <section className="navy-section-bg py-16 text-white lg:py-22">
        <div className="container-site">
          <SectionHeading
            tone="light"
            eyebrow="Why Choose Us"
            title="A Focused Environment Built for Student Growth"
            subtitle="Everything at IndianInstitue is structured to help learners build real capability with steady practice and approachable mentorship."
          />

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_CHOOSE_ITEMS.map((item) => {
              const Icon = item.icon
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-white/15 bg-white/8 p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-accent/60 hover:bg-white/12"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent text-primary shadow-sm">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 font-display text-lg font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-blue-100/85">
                    {item.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* 5. Our Learning Approach */}
      <section className="bg-white py-16 lg:py-22">
        <div className="container-site">
          <SectionHeading
            eyebrow="Learning Approach"
            title="How Students Learn at IndianInstitue"
            subtitle="A clear four-step academic workflow that turns classroom lessons into everyday practical skill."
          />

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {LEARNING_STEPS.map((item) => (
              <div
                key={item.step}
                className="relative flex flex-col rounded-2xl border border-slate-200/80 bg-[#F5F7FB] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-secondary/40 hover:bg-white hover:shadow-[var(--shadow-card-hover)]"
              >
                <span className="font-display text-3xl font-extrabold text-secondary/25">
                  {item.step}
                </span>
                <div className="mt-2 h-1 w-10 rounded-full bg-accent" />
                <h3 className="mt-4 font-display text-lg font-bold text-primary">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Faculty Section */}
      <section className="bg-background py-16 lg:py-22">
        <div className="container-site">
          <div className="flex flex-col items-start justify-between gap-5 md:flex-row md:items-end">
            <SectionHeading
              align="left"
              eyebrow="Our Mentors"
              title="Meet the Faculty"
              subtitle="Editable profile slots ready to showcase IndianInstitue's instructors, qualifications, and subject expertise."
            />
            <Button variant="outline" size="md" asChild className="shrink-0">
              <Link to="/faculty">
                View Faculty Page
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {FACULTY_MEMBERS.map((member) => (
              <FacultyCard key={member.id} member={member} />
            ))}
          </div>
        </div>
      </section>

      {/* 7. Photo Gallery Preview */}
      <section className="border-y border-slate-200/70 bg-white py-16 lg:py-22">
        <div className="container-site">
          <div className="flex flex-col items-start justify-between gap-5 md:flex-row md:items-end">
            <SectionHeading
              align="left"
              eyebrow="Campus Glimpses"
              title="Photo Gallery"
              subtitle="Representative views of classrooms, practical labs, student activities, and seminar sessions. Click any photo to view in lightbox."
            />
            <Button variant="outline" size="md" asChild className="shrink-0">
              <Link to="/gallery">
                Explore Full Gallery
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>

          <div className="mt-10">
            <GalleryGrid items={GALLERY_ITEMS.slice(0, 6)} columns={3} />
          </div>
        </div>
      </section>

      {/* 8. YouTube Video Section */}
      <YouTubeSection />

      {/* 9. Student Testimonials */}
      <section className="bg-background py-16 lg:py-22">
        <div className="container-site">
          <SectionHeading
            eyebrow="Student Feedback"
            title="What Learners Say"
            subtitle="Sample testimonial layout demonstrating how verified student feedback can be highlighted on the homepage."
          />

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((item) => (
              <article
                key={item.id}
                className="flex h-full flex-col rounded-2xl border border-slate-200/80 bg-white p-6 shadow-[var(--shadow-card)]"
              >
                <div className="flex items-center justify-between">
                  <div className="flex gap-1 text-accent">
                    {Array.from({ length: item.rating }).map((_, idx) => (
                      <Star key={idx} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <Quote className="h-6 w-6 text-blue-100" />
                </div>

                <p className="mt-4 flex-1 text-sm leading-relaxed text-slate-600">
                  “{item.quote}”
                </p>

                <div className="mt-6 flex items-center gap-3 border-t border-slate-100 pt-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-white">
                    {item.initials}
                  </div>
                  <div>
                    <h3 className="font-display text-sm font-bold text-primary">
                      {item.studentName}
                    </h3>
                    <p className="text-xs text-slate-500">{item.courseLabel}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <p className="mt-6 text-center text-xs text-slate-500">
            Sample review placeholders — ready to be replaced with verified student testimonials from IndianInstitue.
          </p>
        </div>
      </section>

      {/* 10. Admission Enquiry CTA */}
      <AdmissionBanner onApplyClick={() => openAdmission()} />

      {/* 11. Contact Information Strip */}
      <section className="bg-white py-16">
        <div className="container-site">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-2xl border border-slate-200/80 bg-[#F5F7FB] p-5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-accent">
                <Phone className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-display text-sm font-bold uppercase tracking-wide text-slate-500">
                Phone &amp; Admissions
              </h3>
              <a
                href={`tel:+91${SITE_CONFIG.phoneRaw}`}
                className="mt-1 block font-display text-lg font-extrabold text-primary hover:text-secondary"
              >
                {SITE_CONFIG.phoneDisplay}
              </a>
            </div>

            <div className="rounded-2xl border border-slate-200/80 bg-[#F5F7FB] p-5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#16a34a] text-white">
                <MessageSquare className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-display text-sm font-bold uppercase tracking-wide text-slate-500">
                WhatsApp Support
              </h3>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-flex items-center gap-1.5 font-display text-base font-bold text-[#15803d] hover:underline"
              >
                <WhatsAppMark className="h-4 w-4" />
                Start a Chat
              </a>
            </div>

            <div className="rounded-2xl border border-slate-200/80 bg-[#F5F7FB] p-5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-secondary text-white">
                <Clock className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-display text-sm font-bold uppercase tracking-wide text-slate-500">
                Working Hours
              </h3>
              <p className="mt-1 text-sm font-semibold text-primary">
                {SITE_CONFIG.officeHours}
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200/80 bg-[#F5F7FB] p-5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent text-primary">
                <MapPin className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-display text-sm font-bold uppercase tracking-wide text-slate-500">
                Connect Online
              </h3>
              <div className="mt-2 flex items-center gap-3">
                <a
                  href={SITE_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:text-secondary"
                >
                  <InstagramMark className="h-4 w-4" />
                  Instagram
                </a>
                <a
                  href={SITE_CONFIG.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:text-red-600"
                >
                  <YouTubeMark className="h-4 w-4" />
                  YouTube
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Course Details Modal */}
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
