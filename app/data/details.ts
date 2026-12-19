export interface ProjectDetail {
  slug: string;
  title: string;
  role: string;
  category: string;
  stack: string[];
  year: string;
  repoUrl?: string;
  isPrivate?: boolean;
  liveUrl?: string;
  image: string;
  bg: string;
  summary: string;
  challenge: string;
  solution: string;
  metrics: {
    label: string;
    value: string;
  }[];
  architecture: string[];
  highlights: string[];
  deliverables: string[];
  gallery: {
    src: string;
    caption: string;
  }[];
}

export interface TimelineDetail {
  slug: string;
  year: string;
  category: string;
  title: string;
  role: string;
  location: string;
  focus: string[];
  desc: string;
  cover: string;
  overview: string;
  responsibilities: string[];
  outcomes: string[];
  tools: string[];
  gallery: {
    src: string;
    caption: string;
  }[];
}

export const PROJECT_DETAILS: ProjectDetail[] = [
  {
    slug: "pixzart-webgl-studio",
    title: "Pixzart Pixel Studio",
    role: "Fullstack · WebGL & MCP AI Tooling",
    category: "Creative Tool & WebGL Engine",
    stack: ["NEXT.JS 16", "PIXIJS V8", "TYPESCRIPT", "MCP SDK", "GIFENC", "VITEST"],
    year: "2026",
    isPrivate: true,
    liveUrl: "https://pixzart.iyansea-devcode.space/login",
    image: "/images/projects/pixzart.png",
    bg: "#EAE6DF",
    summary:
      "All-in-one browser creative studio combining Pixel Art & Animation, Graphic Design, and Presentations — engineered with Next.js 16 and PixiJS v8 WebGL, Google Drive sync, and live Model Context Protocol (MCP) drawing with Claude Code, Gemini, and Codex.",
    challenge:
      "Creators and developers constantly jump between separate tools for pixel sprites, graphic layouts, and slide decks — and none of them expose a clean, real-time MCP bridge so AI agents can draw directly onto the live canvas.",
    solution:
      "Built a unified Next.js 16 + PixiJS v8 studio supporting Pixel Art (multi-frame linked animations + GIF export), Vector/Graphic Design (rulers, snap-to-guides, A4/social artboards), Explore galleries, Light/Dark themes with Google Drive backup, and live MCP agent drawing.",
    metrics: [
      { label: "Creative Modes", value: "Pixel · Design · Slides" },
      { label: "Render Engine", value: "PixiJS v8 WebGL" },
      { label: "AI Collaboration", value: "Live MCP Agent Cursor" },
    ],
    architecture: [
      "Next.js 16 App Router workspace hosting dedicated Pixel Art, Graphic Design, and Presentation canvas editors.",
      "Hardware-accelerated PixiJS v8 WebGL engine with linked multi-frame animation timelines and native GIF/PNG/JPEG export (gifenc, pngjs, jpeg-js).",
      "Model Context Protocol (@modelcontextprotocol/sdk) bridge enabling Claude Code, Gemini, and Codex to build sprites, tilesets, and animations live.",
      "Google OAuth & Google Drive automatic project backup with Light/Dark themes and Vitest automated test coverage.",
    ],
    highlights: [
      "Multi-frame pixel animation studio with artboard linking, frame timing chips, live playback preview, and 1-click GIF export.",
      "Graphic design editor featuring rulers, snap-to-guides, layer management, custom artboard presets, and solid/gradient backgrounds.",
      "Live MCP integration allowing AI coding agents (Claude Code, Gemini, Codex) to draw sprites and tilesets directly on canvas.",
      "Explore artwork gallery, Google Drive auto-backup, and custom Light & Dark pixel-art authentication themes.",
    ],
    deliverables: [
      "Pixel Art & Animation Studio",
      "Vector / Graphic Design Canvas",
      "Live MCP AI Agent Bridge",
      "Google Drive Sync & Explore Hub",
    ],
    gallery: [
      {
        src: "/images/projects/pixzart-4.png",
        caption: "Multi-frame pixel animation studio with live playback & GIF export",
      },
      {
        src: "/images/projects/pixzart.png",
        caption: "Pixzart Home dashboard with templates & MCP agent integration",
      },
      {
        src: "/images/projects/pixzart-5.png",
        caption: "Graphic design editor with rulers, layers, and snap-to-guides",
      },
      {
        src: "/images/projects/pixzart-3.png",
        caption: "Explore gallery showcasing posters, UI shots, and pixel scenes",
      },
    ],
  },
  {
    slug: "focom-ml-ecommerce",
    title: "Focom ML Sentiment Commerce",
    role: "Fullstack · Laravel & Python ML",
    category: "AI-Powered E-Commerce",
    stack: ["LARAVEL", "PYTHON ML", "SENTIMENT AI", "BLADE", "MYSQL"],
    year: "2026",
    isPrivate: true,
    liveUrl: "https://focom.iyansea-devcode.space",
    image: "/images/projects/focom-1.png",
    bg: "#E2E4E1",
    summary:
      "Fullstack e-commerce platform paired with a dedicated Python machine-learning microservice that classifies customer review sentiment, powers review annotation workflows, and feeds live admin sentiment dashboards.",
    challenge:
      "Online merchants accumulate hundreds of unstructured product reviews without knowing which products face recurring quality issues or how customer sentiment shifts over time.",
    solution:
      "Architected a Laravel commerce core (products, categories, orders, customers, reviews) connected to an independent Python ML microservice (datasets + trained models) with dedicated admin Sentiment Dashboard and Review Annotation controllers.",
    metrics: [
      { label: "Architecture", value: "Laravel + Python ML" },
      { label: "Core Intelligence", value: "Sentiment Pipeline" },
      { label: "Feedback Loop", value: "Human Annotation" },
    ],
    architecture: [
      "Laravel monolith managing storefront catalog, customer accounts, orders, and product review ingestion.",
      "Standalone Python ML microservice (ml-service) serving trained sentiment classification models over HTTP.",
      "Admin SentimentDashboardController aggregating positive/neutral/negative signals per product and category.",
      "ReviewAnnotationController enabling admins to correct edge-case predictions and expand labeled datasets.",
    ],
    highlights: [
      "Decoupled Python ML microservice (ml-service) handling automated review sentiment inference.",
      "Admin Sentiment Dashboard visualizing product-level customer sentiment trends in real time.",
      "Human-in-the-loop Review Annotation workflow to refine training datasets and model accuracy.",
      "Complete Laravel commerce backbone covering catalog, checkout orders, customers, and auth.",
    ],
    deliverables: [
      "Laravel E-Commerce Core",
      "Python Sentiment ML Service",
      "Admin Sentiment Dashboard",
      "Review Annotation Pipeline",
    ],
    gallery: [
      {
        src: "/images/projects/focom-3.png",
        caption: "Customer review & ML sentiment analytics dashboard (Positif / Netral / Negatif)",
      },
      {
        src: "/images/projects/focom-2.png",
        caption: "Best-selling fresh produce catalog with live ratings & quick add",
      },
      {
        src: "/images/projects/focom-6.png",
        caption: "Secure checkout with cold-chain & same-day delivery options",
      },
      {
        src: "/images/projects/focom-7.png",
        caption: "Brand story & farm-to-door supply chain page",
      },
    ],
  },
  {
    slug: "ai-chat-service",
    title: "AI Chat Service LLM Agent",
    role: "AI Systems · Node.js & Docker",
    category: "Autonomous AI Infrastructure",
    stack: ["NODE.JS 22", "GEMINI LLM", "DOCKER", "QUEUE ENGINE", "WHATSAPP API"],
    year: "2026",
    isPrivate: true,
    image:
      "/images/placeholder-project.svg",
    bg: "#E6E4E0",
    summary:
      "Containerized autonomous WhatsApp AI chat service built on Node.js 22 and Gemini API, featuring a two-stage LLM pipeline, tiered persona instructions, mid-chat message queuing, and media/voice ingestion.",
    challenge:
      "Naive chatbot wrappers feel robotic, break when users send rapid multi-message bursts, and fail unpredictably without deterministic testing or latency guards.",
    solution:
      "Engineered a two-stage LLM pipeline with tiered persona instructions, human-like typing presence & mid-chat queue coalescing, voice/media ingestion, Docker Compose deployment, and both deterministic and live evaluation suites.",
    metrics: [
      { label: "LLM Topology", value: "Two-Stage Pipeline" },
      { label: "Runtime", value: "Node.js 22 · Docker" },
      { label: "Quality Gate", value: "Deterministic + Eval" },
    ],
    architecture: [
      "Stage 1 routing & guard layer classifying intent, safety boundaries, and emotional context before response generation.",
      "Stage 2 persona synthesis pulling tiered instruction profiles and conversation history from structured storage.",
      "Mid-chat message queue coalescer that batches rapid multi-message bursts and simulates natural typing presence.",
      "Containerized via Dockerfile + Compose alongside offline deterministic tests and live evaluation scripts.",
    ],
    highlights: [
      "Two-stage LLM architecture separating intent/guard routing from final persona-aligned generation.",
      "Mid-chat message queue & realistic presence timing handling rapid multi-message user bursts cleanly.",
      "Multimodal ingestion pipeline supporting images and voice-note responses.",
      "Offline deterministic test runner plus live evaluation suite for response quality & persona stability.",
    ],
    deliverables: [
      "Two-Stage LLM Pipeline",
      "Presence & Queue Engine",
      "Dockerized Node.js 22 Service",
      "Deterministic & Eval Test Harness",
    ],
    gallery: [
      {
        src: "/images/placeholder-project.svg",
        caption: "Two-stage LLM orchestration & persona tiers",
      },
      {
        src: "/images/placeholder-project.svg",
        caption: "Analytics, evaluation harness & queue monitoring",
      },
    ],
  },
  {
    slug: "drone-telemetry-safe-zone",
    title: "Drone Telemetry & Safe-Zone",
    role: "Fullstack · GIS & Telemetry",
    category: "GIS & Telemetry Platform",
    stack: ["LARAVEL", "INERTIA.JS", "REACT 19", "TYPESCRIPT", "LEAFLET", "TAILWIND V4"],
    year: "2026",
    isPrivate: true,
    image: "/images/projects/drone-telemetry-cover.svg",
    bg: "#11100F",
    summary:
      "Real-time drone location tracking and geofencing dashboard featuring live telemetry monitoring, interactive Leaflet safe-zone drawing, device configuration, and two-factor authentication.",
    challenge:
      "Drone operators needed a single operational cockpit to monitor live GPS coordinates, altitude, and battery telemetry while defining custom polygon or radius safe-zones without juggling separate GIS tools.",
    solution:
      "Built a fullstack Laravel + Inertia.js v3 & React 19 telemetry suite integrating React Leaflet and Leaflet Draw for interactive geofence authoring, paired with Recharts telemetry visualizations and Laravel Fortify 2FA security.",
    metrics: [
      { label: "Mapping Stack", value: "React Leaflet GIS" },
      { label: "Frontend Bridge", value: "Inertia v3 · React 19" },
      { label: "Security", value: "Fortify 2FA Auth" },
    ],
    architecture: [
      "Laravel backend storing device registry, GPS telemetry coordinates, and GeoJSON safe-zone polygons.",
      "Inertia.js v3 + React 19 single-page experience eliminating boilerplate REST glue while keeping server-driven routing.",
      "Interactive Leaflet & Leaflet Draw map layer supporting custom polygon and radius geofence editing.",
      "Recharts live telemetry plots paired with Laravel Fortify two-factor operator authentication.",
    ],
    highlights: [
      "Interactive polygon and radius safe-zone geofence editor powered by React Leaflet & Leaflet Draw.",
      "Live device telemetry charts and coordinate monitoring built with React 19, TypeScript, and Recharts.",
      "Hardened operator authentication with two-factor security via Laravel Fortify.",
      "Clean operational dashboard architecture optimized for rapid field monitoring.",
    ],
    deliverables: [
      "Fullstack Web Application",
      "Interactive GIS Geofencing",
      "Telemetry Visualization",
      "2FA Authentication System",
    ],
    gallery: [
      {
        src: "/images/projects/drone-telemetry-cover.svg",
        caption: "Live telemetry & safe-zone command overview",
      },
    ],
  },
  {
    slug: "verifiable-class-ledger",
    title: "Verifiable Class Ledger",
    role: "Fintech · Dynamic QRIS & API",
    category: "Fintech & Treasury System",
    stack: ["LARAVEL", "LIVEWIRE", "PHP 8.3", "DYNAMIC QRIS", "REST API", "DOMPDF"],
    year: "2026",
    isPrivate: true,
    image: "/images/projects/class-ledger-1.png",
    bg: "#E5E2DC",
    summary:
      "Transparent organization and class treasury platform equipped with dynamic QRIS payment generation, tamper-evident ledger verification, Notion workspace sync, and automated PDF financial reports.",
    challenge:
      "Student organizations and class treasurers frequently struggle with manual spreadsheet reconciliation, unclear payment proofs, and lack of public auditability for collected dues.",
    solution:
      "Engineered a Laravel + Livewire treasury system that generates dynamic QRIS payloads per invoice, verifies ledger integrity via cryptographic anchoring commands, syncs records with Notion, and exports structured DomPDF statements.",
    metrics: [
      { label: "Payment Flow", value: "Dynamic QRIS" },
      { label: "Auditability", value: "Verifiable Ledger" },
      { label: "Integrations", value: "Notion + REST v1" },
    ],
    architecture: [
      "Dynamic QRIS generator embedding exact invoice amounts and member references into scannable payloads.",
      "Artisan ledger anchoring commands verifying transaction chain integrity against tampering.",
      "Automated Notion API synchronization mirroring treasury entries for transparent team visibility.",
      "Role-based Livewire dashboard, public transparency REST API v1, and on-demand DomPDF financial statements.",
    ],
    highlights: [
      "Dynamic QRIS generator and QR decoder workflow for frictionless member dues collection.",
      "Tamper-evident ledger verification commands with automated Notion database synchronization.",
      "Role-based treasury dashboard, public transparency REST API v1, and instant DomPDF reports.",
      "Streamlined mobile-friendly payment confirmation flow for members and treasurers.",
    ],
    deliverables: [
      "Dynamic QRIS Engine",
      "Verifiable Financial Ledger",
      "Public Transparency API v1",
      "Automated PDF Statements",
    ],
    gallery: [
      {
        src: "/images/projects/class-ledger-1.png",
        caption: "Treasury dashboard with live cashflow & SHA-256 verifiable ledger status",
      },
      {
        src: "/images/projects/class-ledger-2.png",
        caption: "Payment reports, installment tracking, and PDF/CSV financial exports",
      },
    ],
  },
  {
    slug: "multi-branch-cooperative-erp",
    title: "Multi-Branch Cooperative ERP",
    role: "Systems Architecture & REST API",
    category: "Enterprise Microfinance ERP",
    stack: ["LARAVEL", "PHP", "REST API", "MYSQL", "TOKEN AUTH"],
    year: "2025",
    isPrivate: true,
    image:
      "/images/placeholder-project.svg",
    bg: "#E3E1DC",
    summary:
      "Multi-office cooperative and microfinance management system coordinating head office, branch offices, field officer (PDL) resorts, loan applications, credit dropping, and advance payments.",
    challenge:
      "Microfinance cooperatives operating across multiple branches and field officers needed strict hierarchical visibility and reliable API synchronization for daily loan applications and field collections.",
    solution:
      "Architected a multi-branch Laravel ERP modeling Head Office, Branches, Resorts, and PDL field officers with end-to-end loan lifecycle tracking and secured REST API endpoints with custom token expiration middleware.",
    metrics: [
      { label: "Hierarchy", value: "4-Tier Multi-Branch" },
      { label: "Field Sync", value: "Token-Gated API" },
      { label: "Domain", value: "Microfinance ERP" },
    ],
    architecture: [
      "Hierarchical relational schema modeling Head Office → Branch Offices → Resorts → Field Officers (PDL).",
      "State-tracked loan lifecycle covering member applications, approvals, credit dropping, and advance repayments.",
      "Custom token-expiration middleware securing REST API endpoints consumed by field officer clients.",
      "Branch-scoped reporting queries providing head office with consolidated daily portfolio visibility.",
    ],
    highlights: [
      "Hierarchical multi-branch structure spanning Head Office, Branches, Resorts, and PDL officers.",
      "End-to-end loan lifecycle management from member application to credit dropping and repayment.",
      "Secured REST API endpoints protected by custom token expiration middleware for field operations.",
      "Normalized relational MySQL schema built for multi-office financial reporting.",
    ],
    deliverables: [
      "Multi-Branch ERP Backend",
      "Loan Lifecycle Workflow",
      "Secured Field Officer API",
      "Database Architecture",
    ],
    gallery: [
      {
        src: "/images/placeholder-project.svg",
        caption: "Multi-branch cooperative dashboard & loan pipeline",
      },
      {
        src: "/images/placeholder-project.svg",
        caption: "Branch & resort operational oversight",
      },
    ],
  },
  {
    slug: "wedding-rsvp",
    title: "Wedding RSVP",
    role: "Design & Frontend Development",
    category: "Digital Invitation & RSVP",
    stack: ["NEXT.JS", "TYPESCRIPT", "TAILWIND CSS", "FRAMER MOTION", "VERCEL"],
    year: "2026",
    isPrivate: true,
    liveUrl: "https://wedding-rspv.vercel.app",
    image: "/images/projects/wedding-rsvp-1.png",
    bg: "#ECE7E1",
    summary:
      "Minimal, editorial digital wedding invitation web app featuring personalized guest links, interactive event itinerary, venue directions, guestbook wishes, and frictionless one-tap RSVP confirmation.",
    challenge:
      "Most digital wedding invitations feel cluttered, slow on mobile networks, and overload guests with heavy templates instead of delivering a calm, memorable invitation experience.",
    solution:
      "Crafted a lightweight, mobile-first editorial wedding invitation with smooth reveal choreography, personalized guest greeting parameters, clear event schedules, and an instant RSVP & wishes flow.",
    metrics: [
      { label: "Experience", value: "Editorial Mobile-First" },
      { label: "Interaction", value: "One-Tap RSVP & Wishes" },
      { label: "Deployment", value: "Vercel Edge" },
    ],
    architecture: [
      "URL parameter personalization dynamically addressing invited guests by name on the cover screen.",
      "Responsive editorial layout pairing refined serif display typography with lightweight smooth motion transitions.",
      "Structured event rundown, countdown timer, gallery showcase, and direct venue map integration.",
      "Clean RSVP confirmation and guestbook wishes form designed for effortless mobile completion.",
    ],
    highlights: [
      "Personalized digital invitation cover supporting custom guest names via shareable URLs.",
      "Frictionless one-tap RSVP confirmation with guest headcount and live wishes guestbook.",
      "Mobile-first editorial typography with smooth scroll and subtle section transitions.",
      "Fast static edge deployment on Vercel for instant opening across any smartphone.",
    ],
    deliverables: [
      "Editorial Invitation UI",
      "Personalized Guest Link Flow",
      "Interactive RSVP & Wishes",
      "Vercel Live Deployment",
    ],
    gallery: [
      {
        src: "/images/projects/wedding-rsvp-2.png",
        caption: "Editorial countdown & Schedule of the Day with floating music/RSVP dock",
      },
      {
        src: "/images/projects/wedding-rsvp-3.png",
        caption: "Moments & Memories editorial photo album carousel",
      },
    ],
  },
  {
    slug: "instagram-relationship-analyzer",
    title: "Instagram Relationship Analyzer",
    role: "Chrome Extension · Local IndexedDB",
    category: "Browser Extension & Tooling",
    stack: ["JAVASCRIPT", "MANIFEST V3", "INDEXEDDB", "NOTION UI", "CSS3"],
    year: "2026",
    isPrivate: true,
    image:
      "/images/placeholder-project.svg",
    bg: "#E6E4E0",
    summary:
      "Local-first Chromium Manifest V3 extension designed with a clean Notion aesthetic to detect unfollowers, fans, and mutuals via IndexedDB with adaptive rate-limit protection.",
    challenge:
      "Most follower-checker tools demand handing credentials to external servers, crash on large accounts due to 5MB localStorage limits, or trigger Instagram HTTP 429 rate-limit blocks.",
    solution:
      "Built a 100% client-side Manifest V3 extension persisting tens of thousands of records in IndexedDB, featuring 3-tier adaptive scan pacing (Fast, Balanced, Safe), automatic 429 cooldown recovery, whitelist management, and CSV/JSON export.",
    metrics: [
      { label: "Storage Engine", value: "Local IndexedDB" },
      { label: "Rate Protection", value: "3-Tier + 429 Backoff" },
      { label: "Privacy", value: "100% Client-Side" },
    ],
    architecture: [
      "Manifest V3 service worker & content script architecture with zero third-party data transmission.",
      "IndexedDB object stores handling large follower/following snapshots without localStorage size limits.",
      "Adaptive request scheduler with Fast/Balanced/Safe profiles and automatic HTTP 429 cooldown recovery.",
      "Notion-inspired Light & Dark UI featuring instant search, sorting, whitelisting, and CSV/JSON export.",
    ],
    highlights: [
      "3-tier dynamic scan pacing with automatic HTTP 429 cooldown and seamless resume.",
      "Client-side IndexedDB engine scaling cleanly to tens of thousands of accounts.",
      "Minimal Notion-inspired workspace UI supporting Light & Dark themes.",
      "One-click CSV and JSON export for offline relationship tracking.",
    ],
    deliverables: [
      "Manifest V3 Extension",
      "IndexedDB Storage Layer",
      "Adaptive Rate-Limit Handler",
      "Light & Dark Notion UI",
    ],
    gallery: [
      {
        src: "/images/placeholder-project.svg",
        caption: "Relationship analyzer Notion UI",
      },
      {
        src: "/images/placeholder-project.svg",
        caption: "Filtered follower table & export",
      },
    ],
  },
  {
    slug: "financial-self-awareness",
    title: "Financial Self-Awareness (FSA)",
    role: "Personal Finance & Cashflow App",
    category: "Personal Finance Platform",
    stack: ["LARAVEL", "BLADE", "TAILWIND CSS", "PHP", "MYSQL"],
    year: "2026",
    isPrivate: true,
    image:
      "/images/placeholder-project.svg",
    bg: "#E5E2DC",
    summary:
      "Personal cashflow web application built to cultivate mindful spending habits through fast daily income/expense logging, custom categories, and automated weekly financial summaries.",
    challenge:
      "Bloated finance apps discourage consistent daily tracking because logging a single transaction takes too many taps and buries weekly spending habits under noisy charts.",
    solution:
      "Created a focused Laravel cashflow app centered on rapid daily entry on mobile and desktop, separated income/outcome ledgers, user-defined categories, and automated weekly summary digests.",
    metrics: [
      { label: "Workflow", value: "Fast Daily Logging" },
      { label: "Insights", value: "Weekly Summaries" },
      { label: "Stack", value: "Laravel · MySQL" },
    ],
    architecture: [
      "Authenticated Laravel MVC backend with separated income, outcome, and custom category tables.",
      "Weekly aggregation queries surfacing net cashflow and top spending categories automatically.",
      "Clean Blade + Tailwind CSS interface optimized for fast one-handed mobile entry.",
      "Companion Node.js notification service (fsa_service) for automated reminder & summary delivery.",
    ],
    highlights: [
      "Dedicated income and expense ledgers with customizable personal categories.",
      "Automated weekly summary aggregation highlighting spending patterns at a glance.",
      "Frictionless authenticated dashboard designed for quick daily mobile logging.",
      "Minimal monochrome layout prioritizing readability over visual clutter.",
    ],
    deliverables: [
      "Cashflow Web Application",
      "Weekly Summary Engine",
      "Category Management",
      "Responsive Mobile UI",
    ],
    gallery: [
      {
        src: "/images/placeholder-project.svg",
        caption: "Cashflow overview & weekly summary",
      },
      {
        src: "/images/placeholder-project.svg",
        caption: "Quick daily entry view",
      },
    ],
  },
  {
    slug: "google-sheets-template-automation",
    title: "Google Sheets Template Automation",
    role: "Workflow Automation · Apps Script",
    category: "Operational Automation",
    stack: ["JAVASCRIPT", "GOOGLE APPS SCRIPT", "SHEETS API", "AUTOMATION"],
    year: "2026",
    isPrivate: true,
    image:
      "/images/placeholder-project.svg",
    bg: "#EAE6DF",
    summary:
      "Automated spreadsheet generation pipeline that dynamically clones, formats, and populates structured Google Sheets templates from tabular source files to eliminate repetitive manual reporting.",
    challenge:
      "Operational teams spent hours manually copying rows, preserving merged headers, and recreating styled report templates from raw source spreadsheets every cycle.",
    solution:
      "Built a deterministic JavaScript & Google Apps Script automation that parses source tables, recreates target template layouts programmatically, preserves styling and formulas, and outputs ready-to-share sheets in seconds.",
    metrics: [
      { label: "Execution", value: "Zero-Touch Sync" },
      { label: "Platform", value: "Google Apps Script" },
      { label: "Impact", value: "Hours → Seconds" },
    ],
    architecture: [
      "Source sheet parser normalizing structured table blocks, headers, and dynamic row counts.",
      "Template cloning engine preserving column widths, borders, typography, and formula references.",
      "Batch range write operations minimizing Google Sheets API quota calls for fast execution.",
      "Built-in validation guards preventing malformed source rows from corrupting target reports.",
    ],
    highlights: [
      "Programmatically recreates complex formatted Google Sheets templates from tabular sources.",
      "Batch API writes keep generation fast and reliably within Google Workspace quota limits.",
      "Eliminates human copy-paste errors across recurring operational reporting cycles.",
      "Clean modular JavaScript structure maintainable by non-specialist ops engineers.",
    ],
    deliverables: [
      "Apps Script Automation Pipeline",
      "Table Parser & Mapper",
      "Template Cloning Engine",
      "Operational Runbook",
    ],
    gallery: [
      {
        src: "/images/placeholder-project.svg",
        caption: "Automated spreadsheet workflow",
      },
      {
        src: "/images/placeholder-project.svg",
        caption: "Structured tabular output",
      },
    ],
  },
  {
    slug: "decoupled-cloud-gallery",
    title: "Decoupled Fullstack Cloud Gallery",
    role: "Headless Web · Next.js & Laravel API",
    category: "Headless Media Platform",
    stack: ["NEXT.JS", "TYPESCRIPT", "LARAVEL API", "TAILWIND CSS", "VERCEL"],
    year: "2024",
    isPrivate: true,
    liveUrl: "https://laravel-gallery-api.vercel.app",
    image:
      "/images/placeholder-project.svg",
    bg: "#E2E4E1",
    summary:
      "Headless media management and gallery platform pairing a stateless Laravel REST API backend with a fast Next.js & TypeScript client interface.",
    challenge:
      "Needed a clean architectural blueprint demonstrating full decoupling between a PHP/Laravel media API and a modern React/Next.js frontend with independent deployments.",
    solution:
      "Separated the system into two dedicated repositories — laravel_gallery_api handling storage, validation, and JSON pagination, and nextjs_gallery_client delivering responsive masonry browsing and reusable table components.",
    metrics: [
      { label: "Architecture", value: "Headless Decoupled" },
      { label: "Backend", value: "Laravel REST API" },
      { label: "Frontend", value: "Next.js · TypeScript" },
    ],
    architecture: [
      "Stateless Laravel REST API exposing paginated media endpoints, upload validation, and CORS rules.",
      "Next.js App Router TypeScript client consuming typed API contracts with clean error boundaries.",
      "Reusable paginated table and gallery UI primitives extracted for cross-project reuse.",
      "Independent Vercel deployments enabling frontend iterations without touching backend releases.",
    ],
    highlights: [
      "Clean separation of concerns between Laravel API backend and Next.js TypeScript frontend.",
      "Responsive masonry-style media browsing with smooth client-side transitions.",
      "Reusable paginated table & UI patterns extracted into standalone frontend modules.",
      "Live deployed reference showcasing headless PHP + Next.js integration.",
    ],
    deliverables: [
      "Laravel REST API Service",
      "Next.js TypeScript Client",
      "Reusable Paginated Table Module",
      "Vercel Production Deployment",
    ],
    gallery: [
      {
        src: "/images/placeholder-project.svg",
        caption: "Decoupled gallery interface",
      },
      {
        src: "/images/placeholder-project.svg",
        caption: "Paginated media table view",
      },
    ],
  },
  {
    slug: "statistical-calculator",
    title: "Statistical Calculator Web App",
    role: "Frontend Engineering",
    category: "Interactive Utility",
    stack: ["JAVASCRIPT", "STATISTICS", "HTML5", "CSS3", "VERCEL"],
    year: "2026",
    isPrivate: true,
    liveUrl: "https://calculator-statiska-dev.vercel.app",
    image:
      "/images/placeholder-project.svg",
    bg: "#E3E1DC",
    summary:
      "Interactive browser-based statistical calculator built for fast computation of frequency distributions, mean, median, mode, variance, and standard deviation.",
    challenge:
      "Students checking grouped and ungrouped statistics problems needed an instant, zero-install calculator that clearly breaks down intermediate statistical values.",
    solution:
      "Engineered a lightweight client-side JavaScript statistical engine with clean input parsing, instant recalculation, and clear step-by-step output deployed on Vercel.",
    metrics: [
      { label: "Execution", value: "Instant Client-Side" },
      { label: "Coverage", value: "Descriptive Stats" },
      { label: "Hosting", value: "Live on Vercel" },
    ],
    architecture: [
      "Pure JavaScript statistical calculation module parsing raw numeric datasets cleanly.",
      "Zero-dependency frontend delivering instant feedback with sub-millisecond recalculation.",
      "Clear tabular result layout separating central tendency and dispersion metrics.",
      "Deployed statically on Vercel for reliable mobile and desktop classroom access.",
    ],
    highlights: [
      "Instant calculation of mean, median, mode, variance, and standard deviation.",
      "Clean numeric dataset parser tolerant of flexible comma/space input formats.",
      "Zero-latency client-side execution with no server roundtrips required.",
      "Lightweight responsive interface accessible directly from mobile browsers.",
    ],
    deliverables: [
      "JavaScript Stats Engine",
      "Interactive Web UI",
      "Vercel Live Deployment",
    ],
    gallery: [
      {
        src: "/images/placeholder-project.svg",
        caption: "Statistical calculation output",
      },
    ],
  },
];

export const TIMELINE_DETAILS: TimelineDetail[] = [
  {
    slug: "polban",
    year: "2024 — Present",
    category: "Higher Education",
    title: "Politeknik Negeri Bandung",
    role: "Student · D3 Bahasa Inggris",
    location: "Bandung Barat, Indonesia",
    focus: ["English Communication", "Technical Writing", "Cross-Cultural Fluency"],
    desc: "Currently pursuing an Associate Degree (D3) in English at Politeknik Negeri Bandung (POLBAN), strengthening professional communication, documentation, and global collaboration alongside software engineering.",
    cover: "/images/timeline/1.png",
    overview:
      "Currently enrolled as an active undergraduate student in the D3 English Study Program (Prodi D3 Bahasa Inggris) at Politeknik Negeri Bandung (POLBAN) — pairing strong software engineering fundamentals with sharp English communication, technical writing, and cross-cultural presentation skills.",
    responsibilities: [
      "Developing fluency in professional business English, academic writing, and public speaking.",
      "Applying clear technical documentation and UX copywriting standards across software projects.",
      "Balancing full-time collegiate studies with real-world fullstack development and freelance engineering.",
    ],
    outcomes: [
      "Strengthened ability to collaborate with international clients, read deep technical specs, and write crisp product copy.",
      "Bridging engineering precision with clear, human-centered English communication.",
    ],
    tools: ["Business English", "Technical Writing", "UX Copywriting", "Public Speaking"],
    gallery: [
      {
        src: "/images/timeline/2.png",
        caption: "Politeknik Negeri Bandung — D3 Bahasa Inggris",
      },
      {
        src: "/images/timeline/3.png",
        caption: "Balancing software engineering & collegiate studies",
      },
    ],
  },
  {
    slug: "indiga",
    year: "2024 — 2026",
    category: "Full-Time Role",
    title: "PT Indiga Nusa Digitama (TokowebID)",
    role: "Full-Stack Developer, IT Support & Client Relations",
    location: "Bandung / Cimahi, Indonesia",
    focus: ["Web & Android", "System Automation", "Client Relations"],
    desc: "Developed and maintained web and Android applications, built system automation to streamline workflows, and handled IT support and client relations.",
    cover:
      "/images/timeline/4.png",
    overview:
      "Serving in a hybrid engineering and client-facing capacity at PT Indiga Nusa Digitama — bridging production web development, real-time technical troubleshooting, and structured onboarding workshops so enterprise teams adopt company software confidently.",
    responsibilities: [
      "Develop, maintain, and optimize fullstack web features across production client systems.",
      "Diagnose and resolve live operational, database, and network-level IT support incidents.",
      "Design and facilitate hands-on client training sessions for non-technical operational staff.",
      "Translate recurring field feedback from clients directly into product and UX improvements.",
    ],
    outcomes: [
      "Reduced onboarding friction for new client teams through structured live training playbooks.",
      "Improved production reliability by closing the feedback loop between IT support and engineering.",
      "Strengthened cross-functional communication across engineering, support, and enterprise stakeholders.",
    ],
    tools: ["Laravel", "Next.js", "TypeScript", "MySQL", "REST API", "Linux & IT Support"],
    gallery: [
      {
        src: "/images/timeline/5.png",
        caption: "Enterprise web platform architecture",
      },
      {
        src: "/images/timeline/6.png",
        caption: "Production system monitoring & client workflows",
      },
    ],
  },
  {
    slug: "freelance",
    year: "2023 — 2024",
    category: "Independent",
    title: "Freelance Projects",
    role: "Web Developer & Visual Designer",
    location: "Remote · Cimahi, Indonesia",
    focus: ["Laravel & Next.js", "UI/UX Design", "Copywriting"],
    desc: "Delivered end-to-end client websites, interactive dashboards, and brand visuals focused on practical, user-first outcomes.",
    cover:
      "/images/timeline/WhatsApp Image 2026-12-19 at 8.39.48 PM.jpeg",
    overview:
      "Partnered directly with founders, organizations, and local businesses to take ideas from rough briefs to shipped production software — owning discovery, interface design, fullstack engineering, and deployment.",
    responsibilities: [
      "Scoped project requirements, wireframes, and delivery milestones directly with clients.",
      "Built custom web platforms including RSVP analytics dashboards, financial ledgers, and landing pages.",
      "Crafted cohesive visual identities, UI systems, and micro-copy tailored to each audience.",
      "Handled production deployment, domain setup, and post-launch maintenance.",
    ],
    outcomes: [
      "Shipped multiple production client systems across event tech, personal finance, and organization management.",
      "Developed repeatable fullstack templates with Laravel, Next.js, and Tailwind CSS for faster delivery.",
      "Honed independent product judgment balancing visual polish with real-world deadlines.",
    ],
    tools: ["Next.js", "Laravel", "Tailwind CSS", "Figma", "GSAP", "Vercel"],
    gallery: [
      {
        src: "/images/timeline/WhatsApp Image 2026-12-19 at 8.51.01 PM.jpeg",
        caption: "Client dashboard & financial ledger UI",
      },
      {
        src: "/images/timeline/WhatsApp Image 2026-12-19 at 8.52.16 PM.jpeg",
        caption: "Custom digital event & invitation suite",
      },
    ],
  },
  {
    slug: "media-team",
    year: "2023 — 2024",
    category: "Creative Lead",
    title: "School & Class Media",
    role: "Content & Design Manager",
    location: "Cimahi, Indonesia",
    focus: ["Visual Identity", "Social Media", "Campaign Design"],
    desc: "Directed visual identity, event posters, and content scheduling for school and class digital channels.",
    cover:
      "/images/timeline/WhatsApp Image 2026-12-19 at 9.00.45 PM.jpeg",
    overview:
      "Led visual direction and publication consistency across school and class social channels — transforming everyday announcements and school events into cohesive, high-engagement editorial graphics.",
    responsibilities: [
      "Established consistent typography, color systems, and layout grids for digital publications.",
      "Designed event posters, announcements, and campaign visuals under tight publication schedules.",
      "Coordinated content calendars and copywriting to keep student audiences informed and engaged.",
    ],
    outcomes: [
      "Elevated the visual quality and recognition of school and class digital media channels.",
      "Built strong instincts for visual hierarchy, composition, and typography that now inform my UI engineering.",
    ],
    tools: ["Adobe Illustrator", "Adobe Photoshop", "Figma", "Canva"],
    gallery: [
      {
        src: "/images/timeline/WhatsApp Image 2026-12-19 at 9.00.53 PM.jpeg",
        caption: "Creative direction & studio sessions",
      },
      {
        src: "/images/timeline/WhatsApp Image 2026-12-19 at 9.00.59 PM.jpeg",
        caption: "Editorial layout & campaign system",
      },
    ],
  },
  {
    slug: "forit",
    year: "2023",
    category: "Internship",
    title: "PT ForIT Asta Solusindo (sekolahan.id)",
    role: "Web Developer Intern",
    location: "Bandung, Indonesia",
    focus: ["Python", "Django", "Marketplace Systems"],
    desc: "Contributed to building an online marketplace using Django while strengthening collaborative, data-driven development workflows.",
    cover:
      "/images/timeline/WhatsApp Image 2026-12-19 at 9.01.26 PM.jpeg",
    overview:
      "Completed an intensive software engineering internship at PT ForIT Asta Solusindo, collaborating inside a real engineering team to build and refine modules for a Python & Django online marketplace platform.",
    responsibilities: [
      "Implemented backend views, relational models, and templates for marketplace catalog and transaction flows.",
      "Collaborated via Git workflows, code reviews, and sprint task tracking with senior developers.",
      "Tested and debugged data-driven features to ensure clean edge-case handling.",
    ],
    outcomes: [
      "Gained first-hand production experience shipping features inside a structured engineering team.",
      "Deepened understanding of MVC architecture, relational database modeling, and Python/Django best practices.",
    ],
    tools: ["Python", "Django", "PostgreSQL / MySQL", "Git", "HTML & CSS"],
    gallery: [
      {
        src: "/images/timeline/WhatsApp Image 2026-12-19 at 9.01.27 PM.jpeg",
        caption: "Marketplace architecture & catalog system",
      },
    ],
  },
  {
    slug: "web-comp",
    year: "2023",
    category: "LKS City Level",
    title: "LKS Web Technologies",
    role: "Competition Finalist",
    location: "Cimahi, Indonesia",
    focus: ["Web Accessibility", "Public Portal", "Frontend"],
    desc: "Built an informative public portal focused on vaccination and COVID-19 awareness with clear information hierarchy.",
    cover:
      "/images/timeline/1.png",
    overview:
      "Represented my school at the Cimahi city-level Web Technologies competition (LKS), designing and coding a public health information portal under strict competition time constraints.",
    responsibilities: [
      "Designed an accessible, scannable layout presenting vaccination schedules and public health guidelines.",
      "Hand-coded responsive HTML, CSS, and interactive JavaScript components under timed exam conditions.",
      "Prioritized clarity, mobile readability, and fast page performance for general public users.",
    ],
    outcomes: [
      "Reached city-level finalist standing and sharpened rapid prototyping under pressure.",
      "Reinforced the principle that clean typography and hierarchy matter most in public-facing web apps.",
    ],
    tools: ["HTML5", "CSS3", "JavaScript", "Responsive Design"],
    gallery: [
      {
        src: "/images/timeline/2.png",
        caption: "Public health information portal concept",
      },
    ],
  },
  {
    slug: "design-comp",
    year: "2022",
    category: "3rd Place Award",
    title: "LKS Graphic Design",
    role: "3rd Place Winner (City Level)",
    location: "Cimahi, Indonesia",
    focus: ["Packaging Design", "Brand Identity", "Illustration"],
    desc: "Awarded 3rd place at the Cimahi city-level Graphic Design competition with an original donut brand packaging concept.",
    cover:
      "/images/timeline/3.png",
    overview:
      "Earned 3rd place at the Cimahi city-level Graphic Design competition by conceptualizing and executing a complete donut brand identity and structural packaging system from scratch.",
    responsibilities: [
      "Developed original brand naming, logo mark, color palette, and playful visual motifs.",
      "Created print-ready packaging dielines and realistic product presentation mockups.",
      "Presented visual rationale explaining target audience alignment and shelf-standout strategy.",
    ],
    outcomes: [
      "Awarded 3rd Place at the Cimahi city-level competition.",
      "Established the visual design discipline that continues to set my frontend and product work apart.",
    ],
    tools: ["Adobe Illustrator", "Adobe Photoshop", "Brand Identity", "Packaging Design"],
    gallery: [
      {
        src: "/images/timeline/4.png",
        caption: "Brand packaging & identity showcase",
      },
    ],
  },
  {
    slug: "smk",
    year: "2021 — 2024",
    category: "Education",
    title: "SMK Wiraswasta Cimahi",
    role: "Software Engineering (RPL)",
    location: "Cimahi, Indonesia",
    focus: ["Fullstack Foundations", "Databases", "Avg Score 87.66"],
    desc: "Built a strong engineering foundation through hands-on backend, frontend, and mobile software projects.",
    cover: "/images/timeline/5.png",
    overview:
      "Graduated from SMK Wiraswasta Cimahi majoring in Software Engineering (Rekayasa Perangkat Lunak) with an average score of 87.66 — building foundational fluency across web programming, relational databases, algorithms, and applied design.",
    responsibilities: [
      "Completed core coursework in web development, object-oriented programming, and SQL database design.",
      "Built end-to-end school and competition projects spanning Laravel, JavaScript, and mobile prototypes.",
      "Participated actively in city-level LKS technology and graphic design competitions.",
    ],
    outcomes: [
      "Graduated with an 87.66 average score and LSP Software Engineering certification.",
      "Transitioned directly from graduation into a full-time Fullstack Developer & Client Trainer role.",
    ],
    tools: ["PHP", "Laravel", "JavaScript", "MySQL", "HTML/CSS", "Algorithms"],
    gallery: [
      {
        src: "/images/timeline/6.png",
        caption: "Software engineering journey at SMK Wiraswasta Cimahi",
      },
      {
        src: "/images/timeline/WhatsApp Image 2026-12-19 at 8.39.48 PM.jpeg",
        caption: "Studio portrait",
      },
    ],
  },
];

export function getProjectBySlug(slug: string): ProjectDetail | undefined {
  return PROJECT_DETAILS.find((p) => p.slug === slug);
}

export function getTimelineBySlug(slug: string): TimelineDetail | undefined {
  return TIMELINE_DETAILS.find((t) => t.slug === slug);
}

export type ArchiveProjectCategory =
  | "All"
  | "Fullstack"
  | "AI & Systems"
  | "Frontend & Tools";

export interface ArchiveProject {
  id: string;
  slug?: string; // links to /projects/[slug] when full case study exists
  title: string;
  role: string;
  category: Exclude<ArchiveProjectCategory, "All">;
  year: string;
  stack: string[];
  summary: string;
  image: string;
  bg: string;
  repoUrl?: string;
  liveUrl?: string;
  isPrivate?: boolean;
  featured?: boolean;
}

export const ALL_PROJECTS: ArchiveProject[] = [
  {
    id: "pixzart",
    slug: "pixzart-webgl-studio",
    title: "Pixzart — WebGL Pixel Studio",
    role: "Fullstack · WebGL & MCP AI Tooling",
    category: "AI & Systems",
    year: "2026",
    stack: ["NEXT.JS 16", "PIXIJS V8", "TYPESCRIPT", "MCP SDK", "GIFENC"],
    summary:
      "Browser-based pixel art & animation studio with PixiJS v8 WebGL rendering, native GIF/PNG/JPEG encoding, and Model Context Protocol (MCP) AI integration.",
    image: "/images/projects/pixzart-cover.jpg",
    bg: "#EAE6DF",
    liveUrl: "https://pixzart.iyansea-devcode.space/login",
    isPrivate: true,
    featured: true,
  },
  {
    id: "focom",
    slug: "focom-ml-ecommerce",
    title: "Focom — ML Sentiment Commerce",
    role: "Fullstack · Laravel & Python ML",
    category: "AI & Systems",
    year: "2026",
    stack: ["LARAVEL", "PYTHON ML", "SENTIMENT AI", "BLADE", "MYSQL"],
    summary:
      "Fullstack e-commerce platform paired with a Python machine-learning microservice for automated review sentiment analysis and annotation dashboards.",
    image: "/images/projects/focom-1.png",
    bg: "#E2E4E1",
    isPrivate: true,
    liveUrl: "https://focom.iyansea-devcode.space",
    featured: true,
  },
  {
    id: "ai-chat-service",
    slug: "ai-chat-service",
    title: "AI Chat Service — LLM Agent",
    role: "AI Systems · Node.js & Docker",
    category: "AI & Systems",
    year: "2026",
    stack: ["NODE.JS 22", "GEMINI LLM", "DOCKER", "QUEUE ENGINE"],
    summary:
      "Autonomous WhatsApp AI chat service with a two-stage LLM pipeline, tiered persona guards, mid-chat queue coalescing, and media/voice ingestion.",
    image:
      "/images/placeholder-project.svg",
    bg: "#E6E4E0",
    isPrivate: true,
  },
  {
    id: "drone-telemetry",
    slug: "drone-telemetry-safe-zone",
    title: "Drone Telemetry & Safe-Zone",
    role: "Fullstack · GIS & Telemetry",
    category: "Fullstack",
    year: "2026",
    stack: ["LARAVEL", "INERTIA.JS", "REACT 19", "TYPESCRIPT", "LEAFLET"],
    summary:
      "Real-time drone location tracking and geofencing cockpit with interactive Leaflet polygon/radius safe-zone drawing and Fortify 2FA security.",
    image: "/images/projects/drone-telemetry-cover.svg",
    bg: "#11100F",
    isPrivate: true,
    featured: true,
  },
  {
    id: "class-ledger",
    slug: "verifiable-class-ledger",
    title: "Verifiable Class Ledger",
    role: "Fintech · Dynamic QRIS & API",
    category: "Fullstack",
    year: "2026",
    stack: ["LARAVEL", "LIVEWIRE", "PHP 8.3", "DYNAMIC QRIS", "REST API"],
    summary:
      "Organization treasury platform equipped with dynamic QRIS generation, tamper-evident ledger verification, Notion sync, and automated DomPDF reports.",
    image: "/images/projects/class-ledger-1.png",
    bg: "#E5E2DC",
    isPrivate: true,
    featured: true,
  },
  {
    id: "koperasi-erp",
    slug: "multi-branch-cooperative-erp",
    title: "Multi-Branch Cooperative ERP",
    role: "Systems Architecture & REST API",
    category: "Fullstack",
    year: "2025",
    stack: ["LARAVEL", "PHP", "REST API", "MYSQL", "TOKEN AUTH"],
    summary:
      "Multi-office microfinance ERP coordinating head office, branches, field officer (PDL) resorts, loan applications, credit dropping, and secured APIs.",
    image:
      "/images/placeholder-project.svg",
    bg: "#E3E1DC",
    isPrivate: true,
  },
  {
    id: "wedding-rsvp",
    slug: "wedding-rsvp",
    title: "Wedding RSVP",
    role: "Design & Frontend Development",
    category: "Frontend & Tools",
    year: "2026",
    stack: ["NEXT.JS", "TYPESCRIPT", "TAILWIND CSS", "FRAMER MOTION", "VERCEL"],
    summary:
      "Minimal, editorial digital wedding invitation web app featuring personalized guest links, event itinerary, venue directions, guestbook wishes, and one-tap RSVP confirmation.",
    image: "/images/projects/wedding-rsvp-1.png",
    bg: "#ECE7E1",
    isPrivate: true,
    liveUrl: "https://wedding-rspv.vercel.app",
    featured: true,
  },
  {
    id: "ig-extension",
    slug: "instagram-relationship-analyzer",
    title: "Instagram Relationship Analyzer",
    role: "Chrome Extension · Local IndexedDB",
    category: "Frontend & Tools",
    year: "2026",
    stack: ["JAVASCRIPT", "MANIFEST V3", "INDEXEDDB", "NOTION UI"],
    summary:
      "Local-first Chromium Manifest V3 extension with Notion-style Light & Dark UI, IndexedDB storage, adaptive HTTP 429 pacing, and CSV/JSON export.",
    image:
      "/images/placeholder-project.svg",
    bg: "#E6E4E0",
    isPrivate: true,
  },
  {
    id: "fsa",
    slug: "financial-self-awareness",
    title: "Financial Self-Awareness (FSA)",
    role: "Personal Finance & Cashflow App",
    category: "Fullstack",
    year: "2026",
    stack: ["LARAVEL", "BLADE", "TAILWIND CSS", "MYSQL"],
    summary:
      "Personal cashflow web app focused on fast daily expense logging, customizable categories, and automated weekly spending summaries.",
    image:
      "/images/placeholder-project.svg",
    bg: "#E5E2DC",
    isPrivate: true,
  },
  {
    id: "gs-automation",
    slug: "google-sheets-template-automation",
    title: "Google Sheets Template Automation",
    role: "Workflow Automation · Apps Script",
    category: "AI & Systems",
    year: "2026",
    stack: ["JAVASCRIPT", "GOOGLE APPS SCRIPT", "AUTOMATION"],
    summary:
      "Automated pipeline that dynamically clones and populates structured Google Sheets templates from tabular source files to eliminate manual reporting.",
    image:
      "/images/placeholder-project.svg",
    bg: "#EAE6DF",
    isPrivate: true,
  },
  {
    id: "cloud-gallery",
    slug: "decoupled-cloud-gallery",
    title: "Decoupled Fullstack Cloud Gallery",
    role: "Headless Web · Next.js & Laravel API",
    category: "Frontend & Tools",
    year: "2024",
    stack: ["NEXT.JS", "TYPESCRIPT", "LARAVEL API", "TAILWIND CSS"],
    summary:
      "Headless media gallery pairing a stateless Laravel REST API backend with a responsive Next.js App Router client and reusable paginated tables.",
    image:
      "/images/placeholder-project.svg",
    bg: "#E2E4E1",
    isPrivate: true,
    liveUrl: "https://laravel-gallery-api.vercel.app",
  },
  {
    id: "stats-calculator",
    slug: "statistical-calculator",
    title: "Statistical Calculator Web App",
    role: "Frontend Engineering",
    category: "Frontend & Tools",
    year: "2026",
    stack: ["JAVASCRIPT", "STATISTICS", "VERCEL"],
    summary:
      "Interactive browser-based statistical calculator built for fast distribution, mean/median/mode, and variance computation.",
    image:
      "/images/placeholder-project.svg",
    bg: "#E3E1DC",
    isPrivate: true,
    liveUrl: "https://calculator-statiska-dev.vercel.app",
  },
];

export type CertificationCategory =
  | "All"
  | "Competency"
  | "Cloud & Backend"
  | "AI & General";

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
  category: Exclude<CertificationCategory, "All">;
  summary: string;
  skills: string[];
  image: string;
  credentialId?: string;
  verifyUrl?: string;
  featured?: boolean;
}

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: "lsp-rpl",
    title: "Sertifikat Kompetensi Keahlian — Rekayasa Perangkat Lunak dan Gim",
    issuer: "SMK Wiraswasta Cimahi × PT Techno Multi Utama",
    year: "2024",
    category: "Competency",
    summary:
      "Passed the National Vocational Competency Assessment (UKK) in Software Engineering & Game Development with a score of 90 (Kompeten), covering fullstack web application architecture, relational databases, and production deployment.",
    skills: ["SOFTWARE ENGINEERING", "FULLSTACK WEB", "SQL DATABASES", "SCORE 90"],
    image: "/images/certs/cert-wa-2.jpeg",
    credentialId: "033/SMKWIRA/RPL&GIM/2024",
    featured: true,
  },
  {
    id: "dicoding-backend",
    title: "Belajar Back-End Pemula dengan JavaScript",
    issuer: "Dicoding Indonesia × AWS",
    year: "2026",
    category: "Cloud & Backend",
    summary:
      "Completed the 45-hour AWS-standard Back-End JavaScript program covering HTTP & RESTful API architecture, Node.js and Hapi web services, Amazon EC2 SSH deployment, automated Postman API testing, and a graded Bookshelf CRUD API submission.",
    skills: ["NODE.JS", "HAPI.JS", "RESTFUL API", "AMAZON EC2", "POSTMAN"],
    image: "/images/certs/dicoding-backend-js.png",
    credentialId: "53XE1WVWKZRN",
    verifyUrl: "https://www.dicoding.com/certificates/53XE1WVWKZRN",
    featured: true,
  },
  {
    id: "dicoding-aws-genai",
    title: "Belajar Dasar Cloud dan Gen AI di AWS",
    issuer: "Dicoding Indonesia × AWS",
    year: "2025",
    category: "Cloud & Backend",
    summary:
      "Completed the AWS Cloud & Generative AI fundamentals program covering cloud architecture, core AWS compute, networking, storage, IAM security best practices, and Generative AI services on AWS.",
    skills: ["AWS CLOUD", "GENERATIVE AI", "CLOUD ARCHITECTURE", "IAM SECURITY"],
    image: "/images/certs/dicoding-251.png",
    credentialId: "EYX4KK3Y6PDL",
    verifyUrl: "https://www.dicoding.com/certificates/EYX4KK3Y6PDL",
    featured: true,
  },
  {
    id: "dicoding-ai",
    title: "Belajar Dasar AI",
    issuer: "Dicoding Indonesia",
    year: "2025",
    category: "AI & General",
    summary:
      "Completed the Artificial Intelligence foundations curriculum covering AI taxonomy, data preparation, machine learning workflows, deep learning architectures, and practical AI integration principles.",
    skills: ["ARTIFICIAL INTELLIGENCE", "MACHINE LEARNING", "DEEP LEARNING", "DATA"],
    image: "/images/certs/dicoding-653.png",
    credentialId: "QLZ964DR7Z5D",
    verifyUrl: "https://www.dicoding.com/certificates/QLZ964DR7Z5D",
    featured: true,
  },
  {
    id: "ai-ready-asean",
    title: "Hour of Code Training — AI Ready ASEAN",
    issuer: "Ruangguru × AI Ready ASEAN",
    year: "2025",
    category: "AI & General",
    summary:
      "Completed the AI Ready ASEAN Hour of Code foundational coding and AI literacy training program organized by Ruangguru in collaboration with AI Ready ASEAN.",
    skills: ["AI LITERACY", "COMPUTATIONAL THINKING", "CODING FOUNDATIONS"],
    image: "/images/certs/ai-ready-asean.png",
    credentialId: "1087/03/RG/Govrel/IX/2025",
  },
  {
    id: "polban-english",
    title: "English Proficiency Certificate (Score: 430)",
    issuer: "UPA Bahasa Politeknik Negeri Bandung (POLBAN)",
    year: "2026",
    category: "Competency",
    summary:
      "Official English Proficiency assessment administered by UPA Bahasa POLBAN with an overall score of 430 (Listening Comprehension 48, Structure & Written Expression 38, Reading Comprehension 43).",
    skills: ["ENGLISH PROFICIENCY", "LISTENING", "READING", "TECHNICAL COMMUNICATION"],
    image: "/images/certs/polban-cert.png",
    credentialId: "26/12/6010",
  },
  {
    id: "dicoding-finance",
    title: "Introduction to Financial Literacy",
    issuer: "Dicoding Indonesia",
    year: "2025",
    category: "AI & General",
    summary:
      "Completed foundational financial literacy training covering personal budgeting, cashflow planning, financial risk awareness, and structured decision-making.",
    skills: ["FINANCIAL LITERACY", "CASHFLOW PLANNING", "BUDGETING"],
    image: "/images/certs/dicoding-905.png",
    credentialId: "JLX1558DNZ72",
    verifyUrl: "https://www.dicoding.com/certificates/JLX1558DNZ72",
  },
];

export const VISIBLE_CERTIFICATIONS = CERTIFICATIONS.filter(
  (c) => !c.image.includes("placeholder-cert")
);

