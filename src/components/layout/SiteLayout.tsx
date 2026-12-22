import * as React from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { SiteHeader } from '@/components/layout/SiteHeader'
import { SiteFooter } from '@/components/layout/SiteFooter'
import { VisitUsSection } from '@/components/shared/VisitUsSection'
import { FloatingWhatsApp } from '@/components/shared/WhatsAppButton'
import { AdmissionModal } from '@/components/shared/AdmissionModal'

interface AdmissionContextValue {
  openAdmission: (courseTitle?: string) => void
}

const AdmissionContext = React.createContext<AdmissionContextValue>({
  openAdmission: () => {},
})

export function useAdmissionModal() {
  return React.useContext(AdmissionContext)
}

export function SiteLayout() {
  const [admissionOpen, setAdmissionOpen] = React.useState(false)
  const [defaultCourse, setDefaultCourse] = React.useState('')
  const { pathname } = useLocation()

  React.useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [pathname])

  const openAdmission = React.useCallback((courseTitle = '') => {
    setDefaultCourse(courseTitle)
    setAdmissionOpen(true)
  }, [])

  return (
    <AdmissionContext.Provider value={{ openAdmission }}>
      <div className="flex min-h-screen flex-col bg-background text-slate-900">
        <SiteHeader onApplyClick={() => openAdmission()} />
        <main className="flex-1">
          <Outlet />
        </main>
        <VisitUsSection />
        <SiteFooter />
        <FloatingWhatsApp />
        <AdmissionModal
          key={`${String(admissionOpen)}-${defaultCourse}`}
          open={admissionOpen}
          onOpenChange={setAdmissionOpen}
          defaultCourse={defaultCourse}
        />
      </div>
    </AdmissionContext.Provider>
  )
}
