import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'

interface PageBannerProps {
  title: string
  subtitle: string
  crumb: string
}

export function PageBanner({ title, subtitle, crumb }: PageBannerProps) {
  return (
    <section className="navy-section-bg relative overflow-hidden py-14 text-white lg:py-18">
      <div className="container-site relative z-10">
        <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-1.5 text-xs font-medium text-blue-200">
          <Link to="/" className="transition hover:text-accent">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5 opacity-70" />
          <span className="text-white">{crumb}</span>
        </nav>

        <h1 className="max-w-3xl font-display text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-[42px] lg:leading-tight">
          {title}
        </h1>
        <div className="mt-3.5 h-1 w-14 rounded-full bg-accent" />
        <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-blue-100/90 sm:text-base">
          {subtitle}
        </p>
      </div>
    </section>
  )
}
