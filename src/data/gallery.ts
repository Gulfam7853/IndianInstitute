export type GalleryCategory =
  | 'All'
  | 'Classrooms'
  | 'Computer Labs'
  | 'Students'
  | 'Activities'
  | 'Events'

export interface GalleryItem {
  id: string
  title: string
  category: Exclude<GalleryCategory, 'All'>
  caption: string
  image: string
  isRepresentative?: boolean
}

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  'All',
  'Classrooms',
  'Computer Labs',
  'Students',
  'Activities',
  'Events',
]

/**
 * Gallery items shown across Homepage preview and Gallery page.
 * Replace image files in /public/images/ with authentic authorized
 * photographs from IndianInstitue when supplied by the client.
 */
export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'lab-overview',
    title: 'Modern Computer Training Lab',
    category: 'Computer Labs',
    caption: 'Bright, organized workstations arranged for comfortable daily practical training.',
    image: '/images/gallery-computer-lab.jpg',
    isRepresentative: true,
  },
  {
    id: 'guided-session',
    title: 'Guided Practical Batch',
    category: 'Classrooms',
    caption: 'Focused instruction with individual screen assistance during lab sessions.',
    image: '/images/hero-campus-lab.jpg',
    isRepresentative: true,
  },
  {
    id: 'interactive-class',
    title: 'Interactive Learning Classroom',
    category: 'Classrooms',
    caption: 'Collaborative group discussions that reinforce conceptual understanding.',
    image: '/images/about-classroom.jpg',
    isRepresentative: true,
  },
  {
    id: 'campus-students',
    title: 'Students on Campus',
    category: 'Students',
    caption: 'A welcoming and supportive peer environment built around shared growth.',
    image: '/images/gallery-students-group.jpg',
    isRepresentative: true,
  },
  {
    id: 'typing-drill',
    title: 'Keyboard & Typing Practice',
    category: 'Activities',
    caption: 'Regular accuracy-focused practice drills to build speed and confidence.',
    image: '/images/gallery-typing-practice.jpg',
    isRepresentative: true,
  },
  {
    id: 'workshop-seminar',
    title: 'Student Seminar & Guidance',
    category: 'Events',
    caption: 'Orientation sessions and workshops focused on career direction and motivation.',
    image: '/images/gallery-seminar-event.jpg',
    isRepresentative: true,
  },
  {
    id: 'coding-practice',
    title: 'Programming & Logic Lab',
    category: 'Computer Labs',
    caption: 'Dedicated coding practice environment for Python, C, C++, and web basics.',
    image: '/images/course-programming.jpg',
    isRepresentative: true,
  },
  {
    id: 'communication-activity',
    title: 'Spoken English Group Session',
    category: 'Activities',
    caption: 'Active conversation and confidence-building exercises for students.',
    image: '/images/course-professional-skills.jpg',
    isRepresentative: true,
  },
  {
    id: 'web-design-studio',
    title: 'Web Design Practice Desk',
    category: 'Students',
    caption: 'Hands-on wireframe and responsive page layout exploration.',
    image: '/images/course-web-design.jpg',
    isRepresentative: true,
  },
]
