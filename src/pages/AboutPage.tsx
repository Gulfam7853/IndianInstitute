import {
  Target,
  Eye,
  MonitorCheck,
  Users,
  BookOpenCheck,
  Clock,
  CheckCircle2,
  Award,
} from 'lucide-react'
import { PageBanner } from '@/components/shared/PageBanner'
import { SectionHeading } from '@/components/shared/SectionHeading'
import { AdmissionBanner } from '@/components/shared/AdmissionBanner'
import { useAdmissionModal } from '@/components/layout/SiteLayout'
import { SITE_CONFIG } from '@/lib/siteConfig'

const METHODOLOGY = [
  {
    icon: BookOpenCheck,
    title: 'Clear Concept Teaching',
    description:
      'Sessions begin with easy-to-understand explanations so students from any academic background feel comfortable right away.',
  },
  {
    icon: MonitorCheck,
    title: 'Daily Practical Labs',
    description:
      'Dedicated hands-on practice turns theory into confident keyboard, software, coding, and accounting skills.',
  },
  {
    icon: Users,
    title: 'Interactive Guidance',
    description:
      'Supportive batch sizes encourage active questions, peer collaboration, and personalized feedback from instructors.',
  },
  {
    icon: Award,
    title: 'Progress Assessments',
    description:
      'Routine class exercises, timed typing practice, and revision reviews keep students steadily prepared for exams and jobs.',
  },
]

const ENVIRONMENT_POINTS = [
  'Clean, well-lit classrooms and organized computer workstations',
  'Beginner-friendly atmosphere built around steady confidence',
  'Flexible morning, afternoon, and evening batch options',
  'Balanced focus on digital tools, communication, and discipline',
  'Accessible WhatsApp support for quick admission & schedule queries',
  'Encouraging peer environment for collaborative learning',
]

export function AboutPage() {
  const { openAdmission } = useAdmissionModal()

  return (
    <>
      <PageBanner
        crumb="About Us"
        title={`About ${SITE_CONFIG.brandName}`}
        subtitle="Committed to accessible, practical computer education and skill development that empowers students for modern careers."
      />

      {/* Introduction */}
      <section className="bg-white py-16 lg:py-22">
        <div className="container-site grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-slate-200 shadow-[var(--shadow-elevated)]">
              <img
                src="/images/about-classroom.jpg"
                alt="Students learning with faculty at IndianInstitue"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6">
            <SectionHeading
              align="left"
              eyebrow="Who We Are"
              title="Learn Today, Lead Tomorrow."
              subtitle={`${SITE_CONFIG.brandName} is built around a simple academic promise: help learners develop practical, confidence-building skills in a disciplined and welcoming environment.`}
            />
            <p className="mt-4 text-[15px] leading-relaxed text-slate-600">
              Whether a student is touching a computer for the first time, strengthening office productivity for government exams, learning accounting workflows, or exploring programming and spoken English, our teaching emphasizes clarity, regular practice, and real-world usability.
            </p>
            <p className="mt-3 text-[15px] leading-relaxed text-slate-600">
              We aim to bridge classroom fundamentals with the everyday tools employers, colleges, and modern businesses expect.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-background py-16 lg:py-20">
        <div className="container-site grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-200/80 bg-white p-8 shadow-[var(--shadow-card)]">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-accent">
              <Target className="h-6 w-6" />
            </div>
            <h2 className="mt-5 font-display text-2xl font-extrabold text-primary">
              Our Mission
            </h2>
            <div className="mt-2.5 h-1 w-10 rounded-full bg-accent" />
            <p className="mt-4 text-[15px] leading-relaxed text-slate-600">
              To deliver structured, practical computer and career-skill education through approachable teaching, consistent lab practice, and supportive mentorship that enables every student to move forward with confidence.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200/80 bg-white p-8 shadow-[var(--shadow-card)]">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-secondary text-white">
              <Eye className="h-6 w-6" />
            </div>
            <h2 className="mt-5 font-display text-2xl font-extrabold text-primary">
              Our Vision
            </h2>
            <div className="mt-2.5 h-1 w-10 rounded-full bg-accent" />
            <p className="mt-4 text-[15px] leading-relaxed text-slate-600">
              To foster a trusted, student-centered learning community where quality digital literacy and professional readiness help young learners unlock academic success and sustainable career opportunities.
            </p>
          </div>
        </div>
      </section>

      {/* Teaching Methodology */}
      <section className="bg-white py-16 lg:py-22">
        <div className="container-site">
          <SectionHeading
            eyebrow="How We Teach"
            title="Our Teaching Methodology"
            subtitle="Designed to keep learners actively engaged from fundamentals to independent practical work."
          />

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {METHODOLOGY.map((item) => {
              const Icon = item.icon
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-slate-200/80 bg-[#F5F7FB] p-6 transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-[var(--shadow-card-hover)]"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary text-accent">
                    <Icon className="h-5.5 w-5.5" />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-primary">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Learning Environment */}
      <section className="bg-background py-16 lg:py-22">
        <div className="container-site grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-6 lg:order-2">
            <div className="grid grid-cols-2 gap-4">
              <img
                src="/images/gallery-computer-lab.jpg"
                alt="Organized computer lab workstations"
                loading="lazy"
                className="aspect-[4/3] w-full rounded-2xl border border-slate-200 object-cover shadow-sm"
              />
              <img
                src="/images/gallery-students-group.jpg"
                alt="Students collaborating on campus"
                loading="lazy"
                className="aspect-[4/3] w-full rounded-2xl border border-slate-200 object-cover shadow-sm"
              />
              <img
                src="/images/gallery-typing-practice.jpg"
                alt="Students practicing typing in lab"
                loading="lazy"
                className="col-span-2 aspect-[16/9] w-full rounded-2xl border border-slate-200 object-cover shadow-sm"
              />
            </div>
          </div>

          <div className="lg:col-span-6 lg:order-1">
            <SectionHeading
              align="left"
              eyebrow="Campus Atmosphere"
              title="Why Choose IndianInstitue"
              subtitle="A calm, focused, and encouraging learning space where students build habits that last."
            />

            <ul className="mt-6 space-y-3">
              {ENVIRONMENT_POINTS.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-3 rounded-xl border border-slate-200/70 bg-white px-4 py-3 text-sm font-medium text-primary"
                >
                  <CheckCircle2 className="mt-0.5 h-4.5 w-4.5 shrink-0 text-secondary" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex items-center gap-2 text-xs font-semibold text-slate-500">
              <Clock className="h-4 w-4 text-accent" />
              <span>Office Hours: {SITE_CONFIG.officeHours}</span>
            </div>
          </div>
        </div>
      </section>

      <AdmissionBanner onApplyClick={() => openAdmission()} />
    </>
  )
}
