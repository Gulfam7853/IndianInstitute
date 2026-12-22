export const SITE_CONFIG = {
  brandName: 'IndianInstitue',
  tagline: 'Learn Today, Lead Tomorrow.',
  phoneDisplay: '+91 80053 58627',
  phoneRaw: '8005358627',
  whatsappNumber: '918005358627',
  whatsappBaseUrl: 'https://wa.me/918005358627',
  defaultWhatsAppMessage:
    'Hello IndianInstitue, I want to know more about your courses and admission process.',
  instagramUrl: 'https://www.instagram.com/indianinstitute0786/',
  instagramHandle: '@indianinstitute0786',
  youtubeUrl: 'https://www.youtube.com/@indianinstituteclasses2238',
  youtubeHandle: '@indianinstituteclasses2238',
  youtubeChannelName: 'Indian Institute classes',
  emailPlaceholder: 'admissions@indianinstitue.in (editable)',
  officialInstituteName: 'INDIAN INSTITUTE',
  addressPlaceholder: 'Sultanpur, Uttar Pradesh, India.',
  mapCoordinates: {
    lat: 26.2604542,
    lng: 82.076141,
  },
  mapsShareUrl: 'https://maps.app.goo.gl/2u76EgHvojbZqh9P8?g_st=aw',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=26.2604542,82.076141&z=17&output=embed',
  mapsDirectionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=26.2604542,82.076141',
  officeHours: 'Mon – Sat: 8:30 AM – 6:30 PM',
  batchTimings: [
    '8:30 AM – 10:00 AM',
    '10:00 AM – 11:30 AM',
    '11:30 AM – 1:00 PM',
    '2:00 PM – 3:30 PM',
    '3:30 PM – 5:00 PM',
    '5:00 PM – 6:30 PM',
  ],
} as const

export function getWhatsAppUrl(customMessage?: string): string {
  const message = customMessage ?? SITE_CONFIG.defaultWhatsAppMessage
  return `${SITE_CONFIG.whatsappBaseUrl}?text=${encodeURIComponent(message)}`
}

export function getCourseWhatsAppUrl(courseTitle: string): string {
  return getWhatsAppUrl(
    `Hello IndianInstitue, I want to know more about the "${courseTitle}" course, fees, batch timings, and admission process.`
  )
}
