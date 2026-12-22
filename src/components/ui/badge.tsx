import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const badgeStyles = cva(
  'inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold tracking-wide',
  {
    variants: {
      tone: {
        navy: 'bg-primary/10 text-primary',
        blue: 'bg-blue-50 text-blue-700 border border-blue-200/70',
        amber: 'bg-amber-50 text-amber-800 border border-amber-200/80',
        slate: 'bg-slate-100 text-slate-700',
        green: 'bg-emerald-50 text-emerald-700 border border-emerald-200/70',
        dark: 'bg-white/15 text-white border border-white/25 backdrop-blur-sm',
      },
    },
    defaultVariants: {
      tone: 'navy',
    },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeStyles> {}

export function Badge({ className, tone, ...props }: BadgeProps) {
  return <span className={cn(badgeStyles({ tone }), className)} {...props} />
}
