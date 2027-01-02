import {
  Layers as LayersIcon,
  Sparkles as SparklesIcon,
  Server as ServerIcon,
  BriefcaseBusiness,
  Mail as MailIcon,
  Users as UsersIcon,
  type LucideIcon,
} from 'lucide-react';
import type { ProjectCategory } from '@/types';

export const projectCategories: ProjectCategory[] = ['All', 'Web', 'Mobile', 'Open Source', 'Product'];

/** Production canonical origin — must match `site` in `astro.config.mjs`. */
export const CANONICAL_SITE_URL = 'https://truongsoftware.com' as const;

export const personalInfo = {
  name: "Dao Quang Truong",
  role: "Fullstack Engineer at VietIS",
  bio: "Fullstack engineer at VietIS with 6 years of experience building web, mobile, and desktop products. Current work uses NestJS, PostgreSQL, Next.js, and C#, including a Japanese school-management and OCR assessment platform and an enterprise ERP reporting system. Earlier roles include Blameo (outsourcing for Viettel Group), CMC Global, and NTQ Solution. Independent products include Disk Timeline, Quickshort, qa-skills, TIRAI, Super Agent and DB Pro.",
  location: "Hanoi, Vietnam",
  phone: "(+84) 96 906 9035",
  email: "truongdq.dev@gmail.com",
  website: "https://truongsoftware.com",
  githubUsername: "2tsoftwareapp",
  focusAreas: [
    'Full-stack Application Engineering',
    'Backend & API Development',
    'Cross-Platform Architecture',
    'Technical Leadership',
  ],
  socials: [
    {
      platform: "LinkedIn",
      url: "https://linkedin.com/in/truongdq01",
      icon: BriefcaseBusiness,
    },
    {
      platform: "Email",
      url: "mailto:truongdq.dev@gmail.com",
      icon: MailIcon,
    },
  ],
  typingPhrases: [
    'Fullstack Developer',
    'Web Application Engineer',
    'Backend & API Developer',
    'Cross-platform Architect',
  ],
  resumeUrl: "/Dao_Quang_Truong_CV.pdf",
  stats: [
    { label: 'Years engineering', value: '6+' },
  ]
};

export const liveWork = {
  company: 'VIETIS',
  url: 'https://vietis.com.vn/en/',
  location: 'Vietnam',
  label: 'Current Workplace',
} as const;

export const appInfo = {
  version: '0.0.1',
  hash: 'unknown',
  license: {
    name: 'MIT License',
    year: new Date().getFullYear().toString(),
    copyright: `Copyright © ${new Date().getFullYear()} Dao Quang Truong`,
    fullText: `MIT License - Copyright © ${new Date().getFullYear()} Dao Quang Truong`
  }
};

export const seo = {
  title: "Dao Quang Truong | Fullstack Engineer at VietIS",
  description: "Fullstack engineer at VietIS. TypeScript, React, Next.js, NestJS, PostgreSQL, and C#, with 6 years building cross-platform products.",
  keywords: [
    'portfolio',
    'developer',
    'mid-level software engineer',
    'full-stack',
    'platform engineering',
    'TypeScript',
    'React',
    'React Native',
    'Node.js',
    'Python',
    'Rust',
    'PostgreSQL',
    'system design',
    'technical leadership',
    'Team Leader',
    'CI/CD',
    'DevOps',
    'Viettel',
    'Naver',
    'Next.js',
    'NestJS',
    'C#',
    'TanStack',
    'ERP',
    'OCR',
    'Keycloak',
    'Reporting',
    'Performance Optimization',
  ],
  url: CANONICAL_SITE_URL,
  image: '/avatar.jpg',
};


export interface SkillSubSection {
  label: string;
  skills: string[];
  highlight?: string;
}

export interface SkillCardData {
  id: string;
  title: string;
  level?: string;
  icon: LucideIcon;
  subSections: SkillSubSection[];
}

export const skillsConfig = {
  cards: [
    {
      id: 'frontend-crossplatform',
      title: 'Core Stack & Cross-Platform',
      level: 'Advanced',
      icon: LayersIcon,
      subSections: [
        {
          label: 'Core',
          skills: ['TypeScript', 'React', 'Next.js', 'TanStack', 'React Native', 'Tauri', 'Electron.js', 'Vue.js', 'Flutter', 'Nuxt.js'],
          highlight: 'Advanced in building unified cross-platform solutions across Web, Mobile, and Desktop.'
        },
        {
          label: 'Data Visualization',
          skills: ['D3.js', 'ChartJS', 'Leaflet.js'],
          highlight: 'Complex geospatial data visualization and KPI dashboards.'
        }
      ]
    },
    {
      id: 'backend-devops',
      title: 'Backend & DevOps',
      level: 'Advanced',
      icon: ServerIcon,
      subSections: [
        {
          label: 'Backend',
          skills: ['Node.js (NestJS/Express)', 'C#', 'Python', 'Rust', 'PostgreSQL']
        },
        {
          label: 'Infrastructure',
          skills: ['Docker', 'Jenkins', 'GitLab CI/CD', 'GitHub Actions', 'Linux/Ubuntu', 'Nginx', 'AWS'],
          highlight: 'Architecting high-scale enterprise solutions with robust CI/CD pipelines.'
        }
      ]
    },
    {
      id: 'leadership',
      title: 'Engineering Leadership',
      icon: UsersIcon,
      subSections: [
        {
          label: 'Management',
          skills: ['Team Mentoring', 'Technical Interviewing', 'Agile/Scrum', 'System Architecture'],
          highlight: 'Led and mentored cross-functional teams of 8+ engineers.'
        }
      ]
    }
  ] as SkillCardData[],
};

export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  description?: string;
  achievements: string[];
}

export interface Project {
  id: string;
  title: string;
  role: string;
  period: string;
  description: string;
  techStack: string[];
  categories: ProjectCategory[];
  achievements: string[];
  link?: string;
}

export const workExperience: Experience[] = [
  {
    id: 'vietis',
    role: 'Fullstack Developer',
    company: 'VIETIS',
    period: 'Mar 2026 – Present',
    description: 'Delivering full-stack features for a Japanese school-management and OCR assessment platform, plus an enterprise ERP accounting and reporting platform.',
    achievements: [
      'Japanese School Management & OCR Assessment Platform: Developed student and teacher management features for a school-operations system serving the Japanese market.',
      'OCR Assessment: Fixed and improved OCR-based exam scoring workflows, resolving issues in scan processing and assessment results.',
      'Identity & Access: Investigated and resolved Keycloak-related authentication and authorization issues.',
      'Enterprise ERP Accounting & Reporting Platform: Developed report features and business-rule-driven file export and file-generation workflows using a TanStack React frontend and C# backend.',
    ],
  },
  {
    id: 'blameo',
    role: 'Software Engineer / Team Leader',
    company: 'Blameo (Outsourcing for Viettel Group)',
    period: 'Jun 2022 – Feb 2024',
    achievements: [
      'Engineering Leadership: Led and mentored a cross-functional team of 8 engineers. Scaled the engineering department by designing a rigorous technical interview framework and established a structured mentorship program for interns.',
      'Backend Architecture: Refactored legacy Node.js services reducing API latency by 50% and improving system reliability during peak loads.',
      'Full-stack Development: Architected a KPI tracking platform and Viettel Cloud features using React, TypeScript, and Node.js. Established high-level coding standards such as ESLint and Git flow.',
    ],
  },
  {
    id: 'cmc',
    role: 'Software Engineer',
    company: 'CMC Global',
    period: 'Oct 2021 – Jun 2022',
    achievements: [
      'Cross-Platform Development: Engineered a unified video conference solution across Web (Vue.js), Desktop (Electron.js), and Mobile (React Native) platforms.',
      'Real-Time Communication (RTC): Researched and implemented media synchronization algorithms to stabilize video quality and connection across different devices and bandwidths.',
      'Code Quality: Actively participated in code reviews and architectural discussions to ensure clean code and minimize production bugs.',
    ],
  },
  {
    id: 'ntq',
    role: 'Frontend Developer',
    company: 'NTQ Solution',
    period: 'Oct 2020 – Oct 2021',
    achievements: [
      'Low-Code Platform Development: Built core features for a mobile app generation platform using React Native, focusing on automation and dynamic functionality.',
      'E-Learning Application: Developed an exam and e-learning mobile app with a focus on intuitive user interfaces and smooth interactive flows.',
    ],
  },
];

export const projectsConfig: Project[] = [
  {
    id: 'disk-timeline',
    title: 'Disk Timeline',
    role: 'Author',
    period: 'Dec 2026 – Present',
    description: 'Shows what grew on your disk: records folder sizes on a schedule and compares any two scans. Runs on macOS, Windows and Linux, and keeps file data on your machine.',
    techStack: ['Rust', 'SQLite'],
    categories: ['Open Source', 'Product'],
    achievements: [
      'Compare any two days, with history per folder, a treemap and file-level changes.',
      'Alerts on fast growth or low free space; exports comparisons as HTML, CSV or JSON.',
      'Released for macOS, Windows and Linux (v1.1.0, Jan 2027).',
    ],
    link: 'https://disk-timeline.2tsoftware.app/',
  },
  {
    id: 'qa-skills',
    title: 'qa-skills',
    role: 'Author',
    period: 'Dec 2026 – Present',
    description: 'QA agent skills for Claude Code, Codex and Antigravity, covering manual testing through automation.',
    techStack: ['Python', 'SQL', 'Agent Skills'],
    categories: ['Open Source', 'Product'],
    achievements: [
      'Writes and blind-reviews test cases from a spec, with case IDs carried into reports.',
      'Checks APIs and databases, automates UI cases, captures bug evidence on web, API, mobile and desktop, and writes retest and release reports.',
    ],
    link: 'https://github.com/2tsoftwareapp/qa-skills',
  },
  {
    id: 'quickshort',
    title: 'Quickshort',
    role: 'Author',
    period: '2026 – Present',
    description: 'A native Rust screenshot tool for macOS, Linux, and Windows: region capture, annotations, OCR, and optional recording. No Electron.',
    techStack: ['Rust'],
    categories: ['Open Source', 'Product'],
    achievements: [
      'Latest release: v0.4.3 (Nov 2026).',
      'Cross-platform native capture, scrolling capture and annotation, with OCR.',
      'Distributed via GitHub releases and a Homebrew tap.',
    ],
    link: 'https://github.com/2tsoftwareapp/quickshort',
  },
  {
    id: 'tirai',
    title: 'TIRAI',
    role: 'Author',
    period: '2026 – Present',
    description: 'A test-evidence recorder: you describe a scenario; an agent runs it in a real browser or desktop app, can check a database in a second tab, and writes a subtitled MP4 plus HTML, Excel, and JUnit reports.',
    techStack: ['Python'],
    categories: ['Open Source', 'Product'],
    achievements: [
      'Scenario-first evidence capture for browser and desktop apps.',
      'Produces a subtitled MP4 and HTML, Excel, and JUnit reports.',
    ],
    link: 'https://github.com/2tsoftwareapp/TIRAI',
  },
  {
    id: 'super-agent',
    title: 'Super Agent',
    role: 'Author',
    period: '2026 – Present',
    description: 'A desktop app and background daemon (Rust, Tauri, React) that runs the spec-kit workflow with built-in model providers or external coding agents, with human approval gates. Early preview.',
    techStack: ['Rust', 'Tauri', 'React', 'TypeScript'],
    categories: ['Open Source', 'Product'],
    achievements: [
      'Specify → plan → tasks → implement pipeline with approval gates.',
      'A detached daemon keeps runs going when the desktop window is closed or restarted.',
      'Works with Claude Code, Codex, Gemini CLI and OpenCode, plus hybrid code search.',
    ],
    link: 'https://github.com/2tsoftwareapp/super-agent',
  },
  {
    id: 'db-pro',
    title: 'DB Pro',
    role: 'Author',
    period: '2026 – Present',
    description: 'A native desktop database IDE built in Rust with GPUI, with no WebView or Node runtime. PostgreSQL, SQLite and MongoDB have the deepest verification. No public release yet.',
    techStack: ['Rust', 'GPUI', 'PostgreSQL', 'SQLite', 'MongoDB'],
    categories: ['Open Source', 'Product'],
    achievements: [
      'Native desktop IDE without a WebView or Node runtime.',
      'Status: in development; no public release yet.',
    ],
    link: 'https://github.com/2tsoftwareapp/db-pro',
  },
  {
    id: 'vietis-school-ocr',
    title: 'Japanese School Management & OCR Assessment Platform',
    role: 'Fullstack Developer',
    period: 'Mar 2026 – Present',
    description: 'Enterprise school-management platform for the Japanese market, covering student and teacher administration, OCR-based exam scanning, and automated scoring workflows.',
    techStack: ['Next.js', 'React', 'TypeScript', 'NestJS', 'OCR', 'Keycloak'],
    categories: ['Web', 'Product'],
    achievements: [
      'Scope: Developed features for student and teacher management across the school administration workflow.',
      'OCR Assessment: Fixed and improved OCR-based exam scoring workflows, resolving issues affecting scan processing and assessment results.',
      'Identity & Access: Investigated and resolved Keycloak-related authentication and authorization issues.',
    ],
  },
  {
    id: 'vietis-erp-accounting',
    title: 'Enterprise ERP Accounting & Reporting Platform',
    role: 'Fullstack Developer',
    period: 'Mar 2026 – Present',
    description: 'Enterprise ERP accounting platform focused on business-rule-driven reporting, file export, and document generation workflows.',
    techStack: ['React', 'TanStack', 'TypeScript', 'C#'],
    categories: ['Web', 'Product'],
    achievements: [
      'Reporting: Developed report features aligned with accounting and enterprise business workflows.',
      'File Export: Implemented export and file-generation flows based on business rules and operational data.',
      'Full-stack Delivery: Built TanStack-based React interfaces and connected reporting workflows to the C# backend.',
    ],
  },
  {
    id: 'qltx-driver-management',
    title: 'Xe Lạc Hồng – Driver & Trip Management Platform',
    role: 'Fullstack Developer',
    period: 'Aug 2026 – Present',
    description: 'Driver and fleet management system: a Flutter mobile app for drivers and fleet owners, a NestJS API, and Next.js admin and web surfaces in one pnpm/Turborepo monorepo. Live on the app stores since 1.0.0 (7 Dec 2026); mobile is now at 1.2.0 (build 111).',
    techStack: ['Flutter', 'Dart', 'NestJS', 'TypeScript', 'Next.js', 'PostgreSQL', 'Redis', 'OpenAPI', 'Riverpod', 'Firebase', 'Turborepo', 'pnpm'],
    categories: ['Mobile', 'Web', 'Product'],
    achievements: [
      'Trip scheduling and booking with per-trip bills, personal and group ownership, driver receivables ledger and payroll amounts.',
      'Fleet-owner subscription packages with ten capacity levels (monthly, yearly, lifetime) and signed webhook handling; driver groups, ranks and badges.',
      'Payment QR management: upload, server-side QR text extraction, on-phone QR rendering and disk caching (Dec 2026).',
      'Single PostgreSQL schema and OpenAPI contract with generated clients shared by mobile, admin and web.',
    ],
  },
  {
    id: 'lachong-calendar',
    title: 'Lạc Hồng – Vietnamese Lunar Calendar',
    role: 'Fullstack Developer',
    period: '2026 – Present',
    description: 'Flutter app for the Vietnamese lunar calendar with events, memos, notes, a timeline and push notifications, backed by a FastAPI + PostgreSQL service. Live on the app stores; latest release v2.2.1 (build 67, Dec 2026).',
    techStack: ['Flutter', 'Dart', 'Riverpod', 'Firebase', 'FastAPI', 'Python', 'PostgreSQL', 'Redis', 'Docker', 'GitLab CI'],
    categories: ['Mobile', 'Product'],
    achievements: [
      'Mobile app built with Clean Architecture (data / domain / presentation per feature) and Riverpod; Firebase Auth and Messaging for sign-in and push notifications with deep links.',
      'v2.2.0 / v2.2.1 (Dec 2026): new app icon and logo, in-app account deletion with Sign in with Apple token revocation, profile view/edit, and fixes for checklist ticks and coalesced event/memo/profile writes.',
      'FastAPI backend with access/refresh-token flow, Alembic migrations, Docker Compose staging and prod profiles, and legacy-API compatibility for already-released app versions.',
    ],
  },
  {
    id: 'rateconflow',
    title: 'RateConFlow',
    role: 'Author',
    period: '2026 – Present',
    description: 'Logistics product for broker rate-confirmation PDF extraction, factoring packets, and QuickBooks Online.',
    techStack: ['Next.js'],
    categories: ['Web', 'Product'],
    achievements: [
      'Extracts data from broker rate confirmation PDFs.',
      'Builds factoring packets and integrates with QuickBooks Online.',
    ],
    // link removed 2027-01-02: rateconflow.2tsoftware.app failed the TLS handshake
  },
  {
    id: 'rnui',
    title: 'RNUI — React Native Component Registry',
    role: 'Author & Maintainer',
    period: 'Mar 2026 – Present',
    description: 'A shadcn-compatible component registry for React Native (iOS + Android): components are copied into your project, so you own the code. 83 components, NativeWind and Uniwind variants, 7 brand themes. Demo: https://rnui.pages.dev.',
    techStack: ['React Native', 'TypeScript', 'NativeWind', 'Uniwind', 'shadcn CLI', 'Bun'],
    categories: ['Mobile', 'Open Source'],
    achievements: [
      'Install components with the shadcn CLI or the RNUI CLI.',
      '83 components across inputs, navigation, feedback, data display, overlays and layout.',
      'Two styling variants (NativeWind, Uniwind) and 7 brand themes.',
    ],
    link: 'https://github.com/2tsoftwareapp/rnui',
  },
  {
    id: 'example-react',
    title: 'TanStack Full Demo',
    role: 'Fullstack Developer',
    period: 'Present',
    description: 'A beginner-friendly dashboard showcasing all major TanStack libraries working together in a real app — Query, Table, Virtual, Form, Store, and Router. Built with TanStack Start (SSR), shadcn/ui, and Tailwind CSS v4, deployed on Vercel. Source: https://github.com/2tsoftwareapp/example-react.',
    techStack: ['React 19', 'TypeScript', 'TanStack Start', 'TanStack Query', 'TanStack Table', 'TanStack Virtual', 'TanStack Form', 'TanStack Store', 'TanStack Router', 'shadcn/ui', 'Tailwind CSS v4', 'Vite', 'Nitro', 'Vercel'],
    categories: ['Web', 'Open Source'],
    achievements: [
      'Challenge: Demonstrating all major TanStack libraries in a single cohesive app that beginners can learn from.',
      'Action: Built a 3-page dashboard — Todos (Query + Form + Store with optimistic updates), Posts (Table with sort/filter/pagination + Virtual list for 100 rows), Users (Table + Form dialog with mutations).',
      'Result: A production-ready SSR app on Vercel showcasing real-world patterns: optimistic updates, cache invalidation, virtualization, headless UI, and SSR-safe global state.',
    ],
    link: 'https://example-react-brown.vercel.app'
  },
  {
    id: 'slack-lite',
    title: 'Slack Lite',
    role: 'Author',
    period: 'Dec 2026 – Present',
    description: 'A local-first desktop Slack client for personal use, built with Tauri 2 and Rust with offline search. Independent project, not affiliated with Slack.',
    techStack: ['Tauri', 'Rust', 'React', 'TypeScript', 'SQLite'],
    categories: ['Open Source'],
    achievements: [
      'Realtime messaging with a durable offline outbox.',
      'Accent-insensitive full-text search over a local SQLite cache.',
    ],
    link: 'https://github.com/2tsoftwareapp/slack-lite',
  },
  {
    id: 'dotagents',
    title: 'dotagents — Workflow & Memory for Coding Agents',
    role: 'Author & Maintainer',
    period: '2026 – Present',
    description: 'A shared workflow, skill set and memory framework for AI coding agents: memory is kept as a knowledge base that can be searched, verified, updated and version-controlled, with global and per-project layers.',
    techStack: ['Python', 'Agent Skills', 'Markdown'],
    categories: ['Open Source'],
    achievements: [
      'Lifecycle skills from requirements and design to implementation, testing and code review.',
      'Design and code reviews are handed to a fresh subagent that sees only the document or diff.',
    ],
    link: 'https://github.com/2tsoftwareapp/dotagents',
  },
  {
    id: 'senior-automation-template',
    title: 'Senior Automation VN Template',
    role: 'Author & Maintainer',
    period: 'Dec 2026',
    description: 'A template and workflow for manual testers moving to senior automation in the Vietnam market: API and SQL practice, a clean Page Object Model and fast regression.',
    techStack: ['TypeScript', 'Playwright', 'SQL'],
    categories: ['Web', 'Open Source'],
    achievements: [
      'Playwright TypeScript templates with page objects, API helpers and independent test data.',
      'A 90-day plan from API and SQL to automating 10–15 core flows.',
    ],
    link: 'https://github.com/2tsoftwareapp/senior-automation-vn-template',
  },
  {
    id: 'gh-star',
    title: 'gh-star — GitHub Repository Search CLI',
    role: 'Author & Maintainer',
    period: 'Nov 2026 – Present',
    description: 'A dependency-free command-line tool that finds GitHub repositories by stars, name and time, and prints them as coloured cards or exports JSON and Markdown reports.',
    techStack: ['JavaScript', 'Node.js', 'GitHub API'],
    categories: ['Open Source'],
    achievements: [
      'Runs on Node.js 18+ with no dependencies.',
    ],
    link: 'https://github.com/2tsoftwareapp/gh-star',
  },
  {
    id: 'hyprland-macos-ui',
    title: 'hyprland-macos-ui',
    role: 'Author & Maintainer',
    period: 'Nov 2026 – Present',
    description: 'A macOS-inspired Hyprland desktop built from small replaceable parts: top bar, Dynamic Island, dock, Spotlight-style launcher, notifications and themes.',
    techStack: ['Python', 'GTK', 'Waybar', 'Eww', 'Hyprland'],
    categories: ['Open Source'],
    achievements: [
      'Each part can be installed or removed on its own, with a documented design system and reduced-motion support.',
    ],
    link: 'https://github.com/2tsoftwareapp/hyprland-macos-ui',
  },
  {
    id: 'js-libraries',
    title: 'JavaScript libraries: matchnext, semvernext, jsondiffnext, textdiffnext',
    role: 'Author',
    period: 'Nov 2026',
    description: 'Four small libraries for glob matching, SemVer ranges, JSON diff/patch and text diff, each focused on predictable and safe behaviour.',
    techStack: ['TypeScript', 'JavaScript', 'Node.js'],
    categories: ['Open Source'],
    achievements: [
      'matchnext: step-budgeted glob matching without RegExp.',
      'jsondiffnext: hash-guarded patch bundles applied atomically.',
      'textdiffnext: diff and patch indices that agree with JavaScript string length.',
      'semvernext: explain() names why a version range failed.',
    ],
    link: 'https://github.com/2tsoftwareapp?tab=repositories&q=next',
  },
  {
    id: 'data-centric-ml',
    title: 'Data-Centric ML Workflow',
    role: 'Author & Maintainer',
    period: 'Dec 2026 – Present',
    description: 'Workflow tools and agent skills for building versioned, high-quality training data and fine-tuning small models, promoting a new version only when it measurably improves the target metric. Early stage; the first demo use case is Vietnamese group-chat text generation.',
    techStack: ['Python', 'DVC', 'Agent Skills'],
    categories: ['Open Source'],
    achievements: [
      'Covers task definition, collection, cleaning and scoring, data versioning and training.',
    ],
    link: 'https://github.com/2tsoftwareapp/data-centric-ml-workflow',
  },
  {
    id: 'ai-agentic-systems',
    title: 'AI & Agentic Systems',
    role: 'Personal project',
    period: 'Jan 2024 – Present',
    description: 'Independent work on AI-assisted developer workflows and multi-agent approaches to the software development lifecycle. Public work in this area includes Super Agent and qa-skills.',
    techStack: ['TypeScript', 'Rust', 'Tauri'],
    categories: ['Product'],
    achievements: [
      'Personal project, not a company or employer.',
      'Public related work: Super Agent, a local spec-kit desktop pipeline with approval gates.',
    ],
    link: 'https://github.com/2tsoftwareapp/super-agent',
  },
  {
    id: 'netbi',
    title: 'NetBI – KPI Management Platform',
    role: 'Software Engineer',
    period: 'Jan 2023 – Jan 2024',
    description: 'Build a unified web and mobile platform for enterprise KPI monitoring with complex data visualization needs.',
    techStack: ['React', 'React Native', 'ChartJS', 'GitLab CI/CD', 'Jenkins', 'Linux VPS', 'Nginx'],
    categories: ['Web', 'Mobile'],
    achievements: [
      'Challenge: Build a unified web and mobile platform for enterprise KPI monitoring with complex data visualization needs.',
      'Action: Led frontend development, building the foundational React and React Native codebases. Designed and implemented an interactive geospatial data visualization feature (Vietnam Map) for mobile.',
      'Result: Enabled real-time regional KPI tracking on mobile devices. Automated the build and deployment process for iOS and Android, significantly reducing manual release time.',
    ]
  },
  {
    id: 'naver-cloud',
    title: 'Naver Cloud Meeting',
    role: 'Software Engineer',
    period: 'Jun 2021 – Dec 2022',
    description: 'Develop a stable, multi-platform video conferencing solution with consistent user experience.',
    techStack: ['Vue.js', 'React Native', 'Electron.js', 'Jitsi Meet'],
    categories: ['Web', 'Mobile'],
    achievements: [
      'Challenge: Develop a stable, multi-platform video conferencing solution with consistent user experience.',
      'Action: Engineered real-time video features for web (Vue.js), desktop (Electron), and mobile (React Native) using the Jitsi Meet core.',
      'Result: Delivered a seamless cross-platform conferencing tool that maintained stable video quality.',
    ]
  },
  {
    id: 'gopass',
    title: 'GoPass – Online Exam Platform',
    role: 'Mobile Developer',
    period: 'Oct 2020 – Jun 2021',
    description: 'Create a stable, user-friendly exam application for the Japanese market with offline functionality.',
    techStack: ['React Native', 'Realm DB', 'PHP'],
    categories: ['Mobile'],
    achievements: [
      'Challenge: Create a stable, user-friendly exam application for the Japanese market with offline functionality.',
      'Action: Developed the mobile app using React Native and implemented an offline-first architecture using Realm DB for local data caching and synchronization.',
      'Result: Successfully launched the app, which handled complex exam flows smoothly.',
    ]
  },
  {
    id: 'universal-music-downloader',
    title: 'Universal Music Downloader',
    role: 'Fullstack Developer',
    period: 'Present',
    description: 'Web app for downloading music and playlists from YouTube and SoundCloud as MP3 files. Runs entirely in the browser — audio conversion powered by ffmpeg.wasm (no server-side binaries). Clean developer-aesthetic UI aligned with portfolio design system.',
    techStack: ['Next.js 15', 'TypeScript', 'Tailwind CSS', 'shadcn/ui', 'ffmpeg.wasm', '@ffmpeg/ffmpeg', 'TanStack Query', 'yt-dlp', 'Bun', 'Vercel'],
    categories: ['Web'],
    achievements: [
      'Challenge: Building a practical music downloader that works without server-side binaries, deployable on serverless platforms like Vercel.',
      'Action: Replaced server-side ffmpeg-static with ffmpeg.wasm for client-side audio conversion; built unified input that auto-detects SoundCloud vs YouTube URLs; redesigned UI to match portfolio dark zinc aesthetic with JetBrains Mono typography.',
      'Result: A fully serverless music downloader supporting single tracks, playlists, and MP3 quality selection — deployed on Vercel with zero native dependencies.',
    ],
    link: 'https://universal-music-downloader-truongdqdev-9126s-projects.vercel.app'
  },
  {
    id: 'templatenext',
    title: 'TemplateNext',
    role: 'Author',
    period: 'Nov 2026',
    description: 'A compile-to-JS template engine for Node.js and edge runtimes. A closed grammar compiles to a JavaScript function whose body holds only JSON literals and parser-owned identifiers, so template text never becomes code.',
    techStack: ['JavaScript', 'Node.js', 'Template Engine'],
    categories: [],
    achievements: [
      'Closed grammar with interpolation, loops, conditionals, partials, filters, and helpers; no JS blocks.',
      'Code generation emits only JSON-stringified literals and parser-owned identifiers, never raw template text.',
      'HTML escaping by default; raw output requires a SafeHtml brand backed by a WeakSet.',
      'precompile() and load() for runtimes that block new Function, such as Workers and Vercel Edge.',
    ],
  },
];

export interface Award {
  id: string;
  title: string;
  organization: string;
  date: string;
  icon?: LucideIcon;
}

export interface Certificate {
  title: string;
  issuer: string;
  year: string;
  description: string;
  credentialId?: string;
  credentialUrl?: string;
}

export const certificatesData: Certificate[] = [
  {
    title: 'Employee of the Year',
    issuer: 'Blameo Company',
    year: 'May 2023',
    description: 'Recognized for exceptional performance and contributions to the company.',
    credentialId: 'EOTY-2023-001'
  }
  /*
  {
    title: 'AWS Certified Solutions Architect',
    issuer: 'Amazon Web Services',
    year: '2022',
    description: 'Demonstrated ability to design distributed systems on AWS platform with best practices for security and scalability.',
    credentialId: 'AWS-SA-2022-12345',
    credentialUrl: 'https://www.credly.com/badges/abc123'
  },
  {
    title: 'Google Cloud Professional Data Engineer',
    issuer: 'Google Cloud',
    year: '2023',
    description: 'Validated expertise in designing and implementing data processing systems on Google Cloud Platform.',
    credentialId: 'GCP-DATA-2023-67890'
  },
  {
    title: 'Microsoft Certified: Azure Developer Associate',
    issuer: 'Microsoft',
    year: '2023',
    description: 'Demonstrated ability to design and build cloud applications using Microsoft Azure services.',
    credentialId: 'AZURE-DEV-2023-54321'
  },
  {
    title: 'AI & Machine Learning Specialization',
    issuer: 'Coursera (DeepLearning.AI)',
    year: '2023',
    description: 'Completed specialization courses in AI, neural networks, and machine learning engineering with focus on practical applications.'
  }
  */
];

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
  avatar?: string;
}

export const testimonialsData: Testimonial[] = [
  {
    quote: "Truong is an exceptional engineer who brings both technical depth and leadership skills to every project. His ability to architect scalable solutions while mentoring junior developers is impressive.",
    author: "Nguyen Van An",
    role: "PM at Viettel Net"
  },
  {
    quote: "Truong's expertise in cross-platform development helped us deliver a seamless video conferencing solution across web, mobile, and desktop. His attention to detail and problem-solving skills are outstanding.",
    author: "Vu Ba Huan",
    role: "Director at CMC"
  }
];

export const awards: Award[] = [
  {
    id: 'employee-of-year-2023',
    title: 'Employee of the Year',
    organization: 'Blameo Company',
    date: 'May 2023',
    icon: SparklesIcon,
  },
];

export const navLinks = [
  { key: 'experience', label: 'Experience', href: '/#experience' },
  { key: 'projects', label: 'Projects', href: '/#projects' },
  { key: 'skills', label: 'Skills', href: '/#skills' },
  { key: 'now', label: 'Now', href: '/now/' },
  { key: 'blog', label: 'Blog', href: '/blog/' },
  { key: 'techRadar', label: 'Tech Radar', href: '/tech-radar/' },
  { key: 'services', label: 'Services', href: '/services/' },
  { key: 'contact', label: 'Contact', href: '/#contact' },
];

export const uiStrings = {
  common: {
    logo: 'TRUONG.DEV',
  },
  hero: {
    eyebrow: 'Fullstack engineering profile',
    focusLabel: 'Core expertise',
    snapshotLabel: 'Career snapshot',
    currentFocusLabel: 'Current focus',
    cta: {
      projects: 'View selected projects',
      cv: 'Download resume',
      contact: 'Start a conversation',
    },
  },
  skills: {
    title: 'Technical Skills',
    subtitle: 'Full-stack Engineering · Web Applications · Cross-Platform Development',
  },
  experience: {
    title: 'Professional Experience',
    subtitle: 'Leadership, delivery, and measurable outcomes',
    achievementsTitle: 'Major Achievements',
  },
  projects: {
    title: 'Selected Projects',
    subtitle: 'Production systems, developer tools, and open-source products',
    emptyMessage: 'NO_PROJECTS_FOUND',
    impactLabel: 'Impact',
    viewLive: 'View project',
  },
  contact: {
    title: 'Contact',
    subtitle: 'Available for full-stack engineering and platform opportunities',
    form: {
      nameLabel: '01 // Name',
      namePlaceholder: 'ENTER_NAME',
      emailLabel: '02 // Email',
      emailPlaceholder: 'ENTER_EMAIL',
      messageLabel: '03 // Message',
      messagePlaceholder: 'TYPE_MESSAGE...',
      submitButton: 'SEND_MESSAGE',
      submittingButton: 'SENDING...',
    },
    messages: {
      success: 'Thank you! Your message has been sent successfully.',
      error: 'Failed to send message. Please try again.',
    }
  }
};
