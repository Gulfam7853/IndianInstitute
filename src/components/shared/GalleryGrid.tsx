import * as React from 'react'
import { ChevronLeft, ChevronRight, Expand } from 'lucide-react'
import { type GalleryItem } from '@/data/gallery'
import { Modal, ModalBox } from '@/components/ui/modal'
import { Badge } from '@/components/ui/badge'

interface GalleryGridProps {
  items: GalleryItem[]
  columns?: 2 | 3
}

export function GalleryGrid({ items, columns = 3 }: GalleryGridProps) {
  const [selectedIndex, setSelectedIndex] = React.useState<number | null>(null)

  const currentItem = selectedIndex !== null ? items[selectedIndex] : null

  const showPrev = React.useCallback(() => {
    setSelectedIndex((prev) => {
      if (prev === null || items.length === 0) return null
      return (prev - 1 + items.length) % items.length
    })
  }, [items.length])

  const showNext = React.useCallback(() => {
    setSelectedIndex((prev) => {
      if (prev === null || items.length === 0) return null
      return (prev + 1) % items.length
    })
  }, [items.length])

  React.useEffect(() => {
    if (selectedIndex === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') showPrev()
      if (e.key === 'ArrowRight') showNext()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [selectedIndex, showPrev, showNext])

  return (
    <>
      <div
        className={
          columns === 2
            ? 'grid gap-5 sm:grid-cols-2'
            : 'grid gap-5 sm:grid-cols-2 lg:grid-cols-3'
        }
      >
        {items.map((item, index) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setSelectedIndex(index)}
            className="group relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-100 text-left shadow-[var(--shadow-card)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-card-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2"
          >
            <img
              src={item.image}
              alt={item.title}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/85 via-primary/20 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-95" />

            <div className="absolute right-3.5 top-3.5 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-primary opacity-0 shadow-sm transition-all duration-200 group-hover:opacity-100">
              <Expand className="h-4 w-4" />
            </div>

            <div className="absolute inset-x-0 bottom-0 p-4 text-white">
              <span className="inline-block rounded-full bg-accent px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-primary">
                {item.category}
              </span>
              <h3 className="mt-2 font-display text-base font-bold leading-snug">
                {item.title}
              </h3>
              <p className="mt-0.5 line-clamp-1 text-xs text-blue-100/90">
                {item.caption}
              </p>
            </div>
          </button>
        ))}
      </div>

      {/* Lightbox Modal */}
      <Modal
        open={selectedIndex !== null}
        onOpenChange={(open) => {
          if (!open) setSelectedIndex(null)
        }}
      >
        <ModalBox
          title={currentItem?.title ?? 'Gallery Image'}
          className="max-w-4xl bg-primary p-0 text-white overflow-hidden border border-white/10"
        >
          {currentItem && (
            <div className="relative">
              <div className="relative flex aspect-[16/10] w-full items-center justify-center bg-[#0b1e3f]">
                <img
                  src={currentItem.image}
                  alt={currentItem.title}
                  className="h-full w-full object-contain"
                />

                {items.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={showPrev}
                      aria-label="Previous image"
                      className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-md transition hover:bg-white hover:text-primary"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={showNext}
                      aria-label="Next image"
                      className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-md transition hover:bg-white hover:text-primary"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}
              </div>

              <div className="flex flex-col gap-2 px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <div className="flex items-center gap-2.5">
                    <Badge tone="dark">{currentItem.category}</Badge>
                    <span className="text-xs text-blue-200/75">
                      {(selectedIndex ?? 0) + 1} / {items.length}
                    </span>
                  </div>
                  <h4 className="mt-1.5 font-display text-lg font-bold">
                    {currentItem.title}
                  </h4>
                  <p className="text-sm text-blue-100/85">{currentItem.caption}</p>
                </div>
              </div>
            </div>
          )}
        </ModalBox>
      </Modal>
    </>
  )
}
