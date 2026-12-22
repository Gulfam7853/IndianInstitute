import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const buttonStyles = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        primary:
          'bg-primary text-white shadow-sm hover:bg-[#163870] active:scale-[0.99]',
        secondary:
          'bg-secondary text-white shadow-sm hover:bg-blue-700 active:scale-[0.99]',
        accent:
          'bg-accent text-primary shadow-sm hover:bg-amber-400 active:scale-[0.99]',
        whatsapp:
          'bg-[#16a34a] text-white shadow-sm hover:bg-[#15803d] active:scale-[0.99]',
        outline:
          'border border-slate-300 bg-white text-primary hover:border-primary hover:bg-slate-50',
        outlineLight:
          'border border-white/40 bg-white/10 text-white backdrop-blur-sm hover:bg-white/20 hover:border-white/70',
        ghost: 'text-slate-700 hover:bg-slate-100 hover:text-primary',
      },
      size: {
        sm: 'h-9 px-3.5 text-xs',
        md: 'h-10.5 px-5 text-sm',
        lg: 'h-12 px-6 text-[15px]',
        icon: 'h-10 w-10 p-0',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonStyles> {
  asChild?: boolean
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button'
    return (
      <Comp
        ref={ref}
        className={cn(buttonStyles({ variant, size }), className)}
        {...props}
      />
    )
  }
)
Button.displayName = 'Button'
