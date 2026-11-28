import type { ServiceCategoryId } from './catalog';

export interface ExampleTheme {
  bg: string;
  surface: string;
  accent: string;
  accentText: string;
  text: string;
  muted: string;
  border: string;
  isDark: boolean;
}

export interface TaskExampleSpec {
  packageId: string;
  categoryId: ServiceCategoryId;
  brandName: string;
  domainSlug: string;
  tagline: string;
  heroTitle: string;
  heroSubtitle: string;
  primaryCta: string;
  navLinks: string[];
  theme: ExampleTheme;
  highlightMetrics: { label: string; value: string }[];
  testimonial: {
    quote: string;
    author: string;
    role: string;
  };
  footerNote: string;
}

export const TASK_EXAMPLES: Record<string, TaskExampleSpec> = {
  // 1. WEBSITE DEVELOPMENT (6)
  'web-onepage': {
    packageId: 'web-onepage',
    categoryId: 'websites',
    brandName: 'Verbena Bakehouse',
    domainSlug: 'verbenabakes.in',
    tagline: 'Small-Batch Sourdough & Specialty Coffee',
    heroTitle: 'Freshly baked sourdough loaves, warm croissants & roasted pours every morning.',
    heroSubtitle:
      'A fast single-page local business website designed so neighbourhood customers can check today’s bake list, timings, and reserve an order on WhatsApp in seconds.',
    primaryCta: 'Reserve Morning Loaf',
    navLinks: ['Today’s Menu', 'Our Kitchen', 'Hours & Map', 'Reserve'],
    theme: {
      bg: '#FAF5EC',
      surface: '#FFFFFF',
      accent: '#2D4A36',
      accentText: '#FAF5EC',
      text: '#1F1812',
      muted: '#5F5347',
      border: 'rgba(31, 24, 18, 0.12)',
      isDark: false,
    },
    highlightMetrics: [
      { label: 'Daily Loaves', value: '85+' },
      { label: 'Load Speed', value: '0.6s' },
      { label: 'Opening Hour', value: '7:00 AM' },
    ],
    testimonial: {
      quote:
        'Customers check our morning pastry list right from Google Maps and message their pickup order before arriving.',
      author: 'Meera Kulkarni',
      role: 'Founder, Verbena Bakehouse',
    },
    footerNote: '14 Cedar Lane, Indiranagar · Open Tue–Sun, 7:00 AM – 8:00 PM',
  },

  'web-portfolio': {
    packageId: 'web-portfolio',
    categoryId: 'websites',
    brandName: 'Aarav Mehta',
    domainSlug: 'aaravmehta.design',
    tagline: 'Product Designer & Front-End Builder',
    heroTitle: 'Designing calm software interfaces & responsive web products for growing teams.',
    heroSubtitle:
      'A personal portfolio website featuring filterable case studies, clear role history, skills breakdown, and a direct project inquiry drawer.',
    primaryCta: 'Hire for a Project',
    navLinks: ['Selected Work', 'Experience', 'Capabilities', 'Contact'],
    theme: {
      bg: '#14171A',
      surface: '#1D2227',
      accent: '#E0A458',
      accentText: '#14171A',
      text: '#F3F1EC',
      muted: '#A3ACB5',
      border: 'rgba(243, 241, 236, 0.12)',
      isDark: true,
    },
    highlightMetrics: [
      { label: 'Shipped Products', value: '18' },
      { label: 'Years Experience', value: '5+' },
      { label: 'Client Retention', value: '92%' },
    ],
    testimonial: {
      quote:
        'Sharing one clean link instead of PDF attachments doubled our freelance discovery calls in the first month.',
      author: 'Aarav Mehta',
      role: 'Independent Product Designer',
    },
    footerNote: 'Available for remote product design & front-end collaborations',
  },

  'web-multipage': {
    packageId: 'web-multipage',
    categoryId: 'websites',
    brandName: 'Northwood Interiors',
    domainSlug: 'northwoodstudio.in',
    tagline: 'Architectural Woodwork & Residential Interiors',
    heroTitle: 'Bespoke timber joinery and calm architectural living spaces crafted for longevity.',
    heroSubtitle:
      'A full multi-page corporate website with dedicated Home, Services, Project Archive, Client FAQ, and Consultation Request views.',
    primaryCta: 'Request Site Visit',
    navLinks: ['Home', 'Services', 'Projects', 'FAQ', 'Contact'],
    theme: {
      bg: '#F4EFE6',
      surface: '#FFFDF9',
      accent: '#1E3A2F',
      accentText: '#F4EFE6',
      text: '#1C1612',
      muted: '#5D5248',
      border: 'rgba(28, 22, 18, 0.14)',
      isDark: false,
    },
    highlightMetrics: [
      { label: 'Completed Homes', value: '42' },
      { label: 'Dedicated Pages', value: '5' },
      { label: 'Warranty', value: '10 Yrs' },
    ],
    testimonial: {
      quote:
        'Having separate Services, Projects, and FAQ pages gave homeowners complete clarity before scheduling a site visit.',
      author: 'Vikramaditya Rao',
      role: 'Principal Architect, Northwood',
    },
    footerNote: 'Studio & Timber Workshop · Mon–Sat 10:00 AM – 6:30 PM',
  },

  'web-custom': {
    packageId: 'web-custom',
    categoryId: 'websites',
    brandName: 'Solace Dental Care',
    domainSlug: 'solacedental.co.in',
    tagline: 'Gentle Family & Cosmetic Dentistry',
    heroTitle: 'Trusted dental care rebuilt for mobile readability, fast booking, and clear pricing.',
    heroSubtitle:
      'See how Website Customization upgrades an outdated, cluttered webpage into a calm, high-contrast layout with instant patient actions.',
    primaryCta: 'Compare Before & After',
    navLinks: ['Treatments', 'Before / After Upgrade', 'Doctors', 'Book Visit'],
    theme: {
      bg: '#F2F7F5',
      surface: '#FFFFFF',
      accent: '#125B50',
      accentText: '#FFFFFF',
      text: '#102320',
      muted: '#48635E',
      border: 'rgba(16, 35, 32, 0.12)',
      isDark: false,
    },
    highlightMetrics: [
      { label: 'Mobile Score', value: '99/100' },
      { label: 'Turnaround', value: '48 Hrs' },
      { label: 'Clinic Chairs', value: '4' },
    ],
    testimonial: {
      quote:
        'Without rebuilding from scratch, fixing our mobile header, service pricing layout, and WhatsApp button lifted bookings immediately.',
      author: 'Dr. Kavya Nair',
      role: 'Lead Dentist, Solace Dental Care',
    },
    footerNote: 'Emergency dental line open daily · Walk-ins & scheduled visits',
  },

  'web-booking': {
    packageId: 'web-booking',
    categoryId: 'websites',
    brandName: 'Banyan Physio & Wellness',
    domainSlug: 'banyanphysio.in',
    tagline: 'Sports Rehabilitation & Posture Clinic',
    heroTitle: 'Book one-on-one physiotherapy & recovery sessions with real-time slot confirmation.',
    heroSubtitle:
      'A complete appointment website with treatment selection, therapist info, live date & slot picker, and instant reservation slip generation.',
    primaryCta: 'Book Appointment',
    navLinks: ['Treatments', 'Book a Slot', 'Specialists', 'Clinic Info'],
    theme: {
      bg: '#EEF3EE',
      surface: '#FFFFFF',
      accent: '#1F4D3A',
      accentText: '#FFFFFF',
      text: '#13241B',
      muted: '#4A5F52',
      border: 'rgba(19, 36, 27, 0.12)',
      isDark: false,
    },
    highlightMetrics: [
      { label: 'Avg Wait Time', value: '0 min' },
      { label: 'Session Length', value: '45 min' },
      { label: 'Specialists', value: '6' },
    ],
    testimonial: {
      quote:
        'Patients pick their exact physio slot online and receive an instant confirmation code—cutting phone back-and-forth by 70%.',
      author: 'Rohan Deshmukh',
      role: 'Clinic Director, Banyan Wellness',
    },
    footerNote: 'Online & in-clinic appointments · Reschedule free up to 4 hours prior',
  },

  'web-ecommerce': {
    packageId: 'web-ecommerce',
    categoryId: 'websites',
    brandName: 'Kora Craft & Brass',
    domainSlug: 'koracrafts.in',
    tagline: 'Handcrafted Brassware, Ceramics & Home Textiles',
    heroTitle: 'Heirloom tabletop pieces & handwoven textiles crafted directly with artisan workshops.',
    heroSubtitle:
      'A complete online store website featuring live search, category filtering, variant tags, shopping cart drawer with quantity controls, and order dispatch.',
    primaryCta: 'Browse Collection',
    navLinks: ['Shop All', 'Brassware', 'Textiles', 'Ceramics', 'Cart'],
    theme: {
      bg: '#F8F2E8',
      surface: '#FFFFFF',
      accent: '#7A3E20',
      accentText: '#FFF9F2',
      text: '#231710',
      muted: '#665347',
      border: 'rgba(35, 23, 16, 0.12)',
      isDark: false,
    },
    highlightMetrics: [
      { label: 'Curated SKUs', value: '240+' },
      { label: 'Pan-India Ship', value: '3–5 Days' },
      { label: 'Artisan Guilds', value: '14' },
    ],
    testimonial: {
      quote:
        'Customers browse categories smoothly on their phones, add items to the cart, and send verified order summaries straight to WhatsApp.',
      author: 'Nandini Verma',
      role: 'Co-Founder, Kora Craft & Brass',
    },
    footerNote: 'Free shipping above ₹999 · Zero subscription fees on static storefront',
  },

  // 2. CUSTOM SOFTWARE (6)
  'soft-desktop': {
    packageId: 'soft-desktop',
    categoryId: 'software',
    brandName: 'DeskVault Cashbook',
    domainSlug: 'deskvault.app',
    tagline: 'Lightweight Offline Petty Cash & Expense Software',
    heroTitle: 'Track every rupee of daily shop income and petty expenses—without internet or cloud fees.',
    heroSubtitle:
      'Product showcase website + live interactive desktop cashbook where you can log transactions, switch categories, and inspect net balance in real time.',
    primaryCta: 'Try Live Cashbook',
    navLinks: ['Overview', 'Live Workspace', 'Offline Specs', 'Support'],
    theme: {
      bg: '#101815',
      surface: '#182420',
      accent: '#59B878',
      accentText: '#0A1610',
      text: '#EFF5F1',
      muted: '#9FB3A7',
      border: 'rgba(239, 245, 241, 0.14)',
      isDark: true,
    },
    highlightMetrics: [
      { label: 'App Size', value: '14 MB' },
      { label: 'Offline Ready', value: '100%' },
      { label: 'Export Format', value: 'CSV' },
    ],
    testimonial: {
      quote:
        'Replaced three messy paper notebooks at our hardware counter with one simple offline register that sums up daily profit automatically.',
      author: 'Suresh Bansal',
      role: 'Owner, Bansal Hardware',
    },
    footerNote: 'Runs offline on Windows, macOS, or browser · Data stays on your device',
  },

  'soft-utility': {
    packageId: 'soft-utility',
    categoryId: 'software',
    brandName: 'RenameFlow Utility',
    domainSlug: 'renameflow.tools',
    tagline: 'Batch Document & Asset Naming Software',
    heroTitle: 'Clean, standardize, and rename hundreds of messy files or photos in one predictable click.',
    heroSubtitle:
      'Custom utility website with a working live batch-renaming engine—toggle prefix, lowercase formatting, hyphen replacement, and numbering live.',
    primaryCta: 'Run Live Preview',
    navLinks: ['Utility Engine', 'Batch Rules', 'Use Cases', 'License'],
    theme: {
      bg: '#181512',
      surface: '#241F1B',
      accent: '#E3A84B',
      accentText: '#181512',
      text: '#F7F1E8',
      muted: '#B5A899',
      border: 'rgba(247, 241, 232, 0.14)',
      isDark: true,
    },
    highlightMetrics: [
      { label: 'Batch Speed', value: '500/sec' },
      { label: 'Undo Safe', value: 'Yes' },
      { label: 'Zero Ads', value: '100%' },
    ],
    testimonial: {
      quote:
        'Preparing 300 scanned student IDs before portal upload used to take an evening. RenameFlow finishes it in ten seconds.',
      author: 'Prakash Iyer',
      role: 'Lab Coordinator',
    },
    footerNote: 'Tailored automation tools for photography studios, offices & schools',
  },

  'soft-business': {
    packageId: 'soft-business',
    categoryId: 'software',
    brandName: 'VidyaTrack Portal',
    domainSlug: 'vidyatrack.edu.in',
    tagline: 'School & Coaching Attendance + Fee Management Tool',
    heroTitle: 'Manage batch attendance, pending fees, and printable parent receipts from one calm screen.',
    heroSubtitle:
      'Full interactive Business / School Tool portal with live student search, one-click attendance marking, fee status toggling, and instant summary totals.',
    primaryCta: 'Open Register',
    navLinks: ['Fee & Attendance', 'Batch Metrics', 'Reports', 'Help'],
    theme: {
      bg: '#F4F2EC',
      surface: '#FFFFFF',
      accent: '#1C3D32',
      accentText: '#F4F2EC',
      text: '#181D1A',
      muted: '#57625C',
      border: 'rgba(24, 29, 26, 0.12)',
      isDark: false,
    },
    highlightMetrics: [
      { label: 'Active Batches', value: '12' },
      { label: 'Setup Time', value: '15 min' },
      { label: 'Monthly Fee', value: '₹0' },
    ],
    testimonial: {
      quote:
        'We paid once for VidyaTrack instead of recurring SaaS fees, and our front desk tracks 420 students cleanly every day.',
      author: 'Sunita Joshi',
      role: 'Administrator, BrightPath Coaching',
    },
    footerNote: 'One-time custom build · Printable attendance & fee summary reports',
  },

  'soft-advanced': {
    packageId: 'soft-advanced',
    categoryId: 'software',
    brandName: 'ApexOps Suite',
    domainSlug: 'apexops.systems',
    tagline: 'Multi-Branch Inventory, Dispatch & Role Operations',
    heroTitle: 'Coordinate warehouse inventory, branch transfers, and low-stock alerts in one unified suite.',
    heroSubtitle:
      'Multi-module software website with interactive view switching (`Stock Ledger`, `Branch Transfers`, `Reorder Queue`), search, and live stock replenishment.',
    primaryCta: 'Explore Modules',
    navLinks: ['Stock Ledger', 'Branch Transfers', 'Reorder Queue', 'Architecture'],
    theme: {
      bg: '#0E151B',
      surface: '#16212B',
      accent: '#D9A44E',
      accentText: '#0E151B',
      text: '#F2F4F7',
      muted: '#9AA8B6',
      border: 'rgba(242, 244, 247, 0.14)',
      isDark: true,
    },
    highlightMetrics: [
      { label: 'Modules', value: '4 Core' },
      { label: 'Warehouses', value: '3 Live' },
      { label: 'Audit Trail', value: 'Built-in' },
    ],
    testimonial: {
      quote:
        'Our three godowns stopped running out of fast-moving items once ApexOps highlighted reorder thresholds across branches.',
      author: 'Harshvardhan Patel',
      role: 'Operations Head, Patel Distributors',
    },
    footerNote: 'Custom multi-screen business systems tailored to your exact rules',
  },

  'soft-automation': {
    packageId: 'soft-automation',
    categoryId: 'software',
    brandName: 'SheetClean Studio',
    domainSlug: 'sheetclean.io',
    tagline: 'CSV & Spreadsheet Deduplication and Cleanup Utility',
    heroTitle: 'Turn messy exported spreadsheets into clean, deduplicated tables ready for accounting.',
    heroSubtitle:
      'Interactive data-automation web tool where you can inspect raw duplicate/unformatted records, run cleanup rules, and preview normalized output.',
    primaryCta: 'Clean Sample Data',
    navLinks: ['Data Cleaner', 'Cleanup Rules', 'Supported Formats', 'Pricing'],
    theme: {
      bg: '#F2F6F3',
      surface: '#FFFFFF',
      accent: '#1B5E3F',
      accentText: '#FFFFFF',
      text: '#132219',
      muted: '#4C6356',
      border: 'rgba(19, 34, 25, 0.12)',
      isDark: false,
    },
    highlightMetrics: [
      { label: 'Duplicates Removed', value: 'Auto' },
      { label: 'Date Format', value: 'ISO / IN' },
      { label: 'Manual Work', value: '-90%' },
    ],
    testimonial: {
      quote:
        'Cleaning supplier Excel sheets every Friday used to eat three hours. Now our cleaned CSV exports in one click.',
      author: 'Deepak Malhotra',
      role: 'Accounts Lead',
    },
    footerNote: 'Supports CSV, TSV & Excel paste workflows with zero data upload risk',
  },

  'soft-billing': {
    packageId: 'soft-billing',
    categoryId: 'software',
    brandName: 'BillCraft Studio',
    domainSlug: 'billcraft.in',
    tagline: 'Branded Retail & Service Invoice Generator',
    heroTitle: 'Create clean, tax-ready customer invoices in seconds with automatic rate totals.',
    heroSubtitle:
      'Full billing software website featuring a live interactive invoice composer—edit client name, add/remove line items, toggle GST %, and preview printable bill.',
    primaryCta: 'Build Sample Invoice',
    navLinks: ['Invoice Composer', 'Tax Presets', 'Saved Logs', 'Get Started'],
    theme: {
      bg: '#FBF8F1',
      surface: '#FFFFFF',
      accent: '#233D2C',
      accentText: '#FBF8F1',
      text: '#1D1814',
      muted: '#61564C',
      border: 'rgba(29, 24, 20, 0.14)',
      isDark: false,
    },
    highlightMetrics: [
      { label: 'GST Support', value: '0–18%' },
      { label: 'Print Ready', value: 'A4 / POS' },
      { label: 'History Log', value: 'Local' },
    ],
    testimonial: {
      quote:
        'Every receipt carries our shop header cleanly, calculates GST accurately, and saves us ₹4,000/year in software renewals.',
      author: 'Farhan Siddiqui',
      role: 'Founder, Craftwood Furniture',
    },
    footerNote: 'Custom branded header, automatic serial numbering & PDF print view',
  },

  // 3. STUDENT APPLICATIONS (6)
  'stu-timetable': {
    packageId: 'stu-timetable',
    categoryId: 'student',
    brandName: 'WeekGrid Planner',
    domainSlug: 'weekgrid.study',
    tagline: 'Calm Weekly Class & Revision Timetable Studio',
    heroTitle: 'Build a distraction-free weekly class and study schedule you can actually stick to.',
    heroSubtitle:
      'Interactive academic planner website where students add custom subject blocks, toggle lab/lecture tags, and filter morning vs afternoon sessions.',
    primaryCta: 'Add Study Slot',
    navLinks: ['Weekly Grid', 'Add Slot', 'Study Tips', 'Export View'],
    theme: {
      bg: '#F3F6F9',
      surface: '#FFFFFF',
      accent: '#1E4A3B',
      accentText: '#FFFFFF',
      text: '#14202B',
      muted: '#536475',
      border: 'rgba(20, 32, 43, 0.12)',
      isDark: false,
    },
    highlightMetrics: [
      { label: 'Subjects', value: 'Unlimited' },
      { label: 'Print Layout', value: '1-Page' },
      { label: 'Setup Time', value: '2 min' },
    ],
    testimonial: {
      quote:
        'Having my lectures and evening revision blocks color-balanced on one clean page stopped double-booking my lab hours.',
      author: 'Riya Chatterjee',
      role: 'B.Sc Computer Science Student',
    },
    footerNote: 'Built strictly as a personal study organization aid',
  },

  'stu-homework': {
    packageId: 'stu-homework',
    categoryId: 'student',
    brandName: 'DueDesk Tracker',
    domainSlug: 'duedesk.study',
    tagline: 'Subject-Wise Homework & Reading Deadline Board',
    heroTitle: 'Keep every reading chapter, lab record, and exam milestone neatly organized by subject.',
    heroSubtitle:
      'Interactive student tracker website with subject filters, live task creation, completion checkboxes, and automatic progress calculation.',
    primaryCta: 'Add Task',
    navLinks: ['Task Board', 'By Subject', 'Completed', 'Study Guide'],
    theme: {
      bg: '#F7F3EA',
      surface: '#FFFFFF',
      accent: '#274E37',
      accentText: '#F7F3EA',
      text: '#1C1915',
      muted: '#61594F',
      border: 'rgba(28, 25, 21, 0.12)',
      isDark: false,
    },
    highlightMetrics: [
      { label: 'Subject Filters', value: '5+' },
      { label: 'Local Save', value: 'Instant' },
      { label: 'Mobile Friendly', value: '100%' },
    ],
    testimonial: {
      quote:
        'Filtering by subject before weekend revision lets me clear small tasks first without feeling overwhelmed.',
      author: 'Kabir Menon',
      role: 'Class 12 Science Student',
    },
    footerNote: 'Personal learning tracker · Zero ads or social distractions',
  },

  'stu-mcq': {
    packageId: 'stu-mcq',
    categoryId: 'student',
    brandName: 'PrepPulse Quiz',
    domainSlug: 'preppulse.learn',
    tagline: 'Self-Paced Multiple Choice Practice Portal',
    heroTitle: 'Test your recall with multi-question practice sets, explanations, and instant review.',
    heroSubtitle:
      'Full interactive MCQ quiz website featuring topic selection, step-by-step question progression, instant answer explanations, and final score breakdown.',
    primaryCta: 'Start Practice Set',
    navLinks: ['Practice Quiz', 'Answer Key', 'Topics', 'About'],
    theme: {
      bg: '#131C18',
      surface: '#1B2822',
      accent: '#D9A44E',
      accentText: '#131C18',
      text: '#F5EFE6',
      muted: '#A8B7AE',
      border: 'rgba(245, 239, 230, 0.14)',
      isDark: true,
    },
    highlightMetrics: [
      { label: 'Feedback', value: 'Instant' },
      { label: 'Explanations', value: 'Included' },
      { label: 'Topics', value: 'Custom' },
    ],
    testimonial: {
      quote:
        'Practicing 10 targeted MCQs on my phone before class with clear explanations helped lock in tricky formulas.',
      author: 'Sneha Nair',
      role: 'Entrance Exam Aspirant',
    },
    footerNote: 'Educational self-testing tool built strictly for learning & revision',
  },

  'stu-planner': {
    packageId: 'stu-planner',
    categoryId: 'student',
    brandName: 'SyllabusArc',
    domainSlug: 'syllabusarc.study',
    tagline: 'Chapter Mastery & Focus Block Study Website',
    heroTitle: 'Break dense exam syllabi into calm daily focus blocks and measurable chapter mastery.',
    heroSubtitle:
      'Full study planner website combining a live focus timer with interactive chapter-by-chapter mastery status cycling (`To Study` → `Revising` → `Mastered`).',
    primaryCta: 'Start Focus Block',
    navLinks: ['Syllabus Map', 'Focus Timer', 'Daily Targets', 'Guide'],
    theme: {
      bg: '#FAF6EE',
      surface: '#FFFFFF',
      accent: '#3B281E',
      accentText: '#FAF6EE',
      text: '#221914',
      muted: '#66574E',
      border: 'rgba(34, 25, 20, 0.12)',
      isDark: false,
    },
    highlightMetrics: [
      { label: 'Focus Sprint', value: '25 min' },
      { label: 'Mastery Stages', value: '3' },
      { label: 'Offline Mode', value: 'Yes' },
    ],
    testimonial: {
      quote:
        'Seeing chapters turn from Revising to Mastered kept my exam prep steady across 14 subjects.',
      author: 'Aditya Kulkarni',
      role: 'Engineering Undergraduate',
    },
    footerNote: 'Personal syllabus planner for self-directed study',
  },

  'stu-gpa': {
    packageId: 'stu-gpa',
    categoryId: 'student',
    brandName: 'GradeScope CGPA',
    domainSlug: 'gradescope.study',
    tagline: 'Weighted Semester GPA & Target Score Planner',
    heroTitle: 'Simulate semester grades and plan exactly what scores you need to reach your target CGPA.',
    heroSubtitle:
      'Interactive academic calculator website where students add courses, assign credit weights, switch letter grades, and see weighted GPA calculate live.',
    primaryCta: 'Calculate Semester GPA',
    navLinks: ['GPA Calculator', 'Target Planner', 'Grade Scale', 'FAQ'],
    theme: {
      bg: '#EFF5F1',
      surface: '#FFFFFF',
      accent: '#144532',
      accentText: '#FFFFFF',
      text: '#102119',
      muted: '#4C6257',
      border: 'rgba(16, 33, 25, 0.12)',
      isDark: false,
    },
    highlightMetrics: [
      { label: 'Scale', value: '10.0 Pt' },
      { label: 'Credit Weights', value: 'Live' },
      { label: 'Accuracy', value: '0.01 GPA' },
    ],
    testimonial: {
      quote:
        'Checking how 4-credit core papers weigh against 2-credit labs helped me prioritize my finals study hours.',
      author: 'Tanvi Gupta',
      role: 'B.Tech 3rd Year',
    },
    footerNote: 'Supports 10-point and custom university credit-grade tables',
  },

  'stu-flashcards': {
    packageId: 'stu-flashcards',
    categoryId: 'student',
    brandName: 'RecallCard Decks',
    domainSlug: 'recallcard.learn',
    tagline: 'Active Recall Flip-Card & Memory Deck Website',
    heroTitle: 'Master definitions, syntax, and key concepts faster with clean flip-card revision decks.',
    heroSubtitle:
      'Full interactive flashcard website with subject deck switcher, interactive card flip (Question ↔ Answer), confidence marking, and deck progress tracking.',
    primaryCta: 'Flip First Card',
    navLinks: ['Study Decks', 'Active Card', 'Mastery Log', 'Tips'],
    theme: {
      bg: '#1A1410',
      surface: '#261D17',
      accent: '#E0A458',
      accentText: '#1A1410',
      text: '#F7F0E6',
      muted: '#B8A899',
      border: 'rgba(247, 240, 230, 0.14)',
      isDark: true,
    },
    highlightMetrics: [
      { label: 'Decks Included', value: '3 Sample' },
      { label: 'Tap to Flip', value: 'Instant' },
      { label: 'Browser Offline', value: 'Yes' },
    ],
    testimonial: {
      quote:
        'Zero clutter on screen—just the question, tap to flip, mark Got It, and move cleanly to the next concept.',
      author: 'Ishaan Roy',
      role: 'Medical Prep Student',
    },
    footerNote: 'Personal flashcard & active recall revision website',
  },

  // 4. ADDITIONAL SERVICES (7)
  'add-qr-card': {
    packageId: 'add-qr-card',
    categoryId: 'additional',
    brandName: 'Mehta Florals & Gifts',
    domainSlug: 'tapcard.codenest.in/mehta',
    tagline: '₹10 Digital Contact Website & Print-Ready QR Card',
    heroTitle: 'One tap or camera scan connects customers directly to your shop WhatsApp, hours & location.',
    heroSubtitle:
      'Built for non-coders starting at ₹10: customize the shop name, phone, WhatsApp CTA, and greeting below to preview a real mini business card website + scannable QR poster.',
    primaryCta: 'Customize Your ₹10 Card',
    navLinks: ['Digital Card', 'Print QR Standee', 'Share Links', 'Get for ₹10'],
    theme: {
      bg: '#F9F4EC',
      surface: '#FFFFFF',
      accent: '#1B4332',
      accentText: '#F9F4EC',
      text: '#1C1612',
      muted: '#5D5147',
      border: 'rgba(28, 22, 18, 0.14)',
      isDark: false,
    },
    highlightMetrics: [
      { label: 'Starting Price', value: '₹10' },
      { label: 'Tech Skills Needed', value: 'Zero' },
      { label: 'Delivery', value: 'Same Day' },
    ],
    testimonial: {
      quote:
        'I put my ₹10 QR card on the counter and inside wedding boxes—people scan it and message us on WhatsApp right away.',
      author: 'Pooja Mehta',
      role: 'Owner, Mehta Florals & Gifts',
    },
    footerNote: 'Delivered ready to save on your phone, print on stickers, or share on WhatsApp',
  },

  'add-bugfix': {
    packageId: 'add-bugfix',
    categoryId: 'additional',
    brandName: 'FixLab Diagnostics',
    domainSlug: 'fixlab.codenest.in',
    tagline: 'Targeted Bug Repair & Responsive Rescue Showcase',
    heroTitle: 'Broken mobile navbar, overflowing table, or dead submit button? Fixed cleanly in hours.',
    heroSubtitle:
      'Interactive repair website showcasing real-world broken vs repaired layouts—toggle between the Broken Buggy Site and the Clean Repaired Site below.',
    primaryCta: 'Inspect Broken vs Fixed',
    navLinks: ['Live Repair Demo', 'Common Fixes', 'Diagnostic Log', 'Book Fix (₹19)'],
    theme: {
      bg: '#141B17',
      surface: '#1E2822',
      accent: '#E0A458',
      accentText: '#141B17',
      text: '#F4EFE6',
      muted: '#A8B3AB',
      border: 'rgba(244, 239, 230, 0.14)',
      isDark: true,
    },
    highlightMetrics: [
      { label: 'Starting Fee', value: '₹19' },
      { label: 'Turnaround', value: '< 24 hrs' },
      { label: 'Console Errors', value: '0' },
    ],
    testimonial: {
      quote:
        'Our checkout button stopped responding on iPhones. CodeNest traced the CSS overlay overlap and patched it the same evening.',
      author: 'Arjun Sethi',
      role: 'Founder, Sethi Optics',
    },
    footerNote: 'Includes root-cause note + verified build check before delivery',
  },

  'add-feature': {
    packageId: 'add-feature',
    categoryId: 'additional',
    brandName: 'AddonStudio Showcase',
    domainSlug: 'addons.codenest.in',
    tagline: 'Seamless New Features Added to Existing Websites',
    heroTitle: 'Upgrade your existing website with a WhatsApp bar, FAQ accordion, or gallery filter.',
    heroSubtitle:
      'Explore an existing client site and toggle real add-on features ON or OFF live—see how each ₹49 addition blends into an existing design system.',
    primaryCta: 'Toggle Live Add-ons',
    navLinks: ['Live Feature Lab', 'Popular Add-ons', 'Compatibility', 'Order (₹49)'],
    theme: {
      bg: '#F4F1EA',
      surface: '#FFFFFF',
      accent: '#233F32',
      accentText: '#F4F1EA',
      text: '#1D1814',
      muted: '#5E544C',
      border: 'rgba(29, 24, 20, 0.12)',
      isDark: false,
    },
    highlightMetrics: [
      { label: 'Starting Price', value: '₹49' },
      { label: 'Design Match', value: 'Native' },
      { label: 'Delivery', value: '1–2 Days' },
    ],
    testimonial: {
      quote:
        'Adding a searchable FAQ accordion and sticky call bar took one day without changing our existing site look.',
      author: 'Gaurav Khanna',
      role: 'Manager, Oakridge Travels',
    },
    footerNote: 'Compatible with React, Vite, plain HTML/CSS, and static Netlify sites',
  },

  'add-updates': {
    packageId: 'add-updates',
    categoryId: 'additional',
    brandName: 'RefreshLog Studio',
    domainSlug: 'updates.codenest.in',
    tagline: 'Clean Content, Price Table & Package Refresh Service',
    heroTitle: 'Keep prices, seasonal offers, photos, and library versions current without breaking your site.',
    heroSubtitle:
      'Switch between an outdated 2024 storefront view and the freshly updated 2026 version to see how clean ₹19 software & content updates look.',
    primaryCta: 'Compare 2024 vs 2026',
    navLinks: ['Version Compare', 'What Gets Updated', 'Safety Checks', 'Book (₹19)'],
    theme: {
      bg: '#FAF7F0',
      surface: '#FFFFFF',
      accent: '#1E4636',
      accentText: '#FAF7F0',
      text: '#1C1612',
      muted: '#5F5347',
      border: 'rgba(28, 22, 18, 0.12)',
      isDark: false,
    },
    highlightMetrics: [
      { label: 'Update Fee', value: '₹19' },
      { label: 'Build Verified', value: 'Always' },
      { label: 'Zero Downtime', value: 'Yes' },
    ],
    testimonial: {
      quote:
        'Every Diwali and New Year we send our updated menu rates—everything goes live cleanly within hours.',
      author: 'Radhika Kapoor',
      role: 'Founder, Saffron Tiffins',
    },
    footerNote: 'Safe text, price, photo, and dependency updates verified before push',
  },

  'add-maintenance': {
    packageId: 'add-maintenance',
    categoryId: 'additional',
    brandName: 'CareDesk Monitor',
    domainSlug: 'caredesk.codenest.in',
    tagline: 'Reliable Website Upkeep, Link Audits & Mobile Checks',
    heroTitle: 'Ensure every link, form, image, and mobile layout on your website stays sharp year-round.',
    heroSubtitle:
      'Interactive maintenance portal showcasing a maintained small-business website plus a live clickable Website Health Checklist simulator.',
    primaryCta: 'Run Sample Check',
    navLinks: ['Health Checklist', 'Maintained Site', 'Monthly Scope', 'Book (₹49)'],
    theme: {
      bg: '#112119',
      surface: '#1A2D23',
      accent: '#7BAE7F',
      accentText: '#0D1A13',
      text: '#F4EFE6',
      muted: '#AEBEB4',
      border: 'rgba(244, 239, 230, 0.14)',
      isDark: true,
    },
    highlightMetrics: [
      { label: 'Audit Checks', value: '6 Core' },
      { label: 'Mobile Baseline', value: '390px' },
      { label: 'Starting At', value: '₹49' },
    ],
    testimonial: {
      quote:
        'Knowing someone verifies our contact form and broken links after every update saves us lost customer leads.',
      author: 'Nikhil Rao',
      role: 'Partner, Rao Legal Associates',
    },
    footerNote: 'Includes broken link checks, mobile layout pass & deployment sync',
  },

  'add-deploy': {
    packageId: 'add-deploy',
    categoryId: 'additional',
    brandName: 'LaunchPad Hosting',
    domainSlug: 'launchpad.codenest.in',
    tagline: 'Zero-Headache GitHub Pages & Netlify Deployment',
    heroTitle: 'Go from local project files to a fast HTTPS live URL with custom domain & routing ready.',
    heroSubtitle:
      'Interactive deployment showcase comparing GitHub Pages and Netlify hosting setups, with live SPA redirect rule & asset-path preview.',
    primaryCta: 'Inspect Hosting Config',
    navLinks: ['Hosting Compare', 'Launch Steps', 'Live URL Preview', 'Setup (₹99)'],
    theme: {
      bg: '#161210',
      surface: '#231B16',
      accent: '#D9A44E',
      accentText: '#161210',
      text: '#F7F1E7',
      muted: '#B9AA9B',
      border: 'rgba(247, 241, 231, 0.14)',
      isDark: true,
    },
    highlightMetrics: [
      { label: 'Hosting Cost', value: '₹0/mo' },
      { label: 'HTTPS SSL', value: 'Included' },
      { label: 'Setup Fee', value: '₹99' },
    ],
    testimonial: {
      quote:
        'Our React site kept showing 404 on refresh until CodeNest configured netlify.toml and relative asset paths properly.',
      author: 'Devansh Kulkarni',
      role: 'Indie Maker',
    },
    footerNote: 'Full GitHub repository push, Netlify build setup & live URL verification',
  },

  'add-seo': {
    packageId: 'add-seo',
    categoryId: 'additional',
    brandName: 'SearchLift Studio',
    domainSlug: 'searchlift.codenest.in',
    tagline: 'Speed, OpenGraph Share Cards & Search Metadata Polish',
    heroTitle: 'Look sharp on Google Search & WhatsApp link previews while cutting page load weight.',
    heroSubtitle:
      'Interactive SEO & Speed polish website—edit any business Page Title and Meta Description below to see the exact live Google snippet and WhatsApp link card.',
    primaryCta: 'Test Search & Share Preview',
    navLinks: ['Live Snippet Lab', 'Audit Checklist', 'Speed Gains', 'Upgrade (₹149)'],
    theme: {
      bg: '#F4F7F4',
      surface: '#FFFFFF',
      accent: '#194A35',
      accentText: '#FFFFFF',
      text: '#122119',
      muted: '#4C6257',
      border: 'rgba(18, 33, 25, 0.12)',
      isDark: false,
    },
    highlightMetrics: [
      { label: 'OpenGraph', value: 'Verified' },
      { label: 'Meta Tags', value: 'Complete' },
      { label: 'Package Fee', value: '₹149' },
    ],
    testimonial: {
      quote:
        'Sharing our website link in WhatsApp groups finally shows a crisp business title, description, and preview card instead of blank text.',
      author: 'Simran Kaur',
      role: 'Owner, Kaur Studio',
    },
    footerNote: 'Semantic headings, OpenGraph cards, alt text & performance audit',
  },
};

export function getTaskExample(packageId: string): TaskExampleSpec {
  return TASK_EXAMPLES[packageId] ?? TASK_EXAMPLES['web-multipage'];
}
