import { BookOpen, UserRound } from 'lucide-react'
import { type FacultyMember } from '@/data/faculty'
import { Badge } from '@/components/ui/badge'

interface FacultyCardProps {
  member: FacultyMember
}

export function FacultyCard({ member }: FacultyCardProps) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[var(--shadow-card)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-card-hover)]">
      <div className="relative aspect-[4/4.3] w-full overflow-hidden bg-gradient-to-br from-slate-100 via-blue-50/70 to-slate-200">
        {member.photo ? (
          <img
            src={member.photo}
            alt={member.name}
            loading="lazy"
            className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
            <div className="flex h-24 w-24 items-center justify-center rounded-full bg-primary text-2xl font-extrabold text-white shadow-md ring-4 ring-white">
              {member.initials}
            </div>
            <div className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold text-slate-600 shadow-sm">
              <UserRound className="h-3.5 w-3.5 text-secondary" />
              Photo Slot Ready
            </div>
          </div>
        )}
        {member.isPlaceholder && (
          <div className="absolute right-3 top-3">
            <Badge tone="amber" className="bg-amber-50/95 shadow-sm">
              Editable Slot
            </Badge>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-lg font-bold text-primary">{member.name}</h3>
        <p className="mt-0.5 text-xs font-semibold uppercase tracking-wide text-secondary">
          {member.designation}
        </p>

        <div className="mt-3 inline-flex items-start gap-2 rounded-lg bg-[#F5F7FB] px-3 py-2 text-xs font-medium text-primary">
          <BookOpen className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" />
          <span>{member.expertise}</span>
        </div>

        <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">
          {member.bio}
        </p>
      </div>
    </article>
  )
}
