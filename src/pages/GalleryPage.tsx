import * as React from 'react'
import { ImageIcon } from 'lucide-react'
import { PageBanner } from '@/components/shared/PageBanner'
import { GalleryGrid } from '@/components/shared/GalleryGrid'
import { AdmissionBanner } from '@/components/shared/AdmissionBanner'
import { useAdmissionModal } from '@/components/layout/SiteLayout'
import {
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  type GalleryCategory,
} from '@/data/gallery'

export function GalleryPage() {
  const { openAdmission } = useAdmissionModal()
  const [activeCategory, setActiveCategory] = React.useState<GalleryCategory>('All')

  const filteredItems = React.useMemo(() => {
    if (activeCategory === 'All') return GALLERY_ITEMS
    return GALLERY_ITEMS.filter((item) => item.category === activeCategory)
  }, [activeCategory])

  return (
    <>
      <PageBanner
        crumb="Gallery"
        title="Campus & Learning Gallery"
        subtitle="Explore classrooms, computer labs, student activities, and events. Select any photograph to view it full-screen."
      />

      <section className="bg-background py-14 lg:py-18">
        <div className="container-site">
          <div className="mb-8 flex items-start gap-3 rounded-xl border border-blue-200/80 bg-blue-50/70 p-4 text-sm text-primary">
            <ImageIcon className="mt-0.5 h-5 w-5 shrink-0 text-secondary" />
            <p>
              Representative educational photographs are displayed here for layout preview and can be replaced with authentic, authorized images from IndianInstitue classrooms, labs, and campus events.
            </p>
          </div>

          <div className="mb-8 flex flex-wrap items-center gap-2">
            {GALLERY_CATEGORIES.map((category) => {
              const active = activeCategory === category
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-full px-4.5 py-2 text-xs font-semibold transition-all sm:text-sm ${
                    active
                      ? 'bg-primary text-white shadow-sm'
                      : 'border border-slate-200 bg-white text-slate-700 hover:border-secondary hover:text-secondary'
                  }`}
                >
                  {category}
                </button>
              )
            })}
          </div>

          <GalleryGrid items={filteredItems} columns={3} />
        </div>
      </section>

      <AdmissionBanner onApplyClick={() => openAdmission()} />
    </>
  )
}
