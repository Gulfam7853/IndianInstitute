import { cn } from '@/lib/utils'

interface SectionHeadingProps {
  eyebrow?: string
  title: string
  subtitle?: string
  align?: 'left' | 'center'
  tone?: 'dark' | 'light'
  className?: string
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  tone = 'dark',
  className,
}: SectionHeadingProps) {
  const centered = align === 'center'
  const isLight = tone === 'light'

  return (
    <div
      className={cn(
        centered ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl text-left',
        className
      )}
    >
      {eyebrow && (
        <p
          className={cn(
            'mb-2.5 text-xs font-bold uppercase tracking-[0.18em]',
            isLight ? 'text-accent' : 'text-secondary'
          )}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={cn(
          'font-display text-2xl font-extrabold tracking-tight sm:text-3xl lg:text-[36px] lg:leading-[1.16]',
          isLight ? 'text-white' : 'text-primary'
        )}
      >
        {title}
      </h2>
      <div
        className={cn(
          'mt-3.5 h-1 w-14 rounded-full bg-accent',
          centered && 'mx-auto'
        )}
      />
      {subtitle && (
        <p
          className={cn(
            'mt-4 text-[15px] leading-relaxed sm:text-base',
            isLight ? 'text-blue-100/90' : 'text-slate-600'
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  )
}
