import { Users, BookOpen, HeartHandshake, Info } from 'lucide-react'
import { PageBanner } from '@/components/shared/PageBanner'
import { FacultyCard } from '@/components/shared/FacultyCard'
import { SectionHeading } from '@/components/shared/SectionHeading'
import { AdmissionBanner } from '@/components/shared/AdmissionBanner'
import { useAdmissionModal } from '@/components/layout/SiteLayout'
import { FACULTY_MEMBERS } from '@/data/faculty'

const TEACHING_VALUES = [
  {
    icon: BookOpen,
    title: 'Simplified Explanations',
    description:
      'Complex software and coding concepts are broken into approachable, step-by-step lessons suitable for beginners.',
  },
  {
    icon: Users,
    title: 'Patient Lab Supervision',
    description:
      'Instructors stay engaged during practical hours to guide hands-on exercises and answer individual questions.',
  },
  {
    icon: HeartHandshake,
    title: 'Encouraging Mentorship',
    description:
      'Students receive steady motivation and practical advice on building confidence, discipline, and communication skills.',
  },
]

export function FacultyPage() {
  const { openAdmission } = useAdmissionModal()

  return (
    <>
      <PageBanner
        crumb="Faculty"
        title="Our Faculty & Mentors"
        subtitle="Dedicated guidance across computer applications, programming, computerized accounting, and communication skills."
      />

      <section className="bg-background py-14 lg:py-18">
        <div className="container-site">
          <div className="mb-8 flex items-start gap-3 rounded-xl border border-amber-200/80 bg-amber-50/80 p-4 text-sm text-amber-900">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
            <p>
              <strong>Editable Faculty Profiles:</strong> To avoid inventing faculty details, the profiles below serve as clean layout slots ready to be updated with confirmed names, designations, expertise, and authorized photographs.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {FACULTY_MEMBERS.map((member) => (
              <FacultyCard key={member.id} member={member} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-20">
        <div className="container-site">
          <SectionHeading
            eyebrow="Academic Culture"
            title="What Guides Our Teaching Team"
            subtitle="Consistent classroom support focused on steady understanding and practical confidence."
          />

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {TEACHING_VALUES.map((item) => {
              const Icon = item.icon
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-slate-200/80 bg-[#F5F7FB] p-6"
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

      <AdmissionBanner onApplyClick={() => openAdmission()} />
    </>
  )
}
