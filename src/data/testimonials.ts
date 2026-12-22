export interface TestimonialItem {
  id: string
  studentName: string
  courseLabel: string
  quote: string
  initials: string
  rating: number
}

/**
 * Sample student testimonials for layout demonstration.
 * Replace with verified student feedback supplied by IndianInstitue.
 */
export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    studentName: 'Sample Student Review 1',
    courseLabel: 'Computer Applications Batch',
    quote:
      'Daily practical time on the computer helped me move from complete beginner to confidently preparing documents, spreadsheets, and presentations on my own.',
    initials: 'SR',
    rating: 5,
  },
  {
    id: 't2',
    studentName: 'Sample Student Review 2',
    courseLabel: 'Accounting & GST Batch',
    quote:
      'Concepts were explained patiently with real voucher practice. Every doubt was cleared in class, which made learning computerized accounting simple and practical.',
    initials: 'ST',
    rating: 5,
  },
  {
    id: 't3',
    studentName: 'Sample Student Review 3',
    courseLabel: 'Programming & Skills Batch',
    quote:
      'The supportive environment and structured revision exercises gave me strong confidence for academic exams and improved my overall communication skills.',
    initials: 'SP',
    rating: 5,
  },
]
