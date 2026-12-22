import { GraduationCap } from 'lucide-react'
import { Link } from 'react-router-dom'
import { SITE_CONFIG } from '@/lib/siteConfig'
import { cn } from '@/lib/utils'

interface BrandLogoProps {
  variant?: 'dark' | 'light'
  showTagline?: boolean
  className?: string
  onClick?: () => void
}

export function BrandLogo({
  variant = 'dark',
  showTagline = false,
  className,
  onClick,
}: BrandLogoProps) {
  const isLight = variant === 'light'

  return (
    <Link
      to="/"
      onClick={onClick}
      className={cn('group inline-flex items-center gap-2.5 select-none', className)}
    >
      <span
        className={cn(
          'relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-transform duration-200 group-hover:scale-105',
          isLight
            ? 'bg-white/15 ring-1 ring-white/25'
            : 'bg-primary shadow-sm ring-1 ring-primary/10'
        )}
      >
        <GraduationCap className="h-5.5 w-5.5 text-accent" strokeWidth={2.2} />
        <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-secondary ring-2 ring-white" />
      </span>

      <span className="flex flex-col leading-none">
        <span
          className={cn(
            'font-display text-[19px] font-extrabold tracking-tight sm:text-[21px]',
            isLight ? 'text-white' : 'text-primary'
          )}
        >
          Indian<span className={isLight ? 'text-accent' : 'text-secondary'}>Institue</span>
        </span>
        {showTagline && (
          <span
            className={cn(
              'mt-1 text-[10px] font-semibold uppercase tracking-[0.14em]',
              isLight ? 'text-blue-100/80' : 'text-slate-500'
            )}
          >
            {SITE_CONFIG.tagline}
          </span>
        )}
      </span>
    </Link>
  )
}
