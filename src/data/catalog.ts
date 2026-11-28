export type ServiceCategoryId =
  | 'websites'
  | 'software'
  | 'student'
  | 'additional';

export type ExamplePreviewKind = 'website' | 'software' | 'student' | 'qr';

export interface ServicePackage {
  id: string;
  index: number;
  categoryId: ServiceCategoryId;
  name: string;
  priceDisplay: string;
  turnaround: string;
  summary: string;
  deliverables: string[];
  featured?: boolean;
  liveExampleUrl?: string;
}

export interface ServiceCategory {
  id: ServiceCategoryId;
  title: string;
  subtitle: string;
  startingFrom: string;
  previewKind: ExamplePreviewKind;
  qualityStandards: string[];
  packages: ServicePackage[];
}

export interface GalleryItem {
  id: string;
  categoryId: ServiceCategoryId;
  categoryLabel: string;
  title: string;
  startingPrice: string;
  turnaround: string;
  summary: string;
  highlights: string[];
  recommendedPackageId: string;
  imageKey:
    | 'web'
    | 'software'
    | 'student'
    | 'maintenance'
    | 'businessSuite'
    | 'quizSuite';
  featuredSpan?: boolean;
}

export const CODENEST_CONTACT = {
  brand: 'CodeNest',
  tagline: 'Ideas into Applications',
  subTagline: 'Your Ideas, Our Code!',
  motto: 'Build · Learn · Grow',
  phoneDisplay: '+91 90022 11562',
  phoneHref: 'tel:+919002211562',
  whatsappDigits: '919002211562',
  whatsappDisplayNote: "Let's Bring Your Ideas to Life!",
};

export const VALUE_COMMITMENTS = [
  {
    id: 'delivery',
    title: 'Fast Delivery',
    detail: 'On Time, Always — clear milestones from day one.',
  },
  {
    id: 'support',
    title: 'Reliable Support',
    detail: "I'm Here to Help — direct answers and clean handoff.",
  },
  {
    id: 'pricing',
    title: 'Affordable Prices',
    detail: 'Great Value — honest starting rates with zero bloat.',
  },
];

export interface StudioLaw {
  id: string;
  index: string;
  title: string;
  summary: string;
}

export const POLICY_NOTES = [
  'Prices are starting rates and may vary based on complexity.',
  'Apps built by CodeNest and publicly published are subject to royalties or a prior commercial license.',
  'Domain and hosting charges extra.',
  'Educational tools are for learning and not for completing assignments.',
];

export const STUDIO_LAWS: StudioLaw[] = [
  {
    id: 'law-royalties',
    index: '01',
    title: 'Published App Royalties',
    summary:
      'If any application, software tool, or web product created by CodeNest is publicly published, distributed, or monetized, ongoing royalties or an agreed commercial publishing license must be settled prior to release.',
  },
  {
    id: 'law-scope',
    index: '02',
    title: 'Starting Rates & Approved Scope',
    summary:
      'Listed prices cover standard starting builds. Additional modules, API integrations, urgent timelines, or extra pages are quoted transparently before work begins.',
  },
  {
    id: 'law-hosting',
    index: '03',
    title: 'Domains, Stores & Hosting Accounts',
    summary:
      'Third-party custom domain names, paid cloud hosting plans, or app-store developer registration fees remain the client’s responsibility directly with each provider.',
  },
  {
    id: 'law-revisions',
    index: '04',
    title: 'Revisions & Code Handover',
    summary:
      'Every project includes two focused layout and copy refinement rounds prior to final handover. Unlicensed resale or template redistribution is prohibited.',
  },
  {
    id: 'law-academic',
    index: '05',
    title: 'Educational Integrity Rule',
    summary:
      'Student applications (timetables, study planners, flashcards, GPA trackers, and quiz tools) are built strictly for personal study and self-revision—never for submitting academic assignments.',
  },
  {
    id: 'law-support',
    index: '06',
    title: 'Post-Delivery Support Window',
    summary:
      'Delivered builds include 7 days of complimentary bug checks and launch guidance via +91 90022 11562 for issues within the original agreed scope.',
  },
];

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: 'websites',
    title: 'Website Development',
    subtitle: 'Build Your Online Presence!',
    startingFrom: '₹99',
    previewKind: 'website',
    qualityStandards: [
      'Responsive desktop & mobile layouts verified across screen widths',
      'Clean semantic HTML, fast asset loading & SEO metadata',
      'Direct WhatsApp/call CTAs & zero-config Netlify / GitHub deployment',
    ],
    packages: [
      {
        id: 'web-onepage',
        index: 1,
        categoryId: 'websites',
        name: 'Basic One-page Website',
        priceDisplay: '₹99',
        turnaround: '2–3 days',
        summary:
          'Clean, mobile-ready single-page site for local shops, events, or quick launches.',
        deliverables: [
          'Responsive single-page layout',
          'Direct WhatsApp & call button integration',
          'GitHub Pages or Netlify deployment ready',
        ],
      },
      {
        id: 'web-portfolio',
        index: 2,
        categoryId: 'websites',
        name: 'Personal Portfolio Website',
        priceDisplay: '₹199',
        turnaround: '3–4 days',
        summary:
          'Refined personal showcase highlighting your projects, resume, and contact channels.',
        deliverables: [
          'Project gallery & filterable showcase',
          'Validated contact inquiry form',
          'Custom typography & SEO metadata',
        ],
        featured: true,
      },
      {
        id: 'web-multipage',
        index: 3,
        categoryId: 'websites',
        name: 'Multi-page Website',
        priceDisplay: '₹499',
        turnaround: '5–7 days',
        summary:
          'Structured multi-section business website with service pages, gallery, and lead capture.',
        deliverables: [
          'Up to 5 tailored pages or views',
          'Service showcase, pricing table & contact flow',
          'Performance tuning & static hosting setup',
        ],
        featured: true,
      },
      {
        id: 'web-custom',
        index: 4,
        categoryId: 'websites',
        name: 'Website Customization',
        priceDisplay: '₹99+',
        turnaround: '1–3 days',
        summary:
          'Layout refreshes, speed improvements, new sections, or styling upgrades on existing sites.',
        deliverables: [
          'Visual & responsive layout polish',
          'New form, gallery, or CTA blocks',
          'Clean code cleanup for easy maintenance',
        ],
      },
      {
        id: 'web-booking',
        index: 5,
        categoryId: 'websites',
        name: 'Booking & Appointment Website',
        priceDisplay: '₹699',
        turnaround: '5–8 days',
        summary:
          'Service showcase with time-slot selection and instant WhatsApp or email booking requests.',
        deliverables: [
          'Service & pricing breakdown with slot picker',
          'Validated booking request form',
          'Instant WhatsApp summary dispatch',
        ],
      },
      {
        id: 'web-ecommerce',
        index: 6,
        categoryId: 'websites',
        name: 'E-Commerce Storefront & Catalog',
        priceDisplay: '₹899 – ₹1,499',
        turnaround: '7–12 days',
        summary:
          'Full product catalog with category filters, cart drawer, and direct WhatsApp or inquiry order flow.',
        deliverables: [
          'Searchable & filterable product catalog',
          'Interactive shopping cart & order summary',
          'Mobile-optimized storefront ready for Netlify',
        ],
        featured: true,
      },
    ],
  },
  {
    id: 'software',
    title: 'Custom Software',
    subtitle: 'Get Your Own Software!',
    startingFrom: '₹100',
    previewKind: 'software',
    qualityStandards: [
      'Structured tabular views with instant search & validation',
      'Offline-ready local storage and printable CSV / invoice outputs',
      'Clear workflow handoff with straightforward setup steps',
    ],
    packages: [
      {
        id: 'soft-desktop',
        index: 1,
        categoryId: 'software',
        name: 'Small Desktop Application',
        priceDisplay: '₹100 – ₹200',
        turnaround: '3–5 days',
        summary:
          'Lightweight offline desktop utility tailored to handle repetitive daily workflows.',
        deliverables: [
          'Clean desktop interface',
          'Local data storage & export',
          'Simple setup instructions',
        ],
      },
      {
        id: 'soft-utility',
        index: 2,
        categoryId: 'software',
        name: 'Custom Utility Software',
        priceDisplay: '₹300 – ₹500',
        turnaround: '5–7 days',
        summary:
          'Purpose-built automation, file organizer, billing helper, or data conversion tool.',
        deliverables: [
          'Custom input validation & batch actions',
          'CSV / printable report exports',
          'Guided walkthrough on delivery',
        ],
      },
      {
        id: 'soft-business',
        index: 3,
        categoryId: 'software',
        name: 'Business / School Tool',
        priceDisplay: '₹499 – ₹799',
        turnaround: '7–10 days',
        summary:
          'Structured management tool for inventory, attendance, fee records, or client tracking.',
        deliverables: [
          'Role-friendly clean dashboard layout',
          'Search, filter & record management',
          'Printable summaries & backup export',
        ],
        featured: true,
      },
      {
        id: 'soft-advanced',
        index: 4,
        categoryId: 'software',
        name: 'Advanced Software',
        priceDisplay: '₹799 – ₹1,499',
        turnaround: '10–14 days',
        summary:
          'Multi-module custom application built around your exact business rules and reporting needs.',
        deliverables: [
          'End-to-end custom architecture',
          'Multi-screen workflows & analytics',
          'Post-launch stabilization support',
        ],
      },
      {
        id: 'soft-automation',
        index: 5,
        categoryId: 'software',
        name: 'Spreadsheet & Data Automation Tool',
        priceDisplay: '₹249 – ₹499',
        turnaround: '3–5 days',
        summary:
          'Automated CSV/Excel cleanup, formatting, merging, and summary report generation utility.',
        deliverables: [
          'Batch file processing & validation',
          'Clean CSV / Excel export output',
          'Simple step-by-step usage guide',
        ],
      },
      {
        id: 'soft-billing',
        index: 6,
        categoryId: 'software',
        name: 'Billing & Invoice Generator',
        priceDisplay: '₹399 – ₹699',
        turnaround: '4–7 days',
        summary:
          'Custom invoice creator with item rate memory, tax calculation, customer log, and printable receipts.',
        deliverables: [
          'Custom branded invoice layout',
          'Automatic totals & tax calculations',
          'Printable PDF & local history log',
        ],
      },
    ],
  },
  {
    id: 'student',
    title: 'Student Applications',
    subtitle: 'Study Smart, Learn Better!',
    startingFrom: '₹29',
    previewKind: 'student',
    qualityStandards: [
      'Distraction-free study screens built strictly for personal learning',
      'Instant browser persistence so schedules and decks stay saved',
      'Works cleanly on phones, tablets, and laptops',
    ],
    packages: [
      {
        id: 'stu-timetable',
        index: 1,
        categoryId: 'student',
        name: 'Timetable Generator',
        priceDisplay: '₹29',
        turnaround: '1–2 days',
        summary:
          'Weekly class and revision schedule builder designed for clarity across subjects.',
        deliverables: [
          'Custom subject & slot editor',
          'Color-balanced printable schedule',
          'Instant browser saving',
        ],
        featured: true,
      },
      {
        id: 'stu-homework',
        index: 2,
        categoryId: 'student',
        name: 'Homework Tracker',
        priceDisplay: '₹49',
        turnaround: '2–3 days',
        summary:
          'Keep subjects, deadlines, and revision checklists organized in one calm workspace.',
        deliverables: [
          'Subject filter & priority sorting',
          'Completion progress summary',
          'Mobile & desktop friendly layout',
        ],
      },
      {
        id: 'stu-mcq',
        index: 3,
        categoryId: 'student',
        name: 'MCQ Quiz Application',
        priceDisplay: '₹49',
        turnaround: '2–3 days',
        summary:
          'Interactive self-testing quiz tool with instant score review for exam practice.',
        deliverables: [
          'Timed or untimed practice mode',
          'Instant answer key & review breakdown',
          'Easy question-bank updates',
        ],
      },
      {
        id: 'stu-planner',
        index: 4,
        categoryId: 'student',
        name: 'Study Planner',
        priceDisplay: '₹49',
        turnaround: '2–3 days',
        summary:
          'Goal-oriented study companion for tracking syllabus chapters and daily focus blocks.',
        deliverables: [
          'Daily & weekly target tracker',
          'Topic mastery checklist',
          'Clean distraction-free interface',
        ],
      },
      {
        id: 'stu-gpa',
        index: 5,
        categoryId: 'student',
        name: 'Exam Score & GPA Tracker',
        priceDisplay: '₹39',
        turnaround: '1–2 days',
        summary:
          'Semester grade calculator and target score planner to keep academic goals clear.',
        deliverables: [
          'Weighted credit & GPA calculator',
          'Subject target simulator',
          'Clean mobile & desktop view',
        ],
      },
      {
        id: 'stu-flashcards',
        index: 6,
        categoryId: 'student',
        name: 'Flashcard & Revision Deck App',
        priceDisplay: '₹59',
        turnaround: '2–3 days',
        summary:
          'Interactive flip-card study tool with subject decks and self-paced memory check rounds.',
        deliverables: [
          'Custom question & answer card decks',
          'Confidence tracking per topic',
          'Works offline in any modern browser',
        ],
      },
    ],
  },
  {
    id: 'additional',
    title: 'Additional Services',
    subtitle: 'Extra Help, Extra Features!',
    startingFrom: '₹10',
    previewKind: 'qr',
    qualityStandards: [
      'Same-day turnaround on ₹10 QR contact cards & quick fixes',
      'Tested build verification before handoff on GitHub or Netlify',
      'Clear summary of every change or live link delivered',
    ],
    packages: [
      {
        id: 'add-qr-card',
        index: 1,
        categoryId: 'additional',
        name: 'Custom QR Code & Contact Card',
        priceDisplay: '₹10',
        turnaround: 'Same day',
        summary:
          'Scannable QR code and mini contact card for your WhatsApp, shop, or social links—no website or tech skills needed.',
        deliverables: [
          'Custom scannable QR image ready to print or share',
          'Direct WhatsApp, Instagram, or location link built in',
          'Delivered ready to save and share on your phone',
        ],
      },
      {
        id: 'add-bugfix',
        index: 2,
        categoryId: 'additional',
        name: 'Bug Fixing',
        priceDisplay: '₹19',
        turnaround: 'Same day – 24h',
        summary:
          'Targeted diagnosis and repair for broken layouts, console errors, or script glitches.',
        deliverables: [
          'Root-cause inspection',
          'Clean verified fix',
          'Summary of what changed',
        ],
      },
      {
        id: 'add-feature',
        index: 3,
        categoryId: 'additional',
        name: 'Small Feature Addition',
        priceDisplay: '₹49',
        turnaround: '1–2 days',
        summary:
          'Add a contact form, gallery filter, WhatsApp button, or new section to your existing project.',
        deliverables: [
          'Seamless match with existing design',
          'Responsive & tested behavior',
          'Clean documented update',
        ],
      },
      {
        id: 'add-updates',
        index: 4,
        categoryId: 'additional',
        name: 'Software Updates',
        priceDisplay: '₹19',
        turnaround: '1–2 days',
        summary:
          'Refresh copy, pricing tables, assets, or package dependencies without breaking your build.',
        deliverables: [
          'Updated content & assets',
          'Build verification check',
          'Ready-to-deploy bundle',
        ],
      },
      {
        id: 'add-maintenance',
        index: 5,
        categoryId: 'additional',
        name: 'Website Maintenance',
        priceDisplay: '₹49',
        turnaround: 'Ongoing / On-demand',
        summary:
          'Reliable upkeep, layout checks, and quick content updates so your site stays sharp.',
        deliverables: [
          'Broken link & asset verification',
          'Mobile responsiveness checks',
          'GitHub / Netlify deployment check',
        ],
      },
      {
        id: 'add-deploy',
        index: 6,
        categoryId: 'additional',
        name: 'GitHub & Netlify Deployment Setup',
        priceDisplay: '₹99',
        turnaround: '1 day',
        summary:
          'Complete repository setup, production build configuration, and live publishing on GitHub Pages or Netlify.',
        deliverables: [
          'Clean build & routing config',
          'Live URL deployment & verification',
          'Custom domain connection guidance',
        ],
      },
      {
        id: 'add-seo',
        index: 7,
        categoryId: 'additional',
        name: 'Speed & SEO Polish Package',
        priceDisplay: '₹149',
        turnaround: '1–2 days',
        summary:
          'Audit and upgrade page load speed, mobile layout polish, OpenGraph share cards, and search metadata.',
        deliverables: [
          'Meta tags, OpenGraph & social preview setup',
          'Asset & layout performance cleanup',
          'Accessibility & mobile responsiveness pass',
        ],
      },
    ],
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-web-business',
    categoryId: 'websites',
    categoryLabel: 'Website Development',
    title: 'Editorial Business & Portfolio Websites',
    startingPrice: 'From ₹99',
    turnaround: '2–7 days',
    summary:
      'Tailored single-page, portfolio, and multi-page business websites engineered for fast static hosting on GitHub Pages and Netlify.',
    highlights: [
      'Basic One-page (₹99), Portfolio (₹199) & Multi-page (₹499)',
      'Booking Websites (₹699) & E-Commerce Catalogs (₹899 – ₹1,499)',
      'Direct WhatsApp & call integration on +91 90022 11562',
    ],
    recommendedPackageId: 'web-multipage',
    imageKey: 'web',
    featuredSpan: true,
  },
  {
    id: 'gal-custom-soft',
    categoryId: 'software',
    categoryLabel: 'Custom Software',
    title: 'Desktop Utilities & Operations Dashboards',
    startingPrice: 'From ₹100',
    turnaround: '3–14 days',
    summary:
      'Dependable desktop applications, billing tools, data automation, and school or small-business software built around your workflow.',
    highlights: [
      'Desktop Apps (₹100 – ₹200) & Data Automation (₹249 – ₹499)',
      'Billing & Invoice Generators (₹399 – ₹699) & Business Tools',
      'Advanced Multi-Module Software (₹799 – ₹1,499)',
    ],
    recommendedPackageId: 'soft-business',
    imageKey: 'software',
  },
  {
    id: 'gal-student-tools',
    categoryId: 'student',
    categoryLabel: 'Student Applications',
    title: 'Timetable, Study Planner & Learning Tools',
    startingPrice: 'From ₹29',
    turnaround: '1–3 days',
    summary:
      'Focused study aids including timetable generators, GPA trackers, flashcards, and MCQ quiz apps built strictly for learning.',
    highlights: [
      'Timetable Generator (₹29) & Exam GPA Tracker (₹39)',
      'Homework Tracker, MCQ Quiz & Study Planner (₹49)',
      'Flashcard & Revision Deck App (₹59)',
    ],
    recommendedPackageId: 'stu-timetable',
    imageKey: 'student',
  },
  {
    id: 'gal-maintenance',
    categoryId: 'additional',
    categoryLabel: 'Additional Services',
    title: 'QR Contact Cards, Fixes & Launch Support',
    startingPrice: 'From ₹10',
    turnaround: 'Same day – 48h',
    summary:
      'Start with a ₹10 custom QR code & contact card anyone can use, or book bug fixes, GitHub/Netlify publishing, and SEO upgrades.',
    highlights: [
      'Custom QR & Contact Card (₹10) — zero tech skills needed',
      'Bug Fixing & Updates (₹19) · Maintenance (₹49)',
      'GitHub/Netlify Launch (₹99) & Speed/SEO Polish (₹149)',
    ],
    recommendedPackageId: 'add-qr-card',
    imageKey: 'maintenance',
    featuredSpan: true,
  },
  {
    id: 'gal-school-tool-blueprint',
    categoryId: 'software',
    categoryLabel: 'Custom Software',
    title: 'School & Small Business Record Suite',
    startingPrice: '₹499 – ₹799',
    turnaround: '7–10 days',
    summary:
      'Clean record-keeping modules for attendance, fee logs, inventory checklists, and printable summaries without bloated subscriptions.',
    highlights: [
      'Structured tabular views with instant search',
      'Export-ready reports for effortless sharing',
      'One-time build fee with clear scope',
    ],
    recommendedPackageId: 'soft-business',
    imageKey: 'businessSuite',
  },
  {
    id: 'gal-mcq-study-blueprint',
    categoryId: 'student',
    categoryLabel: 'Student Applications',
    title: 'Interactive MCQ Quiz & Revision Companion',
    startingPrice: '₹49',
    turnaround: '2–3 days',
    summary:
      'Self-paced practice quizzes with instant feedback and topic tracking to make exam revision measurable and calm.',
    highlights: [
      'Instant answer review & score breakdown',
      'Built strictly as an educational learning aid',
      'Works smoothly on phone, tablet, or laptop',
    ],
    recommendedPackageId: 'stu-mcq',
    imageKey: 'quizSuite',
  },
];
