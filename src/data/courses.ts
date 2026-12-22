export type CourseCategory =
  | 'Computer Courses'
  | 'Programming'
  | 'Accounting'
  | 'Professional Skills'

export interface CourseItem {
  id: string
  title: string
  shortTitle?: string
  category: CourseCategory
  duration: string
  level: 'Beginner' | 'Beginner to Intermediate' | 'Intermediate' | 'All Levels'
  shortDescription: string
  description: string
  image: string
  popular?: boolean
  mode: string
  highlights: string[]
  syllabus: string[]
}

export const COURSE_CATEGORIES: ('All' | CourseCategory)[] = [
  'All',
  'Computer Courses',
  'Programming',
  'Accounting',
  'Professional Skills',
]

/**
 * Editable course catalog for IndianInstitue.
 * Note: Suggested courses listed below should be reviewed and confirmed
 * by the institute before publishing final batch offerings and fee details.
 */
export const COURSES: CourseItem[] = [
  // Computer Courses
  {
    id: 'ccc',
    title: 'CCC (Course on Computer Concepts)',
    shortTitle: 'CCC',
    category: 'Computer Courses',
    duration: '3 Months',
    level: 'Beginner',
    shortDescription:
      'Foundational computer literacy covering office tools, internet usage, digital payments, and exam readiness.',
    description:
      'Build strong digital fundamentals designed for students, job seekers, and government exam aspirants. Practice essential computer operations, document creation, spreadsheets, presentations, and safe internet workflows.',
    image: '/images/course-computer-basics.jpg',
    popular: true,
    mode: 'Classroom + Practical Lab',
    highlights: [
      'Hands-on lab sessions on desktop systems',
      'Guided practice on documents & spreadsheets',
      'Internet, email & digital financial literacy',
      'Regular mock tests & revision support',
    ],
    syllabus: [
      'Introduction to Computers & Operating Systems',
      'Word Processing & Formatting',
      'Spreadsheet Formulas & Charts',
      'Presentation Slides & Visual Design',
      'Internet, WWW, Email & Cyber Safety',
      'Digital Financial Tools & Services',
    ],
  },
  {
    id: 'dca',
    title: 'DCA (Diploma in Computer Applications)',
    shortTitle: 'DCA',
    category: 'Computer Courses',
    duration: '6 Months',
    level: 'Beginner',
    shortDescription:
      'Comprehensive office automation diploma combining MS Office, database basics, and everyday digital tools.',
    description:
      'Gain practical proficiency in everyday office applications, file management, spreadsheet analysis, and database fundamentals suited for administrative and entry-level career roles.',
    image: '/images/gallery-computer-lab.jpg',
    popular: true,
    mode: 'Classroom + Practical Lab',
    highlights: [
      'Structured six-month practical roadmap',
      'Office productivity & documentation labs',
      'Database basics for real record-keeping',
      'Periodic internal assessments',
    ],
    syllabus: [
      'Computer Fundamentals & Windows OS',
      'MS Word: Reports, Mail Merge & Formatting',
      'MS Excel: Formulas, Tables & Data Entry',
      'MS PowerPoint: Business Presentations',
      'MS Access Basics & Database Handling',
      'Internet Productivity & Office Email',
    ],
  },
  {
    id: 'adca',
    title: 'ADCA (Advance Diploma in Computer Applications)',
    shortTitle: 'ADCA',
    category: 'Computer Courses',
    duration: '12 Months',
    level: 'Beginner to Intermediate',
    shortDescription:
      'Year-long career-oriented diploma spanning office tools, accounting basics, design concepts, and internet workflows.',
    description:
      'A well-rounded flagship diploma path covering core computing, office suites, foundational graphic design, accounting essentials, and web awareness to prepare learners for diverse office roles.',
    image: '/images/hero-campus-lab.jpg',
    popular: true,
    mode: 'Classroom + Practical Lab',
    highlights: [
      'Full-year guided lab and classroom curriculum',
      'Combines office, accounting & creative basics',
      'Practical mini-assignments each module',
      'Mentorship and revision sessions',
    ],
    syllabus: [
      'Fundamentals of IT & Operating Systems',
      'Complete MS Office Suite & Productivity',
      'Introduction to Financial Accounting',
      'Desktop Publishing & Basic Graphic Tools',
      'Web Browsing, Forms & Online Utilities',
      'Practical Lab Project & Final Evaluation',
    ],
  },
  {
    id: 'o-level',
    title: 'O Level',
    category: 'Computer Courses',
    duration: '12 Months',
    level: 'Intermediate',
    shortDescription:
      'Structured IT foundation program focused on networking, web basics, Python fundamentals, and practical projects.',
    description:
      'Develop deeper theoretical and practical IT capabilities including modern office systems, web design foundations, programming logic, and connected device concepts aligned with standard curriculum structures.',
    image: '/images/about-classroom.jpg',
    popular: true,
    mode: 'Classroom + Practical Lab',
    highlights: [
      'Concept-first teaching with lab practice',
      'Covers IT tools, web basics & Python logic',
      'Dedicated doubt-solving and test practice',
      'Structured project-based preparation',
    ],
    syllabus: [
      'Information Technology Tools & Network Basics',
      'Web Designing & Publishing Fundamentals',
      'Programming & Problem Solving Concepts',
      'Introduction to IoT & Emerging Tech',
      'Practical Lab Exercises & Viva Prep',
    ],
  },
  {
    id: 'ms-office',
    title: 'MS Office',
    category: 'Computer Courses',
    duration: '2 Months',
    level: 'Beginner',
    shortDescription:
      'Focused practical training in Word, Excel, and PowerPoint for school, college, and workplace productivity.',
    description:
      'Master the daily tools used in modern offices. Learn clean document formatting, structured spreadsheets, smart slide decks, and time-saving keyboard shortcuts.',
    image: '/images/course-computer-basics.jpg',
    mode: 'Practical Lab',
    highlights: [
      'Fast-track hands-on productivity modules',
      'Real document, invoice & report templates',
      'Keyboard shortcut efficiency training',
    ],
    syllabus: [
      'MS Word: Professional Documents & Tables',
      'MS Excel: Calculations, Sorting & Charts',
      'MS PowerPoint: Clean Visual Decks',
      'File Organization & PDF Workflows',
    ],
  },
  {
    id: 'advanced-excel',
    title: 'Advanced Excel',
    category: 'Computer Courses',
    duration: '2 Months',
    level: 'Intermediate',
    shortDescription:
      'Analyze data smarter with lookup functions, pivot tables, dashboards, data validation, and automation basics.',
    description:
      'Move beyond basic spreadsheets into practical business reporting. Practice dynamic formulas, structured dashboards, conditional formatting, and data cleaning workflows.',
    image: '/images/course-accounting.jpg',
    mode: 'Classroom + Practical Lab',
    highlights: [
      'Real business dataset lab exercises',
      'Lookup, logical & date formulas mastery',
      'Pivot tables & interactive charts',
    ],
    syllabus: [
      'Logical & Lookup Functions (IF, VLOOKUP, XLOOKUP)',
      'Data Cleaning, Validation & Protection',
      'Pivot Tables, Slicers & Reporting',
      'Charts & Management Dashboards',
      'Introduction to Macros & Productivity Tips',
    ],
  },

  // Programming
  {
    id: 'python',
    title: 'Python Programming',
    shortTitle: 'Python',
    category: 'Programming',
    duration: '3 Months',
    level: 'Beginner to Intermediate',
    shortDescription:
      'Learn clean coding logic, data structures, file handling, and beginner-friendly automation with Python.',
    description:
      'Start your coding journey with one of the world’s most readable and versatile programming languages. Build practical problem-solving confidence through small guided console and file projects.',
    image: '/images/course-programming.jpg',
    popular: true,
    mode: 'Classroom + Coding Lab',
    highlights: [
      'Step-by-step logic building from scratch',
      'Hands-on coding exercises every session',
      'Mini-projects for practical understanding',
    ],
    syllabus: [
      'Python Setup, Variables & Data Types',
      'Conditions, Loops & Problem Solving',
      'Functions, Lists, Tuples & Dictionaries',
      'File Handling & Error Management',
      'Object-Oriented Programming Basics',
      'Guided Mini-Project Practice',
    ],
  },
  {
    id: 'c-programming',
    title: 'C Programming',
    category: 'Programming',
    duration: '2.5 Months',
    level: 'Beginner',
    shortDescription:
      'Strong programming fundamentals covering algorithms, flowcharts, arrays, pointers, and structured code.',
    description:
      'Understand how software works under the hood. Ideal for school, BCA, B.Tech, and polytechnic students building rock-solid algorithmic thinking.',
    image: '/images/course-programming.jpg',
    mode: 'Classroom + Coding Lab',
    highlights: [
      'Strong logic and flowchart foundations',
      'Exam-friendly conceptual clarity',
      'Practical lab debugging sessions',
    ],
    syllabus: [
      'Algorithms, Flowcharts & C Syntax',
      'Control Statements & Loops',
      'Functions & Recursion Basics',
      'Arrays, Strings & Structures',
      'Pointers & Memory Fundamentals',
    ],
  },
  {
    id: 'cpp',
    title: 'C++ Programming',
    shortTitle: 'C++',
    category: 'Programming',
    duration: '3 Months',
    level: 'Intermediate',
    shortDescription:
      'Object-oriented programming with classes, inheritance, polymorphism, and structured problem solving.',
    description:
      'Bridge core programming logic with modern object-oriented design patterns. Gain confidence for academic labs, coding assignments, and further software studies.',
    image: '/images/course-programming.jpg',
    mode: 'Classroom + Coding Lab',
    highlights: [
      'Clear explanation of OOP principles',
      'Practical coding drills & debugging',
      'Support for academic coursework',
    ],
    syllabus: [
      'C++ Fundamentals & I/O Streams',
      'Classes, Objects & Constructors',
      'Inheritance & Polymorphism',
      'Function & Operator Overloading',
      'Standard Template Basics & Mini-Programs',
    ],
  },
  {
    id: 'web-designing',
    title: 'Web Designing',
    category: 'Programming',
    duration: '4 Months',
    level: 'Beginner to Intermediate',
    shortDescription:
      'Design and build responsive modern websites using HTML5, CSS3, layout systems, and JavaScript basics.',
    description:
      'Learn how clean, mobile-friendly websites are structured and styled. Practice turning visual ideas into live responsive pages through guided studio assignments.',
    image: '/images/course-web-design.jpg',
    popular: true,
    mode: 'Classroom + Design Lab',
    highlights: [
      'Mobile-first responsive layout training',
      'Hands-on landing page & portfolio projects',
      'Modern HTML, CSS & JS foundations',
    ],
    syllabus: [
      'HTML5 Semantic Structure & Forms',
      'CSS3 Styling, Flexbox & Grid Layouts',
      'Responsive Design & Media Queries',
      'JavaScript Basics & DOM Interactions',
      'Website Structure & Publishing Basics',
    ],
  },

  // Accounting
  {
    id: 'tally-prime',
    title: 'Tally Prime',
    category: 'Accounting',
    duration: '2.5 Months',
    level: 'Beginner',
    shortDescription:
      'Practical computerized accounting including company creation, vouchers, inventory, and financial statements.',
    description:
      'Develop job-ready bookkeeping skills in Tally Prime. Practice maintaining real-world ledger entries, stock summaries, banking records, and balance sheet reports.',
    image: '/images/course-accounting.jpg',
    popular: true,
    mode: 'Classroom + Practical Lab',
    highlights: [
      'Real-world accounting voucher scenarios',
      'Inventory & stock management practice',
      'Financial statement interpretation',
    ],
    syllabus: [
      'Fundamentals of Accounting & Ledgers',
      'Company Creation & Configuration',
      'Voucher Entry (Sales, Purchase, Receipt, Payment)',
      'Inventory & Godown Management',
      'Bank Reconciliation & Financial Reports',
    ],
  },
  {
    id: 'tally-gst',
    title: 'Tally with GST',
    category: 'Accounting',
    duration: '3 Months',
    level: 'Beginner to Intermediate',
    shortDescription:
      'Master GST-compliant billing, tax ledgers, e-invoicing concepts, and return summary reporting in Tally.',
    description:
      'Build practical tax-accounting skills essential for retail, office, and business accounting roles. Practice intra-state and inter-state transactions, GST computation, and reporting.',
    image: '/images/course-accounting.jpg',
    popular: true,
    mode: 'Classroom + Practical Lab',
    highlights: [
      'Practical GST billing & invoice scenarios',
      'CGST, SGST & IGST configuration',
      'Reporting workflows & compliance awareness',
    ],
    syllabus: [
      'GST Basics & Registration Concepts',
      'Enabling GST & Tax Ledgers in Tally',
      'Local & Interstate Sales / Purchase Entries',
      'Input Tax Credit & Adjustments',
      'GST Return Summaries & Reconciliation',
    ],
  },

  // Professional Skills
  {
    id: 'typing',
    title: 'Typing (Hindi & English)',
    shortTitle: 'Typing',
    category: 'Professional Skills',
    duration: '2–3 Months',
    level: 'All Levels',
    shortDescription:
      'Build accurate, confident touch-typing speed for office work and competitive skill examinations.',
    description:
      'Structured daily typing practice focusing on posture, home-row discipline, error reduction, and steady WPM speed improvement in guided lab sessions.',
    image: '/images/gallery-typing-practice.jpg',
    mode: 'Dedicated Typing Lab',
    highlights: [
      'Guided accuracy-first speed drills',
      'Timed mock typing test practice',
      'Progress tracking every week',
    ],
    syllabus: [
      'Proper Posture & Home-Row Technique',
      'Finger Placement & Rhythm Drills',
      'Accuracy Building & Backspace Control',
      'Timed Passage Speed Tests',
      'Exam Format Practice Sessions',
    ],
  },
  {
    id: 'english-speaking',
    title: 'English Speaking & Communication',
    shortTitle: 'English Speaking',
    category: 'Professional Skills',
    duration: '3 Months',
    level: 'All Levels',
    shortDescription:
      'Improve everyday fluency, grammar clarity, pronunciation, and confidence for interviews and classrooms.',
    description:
      'Interactive group conversations, role-plays, vocabulary exercises, and presentation practice tailored to help learners speak English naturally without hesitation.',
    image: '/images/course-professional-skills.jpg',
    popular: true,
    mode: 'Interactive Classroom',
    highlights: [
      'Daily speaking & group discussion practice',
      'Interview etiquette & self-introduction drills',
      'Supportive small-batch environment',
    ],
    syllabus: [
      'Essential Grammar for Everyday Speech',
      'Vocabulary Building & Sentence Flow',
      'Pronunciation & Listening Comprehension',
      'Group Discussions & Role-Plays',
      'Interview Preparation & Public Speaking',
    ],
  },
  {
    id: 'digital-marketing',
    title: 'Digital Marketing',
    category: 'Professional Skills',
    duration: '3 Months',
    level: 'Beginner to Intermediate',
    shortDescription:
      'Explore SEO fundamentals, social media strategy, content planning, and basic online campaign analytics.',
    description:
      'Learn how businesses grow online through search visibility, engaging content, social platforms, and practical audience understanding.',
    image: '/images/gallery-seminar-event.jpg',
    mode: 'Classroom + Practical Lab',
    highlights: [
      'Social media & content strategy basics',
      'Search optimization fundamentals',
      'Hands-on campaign planning exercises',
    ],
    syllabus: [
      'Digital Ecosystem & Audience Fundamentals',
      'Search Engine Optimization (SEO) Basics',
      'Social Media Marketing & Content Planning',
      'Email & WhatsApp Outreach Basics',
      'Introduction to Analytics & Reporting',
    ],
  },
]
