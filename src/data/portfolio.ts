export interface CaseStudy {
  id: string;
  number: string;
  shortTitle: string;
  title: string;
  organization: string;
  period: string;
  role: string;
  previewImage: string;
  previewAlt: string;
  problem: string;
  solution: string;
  impact: string;
  details: {
    context: string;
    deliverables: string[];
    engineeringHighlights: string[];
    recognition?: string;
    liveUrl?: string;
    repoUrl?: string;
  };
}

export interface TeamCapability {
  title: string;
  summary: string;
  proof: string;
}

export interface ExperienceItem {
  period: string;
  role: string;
  organization: string;
  type: string;
  summary: string;
  outcomes: string[];
  linkLabel?: string;
  linkUrl?: string;
}

export interface AdditionalProject {
  title: string;
  category: string;
  summary: string;
  detail: string;
  repoUrl?: string;
}

export const SITE_META = {
  name: 'Hisyam Santoso',
  role: 'Full Stack Engineer',
  timezone: 'Remote UTC+7',
  location: 'Tangerang, Indonesia',
  email: 'hisyam.s901@gmail.com',
  githubUrl: 'https://github.com/hisyamsz',
  linkedinUrl: 'https://www.linkedin.com/in/hisyam-santoso',
  instagramUrl: 'https://instagram.com/hisyamsz_/',
} as const;

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'libraflow',
    number: '01',
    shortTitle: 'LibraFlow LMS',
    title: 'LibraFlow school library app',
    organization: 'SMK Islamiyah Ciputat (Internship)',
    period: 'Apr to Jun 2026',
    role: 'Full Stack Engineer',
    previewImage: '/assets/plates/stage-preview.png',
    previewAlt:
      'LibraFlow book catalog interface with search, PDF export, Excel import, and availability status',
    problem:
      'Library staff tracked books and loans across scattered spreadsheets and paper ledgers.',
    solution:
      'Built a role-based library app with automated PDF loan reports and Excel batch imports.',
    impact:
      'Moved catalog stock, lending records, and daily reports into one app for school staff.',
    details: {
      context:
        'Built during my Kerja Praktik internship at SMK Islamiyah Ciputat, then published as a containerized public repo. Librarians needed one place to bulk-import student accounts, track stock, calculate overdue fines, and export printable loan reports for school leadership.',
      deliverables: [
        'Role-based workspaces for admins, librarians, and members with protected sessions',
        'Book cataloging, loan status tracking (pending, approved, overdue, returned), and automatic fine calculation',
        'One-click PDF loan history reports and Excel batch member imports for term onboarding',
        'Analytics dashboard and OpenAPI/Swagger endpoint docs',
      ],
      engineeringHighlights: [
        'Written in TypeScript with Next.js, Express, Prisma ORM, and MariaDB',
        'Runs in Docker Compose with GitHub Actions, Vitest, and Playwright tests',
      ],
      liveUrl: 'https://frontend-kp-lac.vercel.app',
      repoUrl: 'https://github.com/hisyamsz/libraflow',
    },
  },
  {
    id: 'smkn6-library',
    number: '02',
    shortTitle: 'SMKN 6 Library · HKI',
    title: 'SMKN 6 South Tangerang library portal',
    organization: 'SMKN 6 Kota Tangerang Selatan (PKM Internship)',
    period: 'Oct 2025 to Jan 2026',
    role: 'Lead Frontend Developer',
    previewImage: '/img/fe-perpustakaan-home.png',
    previewAlt: 'SMKN 6 Kota Tangerang Selatan library web portal home screen',
    problem:
      'Students and staff had no shared catalog to check whether a book was in stock.',
    solution:
      'Led the frontend build for an authenticated library portal with search, lending views, and dashboards.',
    impact:
      'Registered under Indonesian copyright (HKI/DJKI) and handed over to SMKN 6 Kota Tangerang Selatan.',
    details: {
      context:
        'Built during a PKM internship at SMKN 6 Kota Tangerang Selatan. Non-technical staff and students across departments needed to search titles and record loans without training.',
      deliverables: [
        'Book inventory forms, category filters, and catalog search',
        'Loan and return tracking views with a summary dashboard',
        'Form validation and protected admin sessions',
      ],
      engineeringHighlights: [
        'Built with Next.js App Router, React 19, TypeScript, TanStack Query, React Hook Form, Yup, and NextAuth',
        'Registered with the Indonesian Directorate General of Intellectual Property (HKI/DJKI)',
      ],
      recognition: 'Registered intellectual property (HKI/DJKI)',
      repoUrl: 'https://github.com/hisyamsz/fe-perpustakaan',
    },
  },
  {
    id: 'tixin',
    number: '03',
    shortTitle: 'Tixin Ticketing',
    title: 'Tixin event ticket booking',
    organization: 'WPU Full-Stack Capstone (Certified)',
    period: 'Sep 2025',
    role: 'Full Stack Developer',
    previewImage: '/img/tixin-preview.png',
    previewAlt: 'Tixin event discovery and ticket booking web interface',
    problem:
      'Event organizers needed one checkout flow linking ticket tiers, payment checks, and email receipts.',
    solution:
      'Built a full-stack ticketing app with Midtrans checkout, confirmation emails, and an organizer dashboard.',
    impact:
      'Connects event listings, Midtrans payment webhooks, and emailed tickets in one flow.',
    details: {
      context:
        'Capstone project for the WPU MERN Stack certification. Covered payment callbacks, multi-tier ticket pricing, image uploads, and automated email receipts.',
      deliverables: [
        'Event catalog with multi-tier ticket pricing and Midtrans checkout',
        'Automated email confirmations sent through Nodemailer and Zoho SMTP',
        'Organizer dashboard, Cloudinary image uploads, and Swagger API docs',
      ],
      engineeringHighlights: [
        'Built with Next.js, React 19, TypeScript, Express, MongoDB/Mongoose, JWT, and NextAuth',
      ],
      liveUrl: 'https://fe-tixin-teal.vercel.app',
      repoUrl: 'https://github.com/hisyamsz/fe-tixin',
    },
  },
  {
    id: 'realtime-pos',
    number: '04',
    shortTitle: 'Realtime POS',
    title: 'Realtime point-of-sale and menu app',
    organization: 'Personal project',
    period: '2025 to 2026',
    role: 'Full Stack Developer',
    previewImage: '/img/realtime-pos-preview.png',
    previewAlt:
      'Realtime POS admin dashboard with menu catalog, prices, and staff access controls',
    problem:
      'Cafe and retail staff deal with outdated menus when prices or stock change across devices.',
    solution:
      'Built a multi-role POS and menu app with live Supabase sync and cloud image uploads.',
    impact:
      'Keeps menu items, prices, and staff permissions synced across open browser sessions.',
    details: {
      context:
        'Personal project testing live data sync between back-office menu edits and counter screens.',
      deliverables: [
        'Role-based admin screens for menu items, staff accounts, and image uploads',
        'Server-validated forms, drag-and-drop image handling, and live table filters',
        'SQL migration scripts separating client, server, and auth state',
      ],
      engineeringHighlights: [
        'Built with Next.js 15 App Router, React 19, TypeScript, Supabase, TanStack Query, Zustand, and Zod',
      ],
      repoUrl: 'https://github.com/hisyamsz/realtime-pos-app',
    },
  },
];

export const TEAM_CAPABILITIES: TeamCapability[] = [
  {
    title: 'Specs before code',
    summary:
      'I write down data schemas, API contracts, and edge cases before touching source code.',
    proof:
      'Splitting each spec into small, isolated tasks prevents rework and keeps scope clear for the team.',
  },
  {
    title: 'Safe backend and data logic',
    summary:
      'I check API routes and queries for N+1 lookups, sensitive field leaks, missing input validation, and race conditions.',
    proof:
      'I wrap concurrent writes in database transactions and gate every edit with type checks and linting.',
  },
  {
    title: 'Disciplined AI coding workflow',
    summary:
      'I direct coding agents with scoped specs, strict stop conditions, and critical assumption checks.',
    proof:
      'I verify architecture and edge cases myself, then run type checks and linters on every diff before merging.',
  },
  {
    title: 'Simple code and async handoffs',
    summary:
      'I run a second review pass to cut bloat and unnecessary abstractions before opening a pull request.',
    proof:
      'Small conventional commits, clear PR notes, and UTC+7 overlap make remote reviews straightforward.',
  },
];

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    period: 'Apr to Jun 2026',
    role: 'Full Stack Engineer (Kerja Praktik)',
    organization: 'SMK Islamiyah Ciputat',
    type: 'Internship',
    summary:
      "Built the database schema, role-based access, automated PDF reports, and Excel batch onboarding for the school's library app.",
    outcomes: [
      'Replaced manual circulation logs with role-scoped cataloging, overdue tracking, and fine calculation',
      'Added automated PDF loan summaries, Excel batch import and export, and analytics charts',
      'Published the standalone public edition (LibraFlow) with Docker Compose and Swagger API docs',
    ],
    linkLabel: 'View LibraFlow repo',
    linkUrl: 'https://github.com/hisyamsz/libraflow',
  },
  {
    period: 'Oct 2025 to Jan 2026',
    role: 'Lead Frontend Developer (PKM)',
    organization: 'SMKN 6 Kota Tangerang Selatan',
    type: 'Internship',
    summary:
      "Led frontend development for the school's library administration portal, registered under Indonesian copyright (HKI/DJKI).",
    outcomes: [
      'Built responsive catalog search, inventory forms, and loan tracking screens',
      'Added validated administrative forms and session-protected staff routes',
      'Registered the completed application under HKI/DJKI copyright',
    ],
    linkLabel: 'View repository',
    linkUrl: 'https://github.com/hisyamsz/fe-perpustakaan',
  },
];

export const ADDITIONAL_WORK: AdditionalProject[] = [
  {
    title: 'Go HTTP API with middleware and tests',
    category: 'Backend',
    summary:
      'Dockerized Go web service using standard-library routing, JSON middleware, and handler tests.',
    detail:
      'Splits code into routes, controllers, logging and JSON middleware, and unit tests, running through Docker Compose.',
  },
  {
    title: 'Civic population relational database',
    category: 'Database engineering',
    summary:
      'Normalized population and neighborhood administration schema with SQL triggers, stored procedures, and seed scripts.',
    detail:
      'Written for MySQL/MariaDB and SQL Server to model regional hierarchies, household records, and automatic status updates when neighborhood officials rotate.',
  },
  {
    title: 'Astro markdown technical blog',
    category: 'Static web',
    summary:
      'Static Markdown blog built with Astro for fast page loads and clean SEO metadata without client-side framework overhead.',
    detail:
      'Published as a standalone static site using Astro content collections and responsive layouts.',
    repoUrl: 'https://github.com/hisyamsz/astro-blog',
  },
];

export const CREDENTIALS = [
  {
    title: 'Informatics Engineering (B.Sc. student)',
    issuer: 'Universitas Pamulang',
    detail:
      'Undergraduate coursework in software engineering, web development, and relational databases.',
  },
  {
    title: 'MERN Stack capstone certification',
    issuer: 'WPU Course, Sep 2025',
    detail:
      'Credential ID RTOEIKKS. Covers full-stack event ticketing and Midtrans payment integration.',
  },
  {
    title: 'Astro.js static sites and JavaScript track',
    issuer: 'CODEPOLITAN, 2023 to 2025',
    detail:
      'Credential ID VUTS6L5. Covers Astro static sites and JavaScript Async, DOM, OOP, and Modules.',
  },
  {
    title: 'JavaScript Algorithms and Data Structures',
    issuer: 'freeCodeCamp, Jan 2024',
    detail:
      'Algorithmic problem solving and core data structures in JavaScript.',
  },
];
