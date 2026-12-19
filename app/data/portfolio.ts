export type ProjectCategory = "All" | "Fullstack" | "Systems & Fintech" | "Frontend & Tools";

export interface PortfolioProject {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, "All">;
  badge: string;
  summary: string;
  highlights: string[];
  stack: string[];
  year: string;
  repoUrl: string;
  liveUrl?: string;
  previewType: "drone" | "ledger" | "wedding" | "extension" | "erp" | "finance" | "gallery";
}

export interface TimelineItem {
  year: string;
  isCurrent?: boolean;
  title: string;
  subtitle: string;
  desc: string;
  tags: string[];
}

export const PROFILE = {
  name: "Agung Nurdiansyah",
  alias: "Yasya",
  role: "Fullstack Web Developer",
  shortBio:
    "Fullstack Web Developer, IT Support & Client Trainer based in Cimahi, Indonesia — turning real operational problems into fast, reliable web systems and clean user interfaces.",
  heroIntro:
    "I'm Agung (Yasya) — a Fullstack Developer building practical web platforms, financial & operational dashboards, and clean interfaces that pair engineering clarity with thoughtful design.",
  heroSubtext:
    "From multi-branch Laravel & Inertia systems to interactive Next.js interfaces and Chromium tools, I focus on software that teams and end-users actually enjoy using.",
  location: "Cimahi, Indonesia",
  fullLocation: "Cimahi Tengah, Kota Cimahi, Jawa Barat",
  country: "Indonesia",
  timezone: "Asia/Jakarta",
  timezoneLabel: "WIB (UTC+7)",
  email: "nurdiansyahagung385@gmail.com",
  website: "https://www.iyansea-devcode.space",
  websiteLabel: "iyansea-devcode.space",
  githubUsername: "nurdiansyahagung10",
  yearsOfExperience: 3,
  projectsCompleted: 48,
  educationScore: "87.66",
  typingSpeedWpm: 112,
  languages: ["Indonesian (Native / Fluent)", "English (D3 POLBAN · Professional Working)"],
  certifications: [
    "LSP (Professional Certification Institute) — Software Engineering",
    "Dicoding Indonesia — Backend & Web Development",
    "AWS — Cloud & Fundamentals Certification",
  ],
  marqueeRoles: [
    "FULLSTACK DEVELOPER",
    "SYSTEM & WEB ENGINEER",
    "UI & GRAPHIC DESIGNER",
  ],
  socials: {
    github: "https://github.com/nurdiansyahagung10",
    email: "mailto:nurdiansyahagung385@gmail.com",
    linkedin: "https://www.linkedin.com/search/results/all/?keywords=Agung%20Nurdiansyah",
    instagram: "https://www.instagram.com/i_yansea",
  },
} as const;

export const PROJECTS: PortfolioProject[] = [
  {
    id: "drone-location-tracker",
    title: "Drone Telemetry & Safe-Zone Tracker",
    category: "Fullstack",
    badge: "GIS & Telemetry",
    summary:
      "Real-time drone location tracking and geofencing dashboard featuring live telemetry monitoring, interactive Leaflet safe-zone drawing, device configuration, and 2FA security.",
    highlights: [
      "Interactive geofence polygon/radius safe-zone editor built with React Leaflet & Leaflet Draw",
      "Real-time device telemetry visualization powered by Inertia.js v3, React 19, and Recharts",
      "Hardened authentication & two-factor security flow via Laravel Fortify",
    ],
    stack: ["LARAVEL", "INERTIA.JS", "REACT 19", "TYPESCRIPT", "LEAFLET", "TAILWIND V4"],
    year: "2026",
    repoUrl: "https://github.com/nurdiansyahagung10/dashboard-drone-location-tracker",
    previewType: "drone",
  },
  {
    id: "cash-class-management",
    title: "Class Cash & Verifiable Ledger System",
    category: "Systems & Fintech",
    badge: "Fintech & Treasury",
    summary:
      "Transparent organization & class treasury platform equipped with dynamic QRIS payment generation, cryptographic ledger anchoring, Notion workspace sync, and automated PDF financial reports.",
    highlights: [
      "Dynamic QRIS generation & QR decoder workflow for frictionless member dues collection",
      "Tamper-evident ledger verification commands with automated Notion database synchronization",
      "Role-based treasury dashboard, public transparency API v1, and DomPDF financial statements",
    ],
    stack: ["LARAVEL", "LIVEWIRE", "PHP 8.3", "DYNAMIC QRIS", "REST API", "DOMPDF"],
    year: "2026",
    repoUrl: "https://github.com/nurdiansyahagung10/cash_class_management",
    previewType: "ledger",
  },
  {
    id: "wedding-rsvp-dashboard",
    title: "Wedding Invitation & RSVP Analytics",
    category: "Fullstack",
    badge: "Event Platform",
    summary:
      "Digital wedding invitation and guest management suite backed by a Filament admin panel with live attendance trends, guest category breakdowns, and geographic insights.",
    highlights: [
      "Custom Filament admin widgets tracking RSVP conversion trends, categories, and guest locations",
      "Personalized digital invitation experience paired with instant RSVP confirmation flow",
      "Responsive editorial layout deployed with companion lightweight frontend templates",
    ],
    stack: ["LARAVEL", "FILAMENT", "TAILWIND CSS", "BLADE", "MYSQL"],
    year: "2026",
    repoUrl: "https://github.com/nurdiansyahagung10/wedding_rspv_with_dashboard",
    liveUrl: "https://wedding-rspv.vercel.app",
    previewType: "wedding",
  },
  {
    id: "instagram-unfollowed-extension",
    title: "Instagram Relationship Analyzer (Notion UI)",
    category: "Frontend & Tools",
    badge: "Browser Extension",
    summary:
      "Chromium Manifest V3 extension designed with a clean Notion workspace aesthetic to detect unfollowers, fans, and mutuals locally via IndexedDB with adaptive rate-limit protection.",
    highlights: [
      "3-tier dynamic scan speed modes (Fast, Balanced, Safe) with automatic HTTP 429 cooldown recovery",
      "Client-side IndexedDB storage supporting tens of thousands of accounts without 5MB localStorage limits",
      "Whitelist management, instant search/sort, and one-click CSV/JSON export in Light & Dark modes",
    ],
    stack: ["JAVASCRIPT", "MANIFEST V3", "INDEXEDDB", "NOTION DESIGN", "CSS3"],
    year: "2026",
    repoUrl: "https://github.com/nurdiansyahagung10/extension-instagram-check-unfollowed",
    previewType: "extension",
  },
  {
    id: "koperasi-erp",
    title: "Multi-Branch Cooperative & Loan ERP",
    category: "Systems & Fintech",
    badge: "Enterprise System",
    summary:
      "Multi-office cooperative and microfinance management system coordinating head office, branch offices, field officer (PDL) resorts, loan applications, credit dropping, and advance payments.",
    highlights: [
      "Hierarchical multi-branch architecture spanning Head Office, Branches, Resorts, and PDL officers",
      "End-to-end loan lifecycle tracking from member application to credit dropping & repayment",
      "Secured REST API endpoints with custom token expiration middleware for field operations",
    ],
    stack: ["LARAVEL", "PHP", "REST API", "MYSQL", "TOKEN AUTH"],
    year: "2025",
    repoUrl: "https://github.com/nurdiansyahagung10/koperasi_app",
    previewType: "erp",
  },
  {
    id: "financial-self-awareness",
    title: "FSA — Financial Self-Awareness App",
    category: "Systems & Fintech",
    badge: "Personal Finance",
    summary:
      "Personal cashflow web application built to cultivate mindful spending habits through structured income/expense tracking, custom categories, and automated weekly financial summaries.",
    highlights: [
      "Dedicated income & outcome ledgers with customizable spending categories",
      "Automated weekly summary aggregation to surface spending patterns clearly",
      "Clean authenticated dashboard focused on fast daily entry on mobile and desktop",
    ],
    stack: ["LARAVEL", "BLADE", "TAILWIND CSS", "PHP", "MYSQL"],
    year: "2026",
    repoUrl: "https://github.com/nurdiansyahagung10/fsa",
    previewType: "finance",
  },
  {
    id: "fullstack-cloud-gallery",
    title: "Decoupled Fullstack Cloud Gallery",
    category: "Frontend & Tools",
    badge: "Headless Web",
    summary:
      "Headless media management and gallery platform pairing a stateless Laravel REST API backend with a fast Next.js & TypeScript client interface.",
    highlights: [
      "Clean separation of concerns between Laravel API endpoints and Next.js App Router frontend",
      "Responsive masonry-style media browsing with fast client transitions",
      "Reusable paginated table & UI patterns extracted into standalone frontend modules",
    ],
    stack: ["NEXT.JS", "TYPESCRIPT", "LARAVEL API", "TAILWIND CSS", "VERCEL"],
    year: "2024",
    repoUrl: "https://github.com/nurdiansyahagung10/nextjs_gallery_client",
    liveUrl: "https://laravel-gallery-api.vercel.app",
    previewType: "gallery",
  },
];

export const TIMELINE: TimelineItem[] = [
  {
    year: "Present",
    isCurrent: true,
    title: "Politeknik Negeri Bandung (POLBAN)",
    subtitle: "Student — D3 Bahasa Inggris (English Department)",
    desc: "Currently pursuing a D3 degree in English at Politeknik Negeri Bandung, strengthening professional communication, technical writing, and international collaboration skills alongside fullstack engineering.",
    tags: ["POLBAN", "D3 Bahasa Inggris", "Higher Education"],
  },
  {
    year: "2024 — 2026",
    title: "PT Indiga Nusa Digitama (TokowebID)",
    subtitle: "Full-Stack Developer, IT Support & Client Relations",
    desc: "Developed and maintained web and Android applications, built workflow automation to reduce repetitive manual operations, managed databases and integrations, and worked directly with clients on troubleshooting, requirements, and system training.",
    tags: ["Web & Android", "System Automation", "Client Relations"],
  },
  {
    year: "2022 — Present",
    isCurrent: true,
    title: "Independent & Freelance",
    subtitle: "Full-Stack Web Developer & Visual Designer",
    desc: "Designing and shipping custom web platforms, digital wedding RSVP dashboards, financial ledgers, landing pages, copywriting, and brand visuals tailored to real client workflows.",
    tags: ["Laravel", "Next.js", "UI & Brand Design"],
  },
  {
    year: "2023",
    title: "PT ForIT Asta Solusindo (sekolahan.id)",
    subtitle: "Web Developer Intern",
    desc: "Developed backend and database modules for an online marketplace web platform using Python and Django, collaborating directly with the engineering team to deliver sprint requirements.",
    tags: ["Python", "Django", "Marketplace"],
  },
  {
    year: "2022 — 2023",
    title: "LKS National Student Competitions (City Level)",
    subtitle: "3rd Place Graphic Design (2022) & Web Technologies Finalist (2023)",
    desc: "Won 3rd place at the 2022 Cimahi city-level Graphic Design Technology competition with an original donut packaging & branding concept, and built a public COVID-19 vaccination information portal for Web Technologies in 2023.",
    tags: ["3rd Place Winner", "Web Technologies", "Packaging Design"],
  },
  {
    year: "2021 — 2024",
    title: "SMK Wiraswasta Cimahi",
    subtitle: "Software Engineering (Rekayasa Perangkat Lunak)",
    desc: "Graduated in Software Engineering with an average score of 87.66, focusing on fullstack web programming, relational database design, algorithms, and applied visual design.",
    tags: ["RPL", "Avg Score 87.66", "Software Engineering"],
  },
];
