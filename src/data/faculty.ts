export interface FacultyMember {
  id: string
  name: string
  designation: string
  expertise: string
  bio: string
  photo?: string
  initials: string
  isPlaceholder: boolean
}

/**
 * Editable faculty profile list.
 * Replace these placeholder profiles with confirmed faculty names,
 * designations, subject expertise, and authorized photographs.
 */
export const FACULTY_MEMBERS: FacultyMember[] = [
  {
    id: 'faculty-lead',
    name: 'Senior Faculty Profile',
    designation: 'Lead Computer Educator (Editable)',
    expertise: 'CCC, DCA, ADCA & O Level',
    bio: 'Replace with verified profile details, teaching focus, and years of guidance for computer application batches.',
    photo: '/images/faculty-1.jpg',
    initials: 'SF',
    isPlaceholder: true,
  },
  {
    id: 'faculty-programming',
    name: 'Programming Faculty Profile',
    designation: 'Coding & Web Instructor (Editable)',
    expertise: 'Python, C, C++ & Web Designing',
    bio: 'Replace with verified faculty details for programming logic, coding labs, and practical web design mentorship.',
    initials: 'PF',
    isPlaceholder: true,
  },
  {
    id: 'faculty-accounting',
    name: 'Accounting Faculty Profile',
    designation: 'Accounting & Tax Trainer (Editable)',
    expertise: 'Tally Prime, GST & Advanced Excel',
    bio: 'Replace with verified faculty details for computerized accounting, GST workflows, and spreadsheet reporting.',
    initials: 'AF',
    isPlaceholder: true,
  },
  {
    id: 'faculty-skills',
    name: 'Communication Mentor Profile',
    designation: 'Skills & Career Trainer (Editable)',
    expertise: 'English Speaking, Typing & Digital Marketing',
    bio: 'Replace with verified mentor details for spoken communication, interview readiness, and typing sessions.',
    initials: 'CM',
    isPlaceholder: true,
  },
]
